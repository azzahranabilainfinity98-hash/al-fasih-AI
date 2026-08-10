import React, { useState } from 'react';
import { LiveTranslateResult } from '../types';
import { Languages, Volume2, Mic, Sparkles, ArrowRightLeft, Copy, Check, BookOpen, Subtitles, EyeOff, Palmtree, Eye } from 'lucide-react';

export type TranslationModeOption = 'live_translation' | 'subtitle' | 'off' | 'immersion';

export const LiveTranslateTool: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [direction, setDirection] = useState<'id-ar' | 'ar-id'>('id-ar');
  const [translationMode, setTranslationMode] = useState<TranslationModeOption>('live_translation');
  const [peekTranslation, setPeekTranslation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LiveTranslateResult | null>({
    translatedText: "أَهْلًا وَسَهْلًا بِكُمْ فِي كُورْسِ اللُّغَةِ الْعَرَبِيَّةِ الذَّكِيِّ",
    harakatText: "أَهْلًا وَسَهْلًا بِكُمْ فِي كُورْسِ اللُّغَةِ الْعَرَبِيَّةِ الذَّكِيِّ",
    phonetic: "Ahlan wa sahlan bikum fii kursil lughatil 'arabiyyatit dzakiyy",
    grammarNote: "Kalimat sapaan selamat datang berharakat dengan sifat 'dzakiyy' (Cerdas/Smart AI).",
    rootWords: ["ه-ل-ل", "س-ه-ل", "ع-ر-ب"]
  });
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/translate-live', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          sourceLang: direction === 'id-ar' ? 'id' : 'ar',
          targetLang: direction === 'id-ar' ? 'ar' : 'id'
        })
      });

      const data = await response.json();
      setResult(data);
    } catch (e) {
      console.error('Translation error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = direction === 'id-ar' ? 'ar-SA' : 'id-ID';
    utterance.rate = 0.85; // Slightly slower for language learners

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presetPhrases = [
    "Saya ingin belajar bahasa Arab dengan rajin",
    "Di mana letak Masjidil Haram?",
    "Berapa harga kurma ajwa 1 kg?",
    "Semoga Allah memberkahi langkahmu"
  ];

  return (
    <div className="w-full space-y-4 p-4 pb-24">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-[#0C291E] to-slate-900 border border-emerald-500/30 rounded-3xl p-4 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center">
              <Languages className="w-5 h-5 text-amber-300" />
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-amber-100 flex items-center gap-2">
              Gemini 3.5 Live Translate
            </h2>
            <p className="text-xs text-amber-200/70">Penerjemah Realtime Berharakat & Analisis Nahwu Shorof</p>
          </div>
        </div>
      </div>

      {/* Direction Switcher */}
      <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-1.5 rounded-2xl">
        <span className="text-xs font-semibold px-3 py-1.5 text-amber-300">
          {direction === 'id-ar' ? 'Bahasa Indonesia' : 'اللُّغَةُ الْعَرَبِيَّةُ (Bahasa Arab)'}
        </span>
        <button
          onClick={() => setDirection(d => d === 'id-ar' ? 'ar-id' : 'id-ar')}
          className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 transition-all active:scale-95"
        >
          <ArrowRightLeft className="w-4 h-4" />
        </button>
        <span className="text-xs font-semibold px-3 py-1.5 text-emerald-300 font-serif">
          {direction === 'id-ar' ? 'اللُّغَةُ الْعَرَبِيَّةُ (Bahasa Arab)' : 'Bahasa Indonesia'}
        </span>
      </div>

      {/* 4 Pilihan Mode Terjemahan */}
      <div className="bg-slate-900/90 border border-amber-500/30 p-3 rounded-2xl space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-extrabold text-amber-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 text-amber-400" />
            Pilihan Mode Live Translation:
          </span>
          <span className="text-[10px] bg-amber-400/20 text-amber-200 border border-amber-400/40 font-bold px-2 py-0.5 rounded-full">
            Mode Active
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          <button
            onClick={() => setTranslationMode('live_translation')}
            className={`p-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
              translationMode === 'live_translation'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow scale-[1.02]'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/50'
            }`}
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span>Live translation</span>
          </button>

          <button
            onClick={() => setTranslationMode('subtitle')}
            className={`p-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
              translationMode === 'subtitle'
                ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow scale-[1.02]'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-400/50'
            }`}
          >
            <Subtitles className="w-3.5 h-3.5 shrink-0" />
            <span>Subtitle</span>
          </button>

          <button
            onClick={() => setTranslationMode('off')}
            className={`p-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
              translationMode === 'off'
                ? 'bg-slate-300 text-slate-950 border-white shadow scale-[1.02]'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-500'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5 shrink-0" />
            <span>Translation off</span>
          </button>

          <button
            onClick={() => setTranslationMode('immersion')}
            className={`p-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
              translationMode === 'immersion'
                ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow scale-[1.02]'
                : 'bg-slate-950 text-emerald-300 border-slate-800 hover:border-emerald-400/50'
            }`}
          >
            <Palmtree className="w-3.5 h-3.5 shrink-0" />
            <span>Immersion</span>
          </button>
        </div>

        {translationMode === 'immersion' && (
          <p className="text-[10px] text-emerald-300 font-serif bg-emerald-950/60 p-2 rounded-xl border border-emerald-500/30">
            🌴 <strong>Immersion: Hanya bahasa Arab.</strong> Tampilan terjemahan Indonesia disembunyikan total untuk membentuk ketajaman insting kebahasaan Arab murni.
          </p>
        )}
      </div>

      {/* Input Box */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-3.5 space-y-3 shadow-lg">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={direction === 'id-ar' ? 'Ketik kalimat bahasa Indonesia di sini...' : 'اُكْتُبِ الْجُمْلَةَ هُنَا...'}
          className={`w-full bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-sm text-amber-50 placeholder-slate-500 focus:outline-none focus:border-amber-400 min-h-[90px] resize-none ${direction === 'ar-id' ? 'text-right font-serif text-lg' : ''}`}
        />

        {/* Preset quick pills */}
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[10px] text-slate-400 self-center">Contoh:</span>
          {presetPhrases.map((phrase, idx) => (
            <button
              key={idx}
              onClick={() => setInputText(phrase)}
              className="text-[11px] bg-slate-800/80 hover:bg-slate-700 text-amber-200/90 px-2.5 py-1 rounded-xl border border-slate-700 transition-all truncate max-w-[180px]"
            >
              {phrase}
            </button>
          ))}
        </div>

        <button
          onClick={handleTranslate}
          disabled={isLoading || !inputText.trim()}
          className="w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-600 text-slate-950 font-bold rounded-2xl shadow-md hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center gap-2 text-sm"
        >
          {isLoading ? (
            <span className="animate-spin text-lg">⏳</span>
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>{isLoading ? 'Menerjemahkan AI...' : 'Terjemahkan Realtime'}</span>
        </button>
      </div>

      {/* Result Card */}
      {result && (
        <div className="bg-gradient-to-b from-[#0B2118] via-[#091A13] to-slate-900 border border-amber-500/30 rounded-3xl p-4 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Hasil Terjemahan Smart AI
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => handleSpeak(result.translatedText)}
                className={`p-2 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:bg-amber-500/40 transition-all ${isPlayingAudio ? 'animate-bounce text-emerald-400' : ''}`}
                title="Dengarkan Audio"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleCopy(result.translatedText)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-amber-200 border border-slate-700 transition-all"
                title="Salin Teks"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Main Arabic / Translated Display according to mode */}
          <div className="bg-slate-950/70 p-4 rounded-2xl border border-emerald-500/20 space-y-2 text-center">
            <div className="font-serif text-2xl text-amber-200 font-bold leading-relaxed tracking-wide dir-rtl" dir="rtl">
              {result.translatedText}
            </div>

            {/* Live Translation mode */}
            {translationMode === 'live_translation' && result.phonetic && (
              <div className="text-xs italic text-emerald-300/90 font-sans">
                "{result.phonetic}"
              </div>
            )}

            {/* Subtitle mode */}
            {translationMode === 'subtitle' && (
              <div className="bg-slate-900/90 border border-cyan-500/40 px-3.5 py-2.5 rounded-2xl shadow-lg inline-flex items-center gap-2 text-xs text-cyan-200 mt-2">
                <span className="text-[9px] font-extrabold uppercase bg-cyan-400 text-slate-950 px-1.5 py-0.5 rounded font-mono">
                  🎬 SUBTITLE
                </span>
                <span className="font-medium italic text-cyan-100">
                  "{result.phonetic || inputText}"
                </span>
              </div>
            )}

            {/* Translation Off mode */}
            {translationMode === 'off' && (
              <div className="pt-1">
                <button
                  onClick={() => setPeekTranslation(!peekTranslation)}
                  className="text-[10px] text-slate-400 hover:text-amber-300 font-mono underline inline-flex items-center gap-1"
                >
                  <Eye className="w-3 h-3 text-amber-400" />
                  <span>{peekTranslation ? 'Sembunyikan Terjemahan' : 'Intip Terjemahan (Peek)'}</span>
                </button>
                {peekTranslation && result.phonetic && (
                  <p className="text-xs text-amber-200/90 bg-slate-900/80 p-2 rounded-xl border border-slate-800 mt-1 font-medium">
                    "{result.phonetic}"
                  </p>
                )}
              </div>
            )}

            {/* Immersion mode */}
            {translationMode === 'immersion' && (
              <div className="text-[10px] text-emerald-400 font-serif flex items-center justify-center gap-1 pt-1">
                <Palmtree className="w-3 h-3 text-emerald-400" />
                <span>🌴 Immersion: Hanya Bahasa Arab (100% Arabic)</span>
              </div>
            )}
          </div>

          {/* Grammar & Root Word Notes (Hidden in Immersion or Off mode unless peek) */}
          {result.grammarNote && translationMode !== 'immersion' && translationMode !== 'off' && (
            <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 space-y-1.5 text-xs">
              <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                Catatan Nahwu &amp; Shorof:
              </div>
              <p className="text-slate-300 leading-relaxed">{result.grammarNote}</p>

              {result.rootWords && result.rootWords.length > 0 && (
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="text-[10px] text-slate-400">Akar Kata (Jadzr):</span>
                  {result.rootWords.map((root, i) => (
                    <span key={i} className="text-[10px] bg-amber-950/60 border border-amber-500/30 text-amber-300 px-2 py-0.5 rounded-md font-mono">
                      {root}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Root words only for Immersion mode */}
          {translationMode === 'immersion' && result.rootWords && result.rootWords.length > 0 && (
            <div className="bg-slate-900/80 p-2.5 rounded-2xl border border-emerald-500/20 text-xs flex items-center justify-between">
              <span className="text-[10px] font-serif text-emerald-300 font-bold">جَذْرُ الكَلِمَةِ (Akar Kata):</span>
              <div className="flex items-center gap-1.5">
                {result.rootWords.map((root, i) => (
                  <span key={i} className="text-[10px] bg-emerald-950 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded-md font-mono font-bold">
                    {root}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
