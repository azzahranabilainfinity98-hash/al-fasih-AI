import React, { useState, useEffect, useRef } from 'react';
import { TutorPersona, ChatMessage, LicenseStatus } from '../types';
import { Send, Mic, MicOff, Volume2, VolumeX, Sparkles, Languages, RotateCcw, MessageSquare, Bot, User, Check, Crown, Eye } from 'lucide-react';
import { AiAvatarFace, AvatarState } from './AiAvatarFace';

interface AvatarTutorProps {
  license: LicenseStatus;
  onOpenLicenseModal: () => void;
}

export const AvatarTutor: React.FC<AvatarTutorProps> = ({ license, onOpenLicenseModal }) => {
  const [selectedPersona, setSelectedPersona] = useState<TutorPersona>('faisal');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: 'أَهْلًا وَسَهْلًا بِكَ يَا صَدِيقِي! أَنَا الأُسْتَاذُ فَيْصَل. كَيْفَ يُمْكِنُنِي مُسَاعَدَتُكَ فِي تَعَلُّمِ الْعَرَبِيَّةِ الْيَوْمَ؟',
      arabicText: 'أَهْلًا وَسَهْلًا بِكَ يَا صَدِيقِي! أَنَا الأُسْتَاذُ فَيْصَل. كَيْفَ يُمْكِنُنِي مُسَاعَدَتُكَ فِي تَعَلُّمِ الْعَرَبِيَّةِ الْيَوْمَ؟',
      indonesianTranslation: 'Selamat datang wahai sahabatku! Saya Ustadz Faisal. Bagaimana saya bisa membantumu belajar bahasa Arab hari ini?',
      phoneticLatin: "Ahlan wa sahlan bika ya shadiqi! Anal Ustadzu Faisal. Kaifa yumkinuni musa'adatuka fii ta'allumil 'arabiyyatil yaum?",
      avatarExpression: 'happy',
      suggestedReplies: [
        'أُرِيدُ أَنْ أَتَعَلَّمَ الْمُحَادَثَةَ (Saya ingin belajar percakapan)',
        'كَيْفَ أَقُولُ "SAYA SANGAT SENANG"؟ (Bagaimana mengucapkannya?)'
      ],
      grammarTip: "Kata 'أَهْلًا وَسَهْلًا' adalah salam keramahan khas Arab fusha.",
      timestamp: new Date()
    }
  ]);

  const [inputMsg, setInputMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showLiveTranslate, setShowLiveTranslate] = useState(true);
  const [autoSpeech, setAutoSpeech] = useState(true);
  const [speechSpeed, setSpeechSpeed] = useState<0.75 | 1.0>(1.0);
  const [isRecordingMic, setIsRecordingMic] = useState(false);
  const [currentExpression, setCurrentExpression] = useState<AvatarState>('happy');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle Tutor Switch
  const handlePersonaChange = (persona: TutorPersona) => {
    setSelectedPersona(persona);
    if (persona === 'faisal') {
      setMessages([
        {
          id: 'faisal-1',
          role: 'assistant',
          content: 'أَهْلًا وَسَهْلًا! أَنَا الأُسْتَاذُ فَيْصَل مِنْ الْمَدِينَةِ الْمُنَوَّرَةِ. دَعْنَا نَبْدَأُ الْمُحَادَثَةَ!',
          arabicText: 'أَهْلًا وَسَهْلًا! أَنَا الأُسْتَاذُ فَيْصَل مِنْ الْمَدِينَةِ الْمُنَوَّرَةِ. دَعْنَا نَبْدَأُ الْمُحَادَثَةَ!',
          indonesianTranslation: 'Selamat datang! Saya Ustadz Faisal dari Madinah Al-Munawwarah. Mari kita mulai percakapan!',
          phoneticLatin: "Ahlan wa sahlan! Anal Ustadzu Faisal minal Madinatil Munawwarah. Da'na nabda'ul muhadatsah!",
          avatarExpression: 'happy',
          suggestedReplies: ['مَرْحَبًا يَا أُسْتَاذُ! (Halo Ustadz!)'],
          timestamp: new Date()
        }
      ]);
    } else {
      setMessages([
        {
          id: 'layla-1',
          role: 'assistant',
          content: 'مَرْحَبًا يَا حَبِيبِي! أَنَا الأُسْتَاذَةُ لَيْلَى. أَنَا سَعِيدَةٌ جِدًّا بِتَعَلُّمِكَ الْعَرَبِيَّةَ مَعِي!',
          arabicText: 'مَرْحَبًا يَا حَبِيبِي! أَنَا الأُسْتَاذَةُ لَيْلَى. أَنَا سَعِيدَةٌ جِدًّا بِتَعَلُّمِكَ الْعَرَبِيَّةَ مَعِي!',
          indonesianTranslation: 'Halo semuanya! Saya Ustadzah Layla. Saya sangat senang kamu belajar bahasa Arab bersama saya!',
          phoneticLatin: "Marhaban ya habibi! Anal Ustadzah Layla. Ana sa'idatun jiddan bita'allumikal 'arabiyyata ma'i!",
          avatarExpression: 'encouraging',
          suggestedReplies: ['أَهْلًا يَا أُسْتَاذَةُ لَيْلَى! (Halo Ustadzah Layla!)'],
          timestamp: new Date()
        }
      ]);
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = speechSpeed;

    utterance.onstart = () => setCurrentExpression('speaking');
    utterance.onend = () => setCurrentExpression('happy');
    utterance.onerror = () => setCurrentExpression('happy');

    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const finalMsg = textToSend || inputMsg;
    if (!finalMsg.trim()) return;

    // Check free trial limit if not VIP
    const userMessageCount = messages.filter(m => m.role === 'user').length;
    if (!license.isActivated && userMessageCount >= 5) {
      onOpenLicenseModal();
      return;
    }

    const userMsgObj: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: finalMsg,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsgObj]);
    if (!textToSend) setInputMsg('');
    setIsLoading(true);
    setCurrentExpression('thinking');

    try {
      const response = await fetch('/api/ai-avatar-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: finalMsg,
          tutorPersona: selectedPersona,
          chatHistory: messages.map(m => ({
            role: m.role,
            content: m.arabicText || m.content
          }))
        })
      });

      const data = await response.json();

      const botMsgObj: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.arabicText,
        arabicText: data.arabicText,
        indonesianTranslation: data.indonesianTranslation,
        phoneticLatin: data.phoneticLatin,
        avatarExpression: data.avatarExpression || 'happy',
        suggestedReplies: data.suggestedReplies,
        grammarTip: data.grammarTip,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsgObj]);
      setCurrentExpression(data.avatarExpression || 'happy');

      if (autoSpeech && data.arabicText) {
        speakText(data.arabicText);
      }
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Speech Recognition (Mic STT)
  const toggleMicRecording = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Fitur Speech Recognition tidak didukung browser ini. Coba gunakan Google Chrome.');
      return;
    }

    if (isRecordingMic) {
      setIsRecordingMic(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecordingMic(true);
      setCurrentExpression('listening');
    };
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputMsg(transcript);
      setIsRecordingMic(false);
      setCurrentExpression('thinking');
      handleSendMessage(transcript);
    };
    recognition.onerror = () => {
      setIsRecordingMic(false);
      setCurrentExpression('idle');
    };
    recognition.onend = () => {
      setIsRecordingMic(false);
    };

    recognition.start();
  };

  return (
    <div className="w-full flex flex-col h-full pb-24">
      {/* Top Avatar Banner Card */}
      <div className="bg-gradient-to-b from-[#0C241B] via-[#091A13] to-[#0A121A] border-b border-amber-500/20 p-4 sticky top-[61px] z-30 shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Avatar Face Interactive Canvas */}
          <div className="flex items-center gap-4">
            <AiAvatarFace
              gender={selectedPersona === 'layla' ? 'Female' : 'Male'}
              tutorName={selectedPersona === 'faisal' ? 'Ustadz Faisal' : 'Ustadzah Layla'}
              arabicName={selectedPersona === 'faisal' ? 'أُسْتَاذ فَيْصَل' : 'أُسْتَاذَة لَيْلَى'}
              avatarState={isLoading ? 'thinking' : isRecordingMic ? 'listening' : currentExpression}
              onStateChange={(st) => setCurrentExpression(st)}
              interactiveControls={false}
              size="sm"
            />

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-amber-100">
                  {selectedPersona === 'faisal' ? 'Ustadz Faisal' : 'Ustadzah Layla'}
                </h2>
                <span className="text-[10px] bg-amber-500/20 border border-amber-400/30 text-amber-300 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Interactive AI Avatar
                </span>
              </div>
              <p className="text-xs text-amber-200/70">
                {selectedPersona === 'faisal' ? 'Penutur Asli Madinah Al-Munawwarah' : 'Penutur Asli Kairo, Mesir'}
              </p>

              {/* State badges preview bar */}
              <div className="flex flex-wrap gap-1 mt-2">
                {(['idle', 'listening', 'thinking', 'speaking', 'happy', 'confused', 'encouraging', 'correcting'] as AvatarState[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => setCurrentExpression(st)}
                    className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border transition-all ${
                      currentExpression === st
                        ? 'bg-amber-400 text-slate-950 border-amber-300 font-black'
                        : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Persona Switcher Buttons */}
          <div className="flex bg-slate-900/90 p-1 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => handlePersonaChange('faisal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedPersona === 'faisal'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              👳🏽‍♂️ Ustd. Faisal
            </button>
            <button
              onClick={() => handlePersonaChange('layla')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedPersona === 'layla'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              🧕🏽 Ustdh. Layla
            </button>
          </div>
        </div>

        {/* Live Controls Toolbar */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800/80 text-xs">
          <button
            onClick={() => setShowLiveTranslate(!showLiveTranslate)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              showLiveTranslate
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Subjudul ID: {showLiveTranslate ? 'ON' : 'OFF'}</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Speed Selector */}
            <button
              onClick={() => setSpeechSpeed(s => s === 1.0 ? 0.75 : 1.0)}
              className="px-2 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-mono text-amber-300"
            >
              Kecepatan: {speechSpeed}x
            </button>

            {/* Auto Speech Toggle */}
            <button
              onClick={() => setAutoSpeech(!autoSpeech)}
              className={`p-1.5 rounded-lg border transition-all ${
                autoSpeech ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              {autoSpeech ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-3xl p-4 shadow-lg space-y-2 ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 rounded-br-none font-medium text-sm'
                  : 'bg-gradient-to-b from-[#0D241C] to-[#0A1A14] border border-amber-500/30 text-amber-50 rounded-bl-none'
              }`}
            >
              {msg.role === 'assistant' ? (
                <>
                  {/* Arabic Primary Message */}
                  <div className="font-serif text-xl text-amber-200 font-bold leading-relaxed tracking-wide text-right dir-rtl" dir="rtl">
                    {msg.arabicText || msg.content}
                  </div>

                  {/* Phonetic Transliteration */}
                  {msg.phoneticLatin && (
                    <div className="text-xs text-emerald-300/90 italic font-sans border-t border-slate-800/80 pt-1.5">
                      "{msg.phoneticLatin}"
                    </div>
                  )}

                  {/* Indonesian Live Translate Preview Subtitle */}
                  {showLiveTranslate && msg.indonesianTranslation && (
                    <div className="text-xs text-amber-100/90 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 leading-relaxed">
                      🇮🇩 <span className="font-medium">{msg.indonesianTranslation}</span>
                    </div>
                  )}

                  {/* Grammar Tip Badge */}
                  {msg.grammarTip && (
                    <div className="text-[11px] text-amber-300/80 bg-amber-950/40 p-2 rounded-xl border border-amber-500/20">
                      💡 {msg.grammarTip}
                    </div>
                  )}

                  {/* Play Audio Button */}
                  <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                    <span className="text-[10px] text-slate-400">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <button
                      onClick={() => speakText(msg.arabicText || msg.content)}
                      className="flex items-center gap-1 text-xs text-amber-300 hover:text-amber-100 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>Putar Suara</span>
                    </button>
                  </div>
                </>
              ) : (
                /* User Message Bubble */
                <div>
                  <p>{msg.content}</p>
                  <span className="text-[9px] text-slate-800 block text-right mt-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )}
            </div>

            {/* Suggested Quick Replies for Assistant Messages */}
            {msg.role === 'assistant' && msg.suggestedReplies && msg.suggestedReplies.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 max-w-[88%]">
                {msg.suggestedReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(reply)}
                    className="text-xs bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 text-amber-300 px-3 py-1.5 rounded-xl transition-all font-serif text-right"
                  >
                    💬 {reply}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-amber-300 text-xs bg-slate-900/80 p-3 rounded-2xl w-fit border border-amber-500/20 animate-pulse">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{selectedPersona === 'faisal' ? 'Ustadz Faisal' : 'Ustadzah Layla'} sedang berpikir...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Bottom Message Input Bar */}
      <div className="fixed bottom-[57px] left-0 right-0 max-w-2xl mx-auto p-3 bg-[#08131B]/95 backdrop-blur-md border-t border-amber-500/20 z-30">
        <div className="flex items-center gap-2">
          {/* Speech-To-Text Mic Button */}
          <button
            onClick={toggleMicRecording}
            className={`p-3 rounded-2xl border transition-all ${
              isRecordingMic
                ? 'bg-red-600 text-white animate-pulse border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                : 'bg-slate-900 border-amber-500/30 text-amber-400 hover:bg-slate-800'
            }`}
            title="Bicara Bahasa Arab (STT)"
          >
            {isRecordingMic ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Tulis balasan bahasa Indonesia atau Arab..."
            className="flex-1 bg-slate-950/90 border border-slate-700/80 rounded-2xl px-4 py-3 text-sm text-amber-50 placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />

          {/* Send Button */}
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputMsg.trim()}
            className="p-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-600 text-slate-950 rounded-2xl font-bold shadow-md hover:brightness-110 disabled:opacity-40 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
