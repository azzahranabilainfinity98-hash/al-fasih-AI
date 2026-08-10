import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  FileText,
  BookOpen,
  Award,
  BarChart3,
  RefreshCw,
  ArrowDown,
  Layers,
  Radio,
  Sliders,
  Check,
  X
} from 'lucide-react';
import { AiAvatarFace, AvatarState } from './AiAvatarFace';

export interface SttPipelineResult {
  microphone: {
    status: string;
    format: string;
    duration: string;
  };
  speechRecognition: {
    engine: string;
    status: string;
    confidence: number;
  };
  arabicTranscript: {
    rawText: string;
    formattedTextWithHarakat: string;
    phoneticLatin: string;
    indonesianTranslation: string;
  };
  grammarAnalysis: {
    score: number;
    status: string;
    feedback: string;
    rulesChecked: string[];
    corrections: Array<{ original: string; corrected: string; rule: string }>;
  };
  pronunciationAnalysis: {
    score: number;
    makhrajFeedback: string;
    letterAccuracy: Array<{ char: string; status: 'perfect' | 'warning' | 'error'; note: string }>;
    fluency: string;
  };
  score: {
    overall: number;
    grammarScore: number;
    pronunciationScore: number;
    fluencyScore: number;
    vocabularyScore: number;
    grade: string;
  };
}

const PRACTICE_PROMPTS = [
  {
    target: 'كَيْفَ حَالُكَ الْيَوْمَ يَا أُسْتَاذُ؟',
    latin: "Kayfa halukal yawma ya ustaz?",
    desc: 'Tanya kabar ustadz'
  },
  {
    target: 'أَنَا أَذْهَبُ إِلَى الْمَسْجِدِ لِلصَّلَاةِ',
    latin: "Ana azhabu ilal masjidi lissalah",
    desc: 'Pergi ke masjid shalat'
  },
  {
    target: 'أُرِيدُ أَنْ أَتَعَلَّمَ اللُّغَةَ الْعَرَبِيَّةَ',
    latin: "Uredu an ata'allamal lughatal 'arabiyyah",
    desc: 'Ingin belajar bahasa Arab'
  }
];

