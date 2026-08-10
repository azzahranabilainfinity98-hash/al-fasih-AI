import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, Zap, Radio, RefreshCw, Square, MessageSquare, Flame, CheckCircle2, AlertCircle, ShieldAlert } from 'lucide-react';
import { AiAvatarFace, AvatarState } from './AiAvatarFace';

export interface LiveTranscriptItem {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export const GeminiLiveSession: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [liveStatus, setLiveStatus] = useState<'offline' | 'connecting' | 'listening' | 'thinking' | 'speaking' | 'interrupted'>('offline');
  const [transcripts, setTranscripts] = useState<LiveTranscriptItem[]>([]);
  
  const [voiceName, setVoiceName] = useState<'Zephyr' | 'Kore' | 'Puck' | 'Fenrir'>('Zephyr');
  const [userVolume, setUserVolume] = useState<number>(0);

  // Audio & WebSocket Refs
  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);

  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const nextStartTimeRef = useRef<number>(0);
  const currentModelTranscriptRef = useRef<string>('');

  // 1. Float32 to 16-bit PCM little endian helper
  const floatTo16BitPCM = (float32Array: Float32Array): ArrayBuffer => {
    const buffer = new ArrayBuffer(float32Array.length * 2);
    const view = new DataView(buffer);
    let offset = 0;
    for (let i = 0; i < float32Array.length; i++, offset += 2) {
      const s = Math.max(-1, Math.min(1, float32Array[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    return buffer;
  };

  // ArrayBuffer to Base64
  const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  // Base64 24kHz PCM to Float32 Array
  const base64ToFloat32PCM = (base64: string): Float32Array => {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const int16View = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16View.length);
    for (let i = 0; i < int16View.length; i++) {
      float32[i] = int16View[i] / 32768.0;
    }
    return float32;
  };

  // 2. STOP & INTERRUPT AUDIO PLAYBACK
  const stopAllAudioPlayback = () => {
    console.log('[Gemini Live] Interrupting playback...');
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
        src.disconnect();
      } catch (e) {
        // ignore
      }
    });
    activeSourcesRef.current = [];
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    }
    setAvatarState('listening');
    setLiveStatus('interrupted');
    setTimeout(() => {
      setLiveStatus('listening');
    }, 1000);
  };

  // 3. START GEMINI LIVE SESSION
  const startLiveSession = async () => {
    try {
      setIsConnecting(true);
      setConnectionError(null);

      // Determine WebSocket Protocol (ws vs wss)
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/live`;

      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('[Gemini Live] WebSocket connection opened');
        setIsConnected(true);
        setIsConnecting(false);
        setLiveStatus('listening');
        setAvatarState('listening');
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);

          if (msg.type === 'status') {
            if (msg.status === 'connected') {
              setIsConnected(true);
              setIsConnecting(false);
              setLiveStatus('listening');
              setAvatarState('listening');
            } else if (msg.status === 'disconnected') {
              disconnectLiveSession();
            }
          } else if (msg.type === 'audio' && msg.audio) {
            // Playback 24kHz incoming PCM chunk
            playAudioChunk(msg.audio);
          } else if (msg.type === 'interrupted') {
            stopAllAudioPlayback();
          } else if (msg.type === 'transcript') {
            handleIncomingTranscript(msg.role, msg.text);
          } else if (msg.type === 'error') {
            setConnectionError(msg.error || 'Terjadi kesalahan koneksi Gemini Live');
            setIsConnecting(false);
          }
        } catch (err) {
          console.error('[Gemini Live] Failed to parse ws message', err);
        }
      };

      ws.onerror = (err) => {
        console.error('[Gemini Live] WebSocket error:', err);
        setConnectionError('Koneksi WebSocket gagal. Pastikan server aktif.');
        setIsConnecting(false);
      };

      ws.onclose = () => {
        console.log('[Gemini Live] WebSocket closed');
        setIsConnected(false);
        setIsConnecting(false);
        setLiveStatus('offline');
        setAvatarState('idle');
      };

      // Initialize Audio Contexts & Microphone Stream
      await initMicrophoneStream(ws);
      initOutputAudioCtx();

    } catch (err: any) {
      console.error('[Gemini Live] Initialization error:', err);
      setConnectionError(err.message || 'Gagal memulai Gemini Live');
      setIsConnecting(false);
    }
  };

  // 4. MICROPHONE INPUT PROCESSING
  const initMicrophoneStream = async (ws: WebSocket) => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        sampleRate: 16000,
        echoCancellation: true,
        noiseSuppression: true
      }
    });
    mediaStreamRef.current = stream;

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const inputCtx = new AudioContextClass({ sampleRate: 16000 });
    inputAudioCtxRef.current = inputCtx;

    const source = inputCtx.createMediaStreamSource(stream);
    const processor = inputCtx.createScriptProcessor(2048, 1, 1);
    processorRef.current = processor;

    source.connect(processor);
    processor.connect(inputCtx.destination);

    processor.onaudioprocess = (e) => {
      const inputData = e.inputBuffer.getChannelData(0);

      // Measure volume level for visualizer
      let sum = 0;
      for (let i = 0; i < inputData.length; i++) {
        sum += inputData[i] * inputData[i];
      }
      const rms = Math.sqrt(sum / inputData.length);
      setUserVolume(Math.min(100, Math.round(rms * 250)));

      // Auto-interrupt if user speaks loudly while AI is playing
      if (rms > 0.15 && activeSourcesRef.current.length > 0) {
        stopAllAudioPlayback();
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'interrupt' }));
        }
      }

      // Send 16kHz PCM audio chunk to Gemini Live
      if (ws.readyState === WebSocket.OPEN) {
        const pcmBuffer = floatTo16BitPCM(inputData);
        const base64Audio = arrayBufferToBase64(pcmBuffer);
        ws.send(JSON.stringify({ type: 'audio', audio: base64Audio }));
      }
    };
  };

  // 5. OUTPUT AUDIO PLAYBACK (24kHz PCM)
  const initOutputAudioCtx = () => {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const outputCtx = new AudioContextClass({ sampleRate: 24000 });
    outputAudioCtxRef.current = outputCtx;
    nextStartTimeRef.current = outputCtx.currentTime;
  };

  const playAudioChunk = (base64Data: string) => {
    if (!outputAudioCtxRef.current) return;
    const outputCtx = outputAudioCtxRef.current;

    if (outputCtx.state === 'suspended') {
      outputCtx.resume();
    }

    const float32Data = base64ToFloat32PCM(base64Data);
    if (float32Data.length === 0) return;

    const audioBuffer = outputCtx.createBuffer(1, float32Data.length, 24000);
    audioBuffer.getChannelData(0).set(float32Data);

    const source = outputCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outputCtx.destination);

    const startTime = Math.max(outputCtx.currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + audioBuffer.duration;

    activeSourcesRef.current.push(source);
    setAvatarState('speaking');
    setLiveStatus('speaking');

    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
      if (activeSourcesRef.current.length === 0 && outputCtx.currentTime >= nextStartTimeRef.current - 0.1) {
        setAvatarState('listening');
        setLiveStatus('listening');
      }
    };
  };

  // 6. TRANSCRIPT HANDLING
  const handleIncomingTranscript = (role: 'user' | 'model', text: string) => {
    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    if (role === 'model') {
      currentModelTranscriptRef.current += text;
      const fullText = currentModelTranscriptRef.current;

      setTranscripts((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === 'model') {
          return [
            ...prev.slice(0, -1),
            { ...last, text: fullText }
          ];
        } else {
          return [
            ...prev,
            { id: Date.now().toString(), role: 'model', text: fullText, timestamp: now }
          ];
        }
      });
    } else {
      currentModelTranscriptRef.current = '';
      setTranscripts((prev) => [
        ...prev,
        { id: Date.now().toString(), role: 'user', text, timestamp: now }
      ]);
    }
  };

  // 7. DISCONNECT / CLEANUP
  const disconnectLiveSession = () => {
    stopAllAudioPlayback();

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close();
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close();
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    setIsConnected(false);
    setIsConnecting(false);
    setLiveStatus('offline');
    setAvatarState('idle');
  };

  useEffect(() => {
    return () => {
      disconnectLiveSession();
    };
  }, []);

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 sm:p-6 bg-slate-950/90 border border-amber-500/30 rounded-3xl text-slate-100 shadow-2xl">
      {/* HEADER BANNER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-amber-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 shadow-md">
              <Zap className="w-5 h-5 fill-slate-950 animate-pulse" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200 tracking-tight">
              GEMINI LIVE (Real-time Voice Conversation)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Teknologi Percakapan Suara Langsung &amp; Real-time dengan Latensi Rendah, Dukungan Interupsi (Interruption), Streaming Audio 24kHz &amp; AI Avatar.
          </p>
        </div>

        {/* STATUS BADGE */}
        <div className="flex items-center gap-2">
          {isConnected ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-md animate-pulse">
              <Radio className="w-4 h-4 text-emerald-400 animate-spin" />
              LIVE CONNECTED (16kHz / 24kHz)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
              <Square className="w-3.5 h-3.5" />
              SESSION OFFLINE
            </span>
          )}
        </div>
      </div>

      {/* ERROR ALERT */}
      {connectionError && (
        <div className="p-3 bg-rose-950/80 border border-rose-500/50 rounded-2xl text-rose-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{connectionError}</span>
        </div>
      )}

      {/* MAIN CONVERSATION STAGE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* AVATAR & VISUALIZER DISPLAY (LEFT / TOP) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-900 via-[#0A221A] to-slate-950 border border-amber-500/20 rounded-3xl space-y-4 shadow-xl">
          <AiAvatarFace
            gender="Male"
            tutorName="Ustadz Faisal"
            arabicName="أُسْتَاذ فَيْصَل"
            avatarState={avatarState}
            interactiveControls={false}
            size="xl"
          />

          {/* TURN-TAKING & LIVE STATUS BADGE */}
          <div className="w-full text-center space-y-2">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-black uppercase tracking-wider border shadow-md transition-all">
              {liveStatus === 'offline' && (
                <span className="text-slate-400 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
                  🔴 Offline (Klik Start Live)
                </span>
              )}
              {liveStatus === 'connecting' && (
                <span className="text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/50 animate-pulse">
                  🟡 Connecting to Gemini Live...
                </span>
              )}
              {liveStatus === 'listening' && (
                <span className="text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/50 animate-pulse">
                  🟢 Gemini Listening... (Silakan Berbicara)
                </span>
              )}
              {liveStatus === 'speaking' && (
                <span className="text-amber-300 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-300/50 animate-pulse">
                  🗣️ Gemini Speaking (24kHz Audio Stream)
                </span>
              )}
              {liveStatus === 'interrupted' && (
                <span className="text-rose-300 bg-rose-500/20 px-3 py-1 rounded-full border border-rose-400/50 animate-bounce">
                  ✋ Interrupted! (Playback Dihentikan)
                </span>
              )}
            </div>

            {/* MICROPHONE VOLUME WAVE BAR */}
            {isConnected && (
              <div className="space-y-1">
                <div className="text-[10px] text-emerald-300/80 font-mono flex items-center justify-center gap-1">
                  <Mic className="w-3 h-3 text-emerald-400 animate-pulse" />
                  <span>Mic Input Level (16kHz PCM Stream):</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-emerald-500/30 p-0.5">
                  <div
                    className="bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 h-full rounded-full transition-all duration-75"
                    style={{ width: `${userVolume}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* MAIN CONTROLS */}
          <div className="w-full space-y-2 pt-2">
            {!isConnected ? (
              <button
                onClick={startLiveSession}
                disabled={isConnecting}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 font-black text-sm uppercase tracking-wider hover:opacity-95 transition-all shadow-xl flex items-center justify-center gap-2 border border-amber-300 active:scale-95 disabled:opacity-50"
              >
                {isConnecting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Connecting Gemini Live...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 fill-slate-950" />
                    <span>Mulai Gemini Live Session</span>
                  </>
                )}
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {/* INTERRUPT BUTTON */}
                <button
                  onClick={stopAllAudioPlayback}
                  className="py-3 px-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-1.5 border border-rose-400 active:scale-95"
                >
                  <VolumeX className="w-4 h-4" />
                  <span>Interrupt (Potong Bicara)</span>
                </button>

                {/* END SESSION BUTTON */}
                <button
                  onClick={disconnectLiveSession}
                  className="py-3 px-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-1.5 border border-slate-600 active:scale-95"
                >
                  <Square className="w-4 h-4" />
                  <span>Akhiri Sesi</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* REAL-TIME TRANSCRIPT & TURN FEED (RIGHT / BOTTOM) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-extrabold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              Real-time Conversation Transcript Feed:
            </span>
            <span className="text-[10px] text-emerald-300 bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 rounded-full font-bold">
              Natural Turn-Taking Active
            </span>
          </div>

          <div className="h-80 overflow-y-auto bg-slate-900/90 border border-slate-800 p-4 rounded-3xl space-y-3 shadow-inner scrollbar-thin scrollbar-thumb-slate-700">
            {transcripts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
                <Sparkles className="w-8 h-8 text-amber-400/50 animate-bounce" />
                <p className="text-xs font-medium">
                  Belum ada percakapan. Klik <strong>"Mulai Gemini Live Session"</strong> lalu bicaralah dalam bahasa Arab/Indonesia.
                </p>
              </div>
            ) : (
              transcripts.map((item) => (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl border text-xs space-y-1 transition-all ${
                    item.role === 'user'
                      ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-100 ml-6'
                      : 'bg-slate-950/80 border-amber-500/30 text-amber-100 mr-6'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                      {item.role === 'user' ? '👤 Anda (User Voice Input)' : '🤖 Ustadz Faisal (Gemini Live Response)'}
                    </span>
                    <span>{item.timestamp}</span>
                  </div>
                  <p className="font-serif text-sm leading-relaxed text-slate-200 dir-rtl" dir="rtl">
                    {item.text}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* LIVE FEATURE HIGHLIGHT BOX */}
          <div className="p-3 bg-slate-900/80 border border-amber-500/20 rounded-2xl text-[11px] text-slate-300 space-y-1">
            <div className="font-bold text-amber-300 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Fitur Gemini Live Utama yang Aktif:</span>
            </div>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-slate-400 font-mono">
              <li>• ⚡ Low Latency Streaming (16kHz in / 24kHz out)</li>
              <li>• ✋ Dynamic Interruption (Deteksi Potong Bicara)</li>
              <li>• 🗣️ Continuous Real-time Audio Stream</li>
              <li>• 🤖 Natural Turn-Taking &amp; Animated AI Avatar</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