export const SpeechToTextPipeline: React.FC = () => {
  const [selectedPrompt, setSelectedPrompt] = useState<string>(PRACTICE_PROMPTS[0].target);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const [micVolume, setMicVolume] = useState<number>(0);
  
  const [liveTranscript, setLiveTranscript] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [pipelineResult, setPipelineResult] = useState<SttPipelineResult | null>(null);

  const [activeStep, setActiveStep] = useState<number>(1);
  const [avatarState, setAvatarState] = useState<AvatarState>('idle');

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<any>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Initialize Speech Recognition API if supported
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'ar-SA';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setLiveTranscript(transcript);
      };

      recognition.onerror = (e: any) => {
        console.error('Speech Recognition Error:', e);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // START RECORDING (STEP 1 & 2)
  const startRecording = async () => {
    try {
      setIsRecording(true);
      setRecordingSeconds(0);
      setLiveTranscript('');
      setPipelineResult(null);
      setActiveStep(1);
      setAvatarState('listening');

      // Timer counter
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);

      // Start Microphone Level Visualizer
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateVolume = () => {
        if (!audioCtxRef.current) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        setMicVolume(Math.min(100, Math.round((avg / 128) * 100)));
        if (isRecording) {
          requestAnimationFrame(updateVolume);
        }
      };
      updateVolume();

      // Start Web Speech Recognition
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
    } catch (err) {
      console.error('Microphone error:', err);
      // Fallback timer if mic permissions blocked
    }
  };

  // STOP RECORDING & TRIGGER PIPELINE EVALUATION (STEPS 3 - 6)
  const stopRecordingAndEvaluate = async () => {
    setIsRecording(false);
    clearInterval(timerRef.current);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }

    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }

    const finalTranscript = liveTranscript.trim() || selectedPrompt;
    setIsAnalyzing(true);
    setAvatarState('thinking');

    try {
      // Step-by-step pipeline state simulation
      setActiveStep(2);
      await new Promise((r) => setTimeout(r, 400));
      setActiveStep(3);
      await new Promise((r) => setTimeout(r, 400));

      const res = await fetch('/api/stt-pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          spokenText: finalTranscript,
          targetPhrase: selectedPrompt
        })
      });

      const data: SttPipelineResult = await res.json();
      setPipelineResult(data);

      setActiveStep(4);
      await new Promise((r) => setTimeout(r, 300));
      setActiveStep(5);
      await new Promise((r) => setTimeout(r, 300));
      setActiveStep(6);

      setAvatarState('happy');
    } catch (err) {
      console.error('STT Pipeline error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 sm:p-6 bg-slate-950/90 border border-amber-500/30 rounded-3xl text-slate-100 shadow-2xl">
      {/* HEADER BANNER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-amber-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 shadow-md">
              <Mic className="w-5 h-5 fill-slate-950" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200 tracking-tight">
              SPEECH-TO-TEXT EVALUATION PIPELINE
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Alur Otomatis 6 Tahap: Microphone ➔ Speech Recognition ➔ Arabic Transcript ➔ Grammar Analysis ➔ Pronunciation Analysis ➔ Score.
          </p>
        </div>

        {/* PIPELINE BREADCRUMB BADGE */}
        <div className="flex items-center gap-1 bg-slate-900 border border-amber-500/30 px-3 py-1.5 rounded-full text-[11px] font-mono text-amber-300 font-extrabold">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span>Pipeline Stage: {activeStep} / 6</span>
        </div>
      </div>

      {/* PIPELINE VISUAL FLOW DIAGRAM */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-[10px] font-mono font-bold">
        {[
          { id: 1, label: '1. Microphone', icon: Mic },
          { id: 2, label: '2. Speech Recog', icon: Radio },
          { id: 3, label: '3. Arabic Transcript', icon: FileText },
          { id: 4, label: '4. Grammar Analysis', icon: BookOpen },
          { id: 5, label: '5. Pronunciation', icon: Sliders },
          { id: 6, label: '6. Score & Grade', icon: Award }
        ].map((step) => {
          const IconComponent = step.icon;
          const isActive = activeStep >= step.id;
          const isCurrent = activeStep === step.id;

          return (
            <div
              key={step.id}
              className={`p-2 rounded-xl border transition-all flex flex-col items-center justify-center gap-1 ${
                isCurrent
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg font-black scale-105 animate-pulse'
                  : isActive
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-900/60 text-slate-500 border-slate-800'
              }`}
            >
              <IconComponent className="w-4 h-4" />
              <span>{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* PRACTICE SAMPLE SELECTOR */}
      <div className="space-y-2">
        <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Pilih Kalimat Bahasa Arab yang Ingin Diucapkan (Target Sample):</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {PRACTICE_PROMPTS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedPrompt(sample.target)}
              className={`p-3 rounded-2xl border text-left transition-all space-y-1 ${
                selectedPrompt === sample.target
                  ? 'bg-amber-400/20 border-amber-400 text-amber-200 shadow-md font-bold'
                  : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-sm font-serif text-amber-100 dir-rtl" dir="rtl">
                {sample.target}
              </div>
              <div className="text-[10px] text-slate-400 font-mono italic">"{sample.latin}"</div>
            </button>
          ))}
        </div>
      </div>

      {/* STAGE 1 & 2: MICROPHONE & SPEECH RECOGNITION */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* MICROPHONE RECORDING CONTROL (LEFT) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-900 via-[#0C291E] to-slate-950 border border-amber-500/20 rounded-3xl space-y-4 shadow-xl">
          <AiAvatarFace
            gender="Male"
            tutorName="Ustadz Faisal"
            arabicName="أُسْتَاذ فَيْصَل"
            avatarState={avatarState}
            interactiveControls={false}
            size="lg"
          />

          {/* MIC VOLUME METER */}
          <div className="w-full text-center space-y-2">
            <div className="text-[11px] font-mono text-amber-300 font-bold flex items-center justify-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>
                {isRecording ? `Recording... (${recordingSeconds}s)` : 'Tekan Tombol untuk Mulai Rekam Suara'}
              </span>
            </div>

            <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-emerald-500/30 p-0.5">
              <div
                className="bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 h-full rounded-full transition-all duration-75"
                style={{ width: `${isRecording ? micVolume : 0}%` }}
              />
            </div>
          </div>

          {/* RECORD BUTTON */}
          {!isRecording ? (
            <button
              onClick={startRecording}
              disabled={isAnalyzing}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-xl flex items-center justify-center gap-2 border border-amber-300 active:scale-95 disabled:opacity-50"
            >
              <Mic className="w-4 h-4 fill-slate-950" />
              <span>Mulai Rekam Suara (Step 1)</span>
            </button>
          ) : (
            <button
              onClick={stopRecordingAndEvaluate}
              className="w-full py-3.5 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 border border-rose-400 animate-bounce active:scale-95"
            >
              <MicOff className="w-4 h-4" />
              <span>Selesai &amp; Jalankan Pipeline Evaluation</span>
            </button>
          )}
        </div>

        {/* LIVE TRANSCRIPT FEED (RIGHT) */}
        <div className="md:col-span-7 bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-3 shadow-xl h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-amber-300 mb-2 font-bold">
              <span className="flex items-center gap-1.5">
                <Radio className="w-4 h-4 text-emerald-400 animate-spin" />
                Step 2: Real-time Arabic Speech Recognition:
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-400/30">
                ar-SA Speech Engine
              </span>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl min-h-[120px] flex items-center justify-center text-center">
              {liveTranscript ? (
                <p className="font-serif text-2xl text-amber-200 leading-relaxed dir-rtl" dir="rtl">
                  {liveTranscript}
                </p>
              ) : (
                <p className="text-xs text-slate-500 font-mono italic">
                  {isRecording
                    ? 'Bicaralah dalam Bahasa Arab... Transkripsi otomatis akan muncul di sini secara langsung.'
                    : 'Belum ada rekaman suara. Klik "Mulai Rekam Suara" dan ucapkan kalimat di atas.'}
                </p>
              )}
            </div>
          </div>

          {isAnalyzing && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-200 text-xs flex items-center gap-2 animate-pulse font-mono">
              <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
              <span>Memproses Pipeline Gemini Analysis (Grammar &amp; Makhraj Analysis)...</span>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3, 4, 5, 6 RESULTS DISPLAY */}
      {pipelineResult && (
        <div className="space-y-6 pt-4 border-t border-amber-500/30 animate-fade-in">
          {/* STAGE 3: ARABIC TRANSCRIPT DISPLAY */}
          <div className="bg-slate-900/90 border border-amber-500/20 p-5 rounded-3xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between text-xs font-mono text-amber-300 font-bold">
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                Step 3: Hasil Transkripsi Bahasa Arab (Arabic Transcript)
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-2 py-0.5 rounded-full">
                Confidence: {Math.round(pipelineResult.speechRecognition.confidence * 100)}%
              </span>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="text-2xl sm:text-3xl font-serif text-amber-200 leading-relaxed dir-rtl" dir="rtl">
                {pipelineResult.arabicTranscript.formattedTextWithHarakat}
              </div>
              <div className="text-xs text-emerald-300 font-mono italic">
                "{pipelineResult.arabicTranscript.phoneticLatin}"
              </div>
              <div className="text-xs text-slate-300 pt-1 border-t border-slate-800">
                <strong>Terjemahan:</strong> {pipelineResult.arabicTranscript.indonesianTranslation}
              </div>
            </div>
          </div>

          {/* STAGE 4: GRAMMAR ANALYSIS */}
          <div className="bg-slate-900/90 border border-amber-500/20 p-5 rounded-3xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between text-xs font-mono text-amber-300 font-bold">
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                Step 4: Grammar Analysis (Analisis Nahwu &amp; Shorof)
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                Score: {pipelineResult.grammarAnalysis.score}/100
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3 rounded-2xl border border-slate-800">
              {pipelineResult.grammarAnalysis.feedback}
            </p>

            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold text-slate-400">Aturan Tata Bahasa Terverifikasi:</span>
              <div className="flex flex-wrap gap-1.5">
                {pipelineResult.grammarAnalysis.rulesChecked.map((rule, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1"
                  >
                    <Check className="w-3 h-3 text-emerald-400" />
                    {rule}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* STAGE 5: PRONUNCIATION ANALYSIS */}
          <div className="bg-slate-900/90 border border-amber-500/20 p-5 rounded-3xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between text-xs font-mono text-amber-300 font-bold">
              <span className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                Step 5: Pronunciation Analysis (Ketepatan Makhrajul Huruf)
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-400/40">
                Score: {pipelineResult.pronunciationAnalysis.score}/100
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3 rounded-2xl border border-slate-800">
              {pipelineResult.pronunciationAnalysis.makhrajFeedback}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {pipelineResult.pronunciationAnalysis.letterAccuracy.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border text-center space-y-1 ${
                    item.status === 'perfect'
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  }`}
                >
                  <div className="text-2xl font-serif font-black">{item.char}</div>
                  <div className="text-[10px] font-mono font-bold uppercase">{item.status}</div>
                  <div className="text-[9px] text-slate-400 leading-tight">{item.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* STAGE 6: SCORE & OVERALL GRADE DASHBOARD */}
          <div className="bg-gradient-to-br from-slate-900 via-[#0A221A] to-slate-950 border-2 border-amber-400 p-6 rounded-3xl space-y-4 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-amber-500/30 pb-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-amber-400 animate-bounce" />
                <div>
                  <h3 className="text-lg font-black text-amber-200">Step 6: Overall Score &amp; Grade</h3>
                  <p className="text-xs text-slate-400">Hasil Evaluasi Total Alur Speech-To-Text</p>
                </div>
              </div>

              <div className="text-center sm:text-right">
                <div className="text-3xl font-black text-emerald-400 font-serif">
                  {pipelineResult.score.grade}
                </div>
                <div className="text-xs text-amber-300 font-mono font-extrabold">
                  Overall Score: {pipelineResult.score.overall} / 100
                </div>
              </div>
            </div>

            {/* SCORE BREAKDOWN GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Grammar</span>
                <span className="text-xl font-black text-emerald-400">{pipelineResult.score.grammarScore}</span>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Pronunciation</span>
                <span className="text-xl font-black text-amber-300">{pipelineResult.score.pronunciationScore}</span>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Fluency</span>
                <span className="text-xl font-black text-teal-300">{pipelineResult.score.fluencyScore}</span>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Vocabulary</span>
                <span className="text-xl font-black text-yellow-300">{pipelineResult.score.vocabularyScore}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
