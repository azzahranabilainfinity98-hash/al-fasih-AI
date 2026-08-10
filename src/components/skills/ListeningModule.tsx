import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, CheckCircle2, XCircle, RotateCcw, Play, HelpCircle, Headphones, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export interface ListeningExercise {
  id: string;
  title: string;
  audioText: string;
  phonetic: string;
  translation: string;
  options: {
    key: string;
    text: string;
    translation: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

const LISTENING_EXERCISES: ListeningExercise[] = [
  {
    id: 'l-1',
    title: 'Soal #1: Identifikasi Frasa Pertanyaan Arah',
    audioText: 'أَيْنَ تُرِيدُ أَنْ تَذْهَبَ؟',
    phonetic: "Ayna turīdu an tazhaba?",
    translation: 'Ke mana kamu ingin pergi?',
    options: [
      { key: 'A', text: 'أَيْنَ أَنْتَ؟', translation: 'Di mana kamu?', isCorrect: false },
      { key: 'B', text: 'أَيْنَ تُرِيدُ أَنْ تَذْهَبَ؟', translation: 'Ke mana kamu ingin pergi?', isCorrect: true },
      { key: 'C', text: 'مَاذَا تُرِيدُ أَنْ تَأْكُلَ؟', translation: 'Apa yang ingin kamu makan?', isCorrect: false },
      { key: 'D', text: 'مَنْ أَنْتَ؟', translation: 'Siapa kamu?', isCorrect: false }
    ],
    explanation: 'Kalimat yang dibacakan AI adalah "أَيْنَ تُرِيدُ أَنْ تَذْهَبَ؟" yang berarti "Ke mana kamu ingin pergi?". Opsi B adalah pencocokan teks pendengaran yang 100% akurat.'
  },
  {
    id: 'l-2',
    title: 'Soal #2: Identifikasi Pertanyaan Aktivitas Harian',
    audioText: 'مَاذَا فَعَلْتَ الْيَوْمَ؟',
    phonetic: "Māzā fa'alta al-yauma?",
    translation: 'Apa yang telah kamu lakukan hari ini?',
    options: [
      { key: 'A', text: 'كَيْفَ حَالُكَ؟', translation: 'Bagaimana kabarmu?', isCorrect: false },
      { key: 'B', text: 'مَاذَا فَعَلْتَ الْيَوْمَ؟', translation: 'Apa yang telah kamu lakukan hari ini?', isCorrect: true },
      { key: 'C', text: 'أَيْنَ تَسْكُنُ؟', translation: 'Di mana kamu tinggal?', isCorrect: false },
      { key: 'D', text: 'مَا اسْمُكَ؟', translation: 'Siapa namamu?', isCorrect: false }
    ],
    explanation: 'Suara AI menyebutkan "مَاذَا فَعَلْتَ الْيَوْمَ؟" (Maza fa\'alta al-yauma), pertanyaan mengenai kegiatan harian dalam bentuk fi\'il maadhi.'
  },
  {
    id: 'l-3',
    title: 'Soal #3: Identifikasi Kalimat Profesi & Identitas',
    audioText: 'أَنَا طَالِبٌ فِي الْجَامِعَةِ',
    phonetic: "Ana thālibun fil-jāmi'ati",
    translation: 'Saya seorang mahasiswa di universitas',
    options: [
      { key: 'A', text: 'أَنَا طَالِبٌ فِي الْجَامِعَةِ', translation: 'Saya seorang mahasiswa di universitas', isCorrect: true },
      { key: 'B', text: 'أَنَا مُدَرِّسٌ فِي الْمَدْرَسَةِ', translation: 'Saya seorang guru di sekolah', isCorrect: false },
      { key: 'C', text: 'أَنَا مُهَنْدِسٌ فِي الشَّرِكَةِ', translation: 'Saya seorang insinyur di perusahaan', isCorrect: false },
      { key: 'D', text: 'أَنَا طَبِيبٌ فِي الْمُسْتَشْفَى', translation: 'Saya seorang dokter di rumah sakit', isCorrect: false }
    ],
    explanation: 'Audio menyebutkan kata "طَالِبٌ" (Mahasiswa) dan "الْجَامِعَةِ" (Universitas), maka opsi A adalah jawaban yang benar.'
  }
];

export type ListeningLevelId = 'slow' | 'normal' | 'native' | 'fast';

export interface ListeningLevelConfig {
  id: ListeningLevelId;
  label: string;
  sublabel: string;
  rate: number;
  badge: string;
  color: string;
}

export const LISTENING_LEVELS: ListeningLevelConfig[] = [
  {
    id: 'slow',
    label: 'Slow Arabic',
    sublabel: 'Untuk beginner',
    rate: 0.55,
    badge: '🐢 Beginner',
    color: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
  },
  {
    id: 'normal',
    label: 'Normal Arabic',
    sublabel: 'Pengucapan standar Fusha',
    rate: 0.85,
    badge: '⚡ Standard',
    color: 'bg-amber-500/20 text-amber-300 border-amber-400/30'
  },
  {
    id: 'native',
    label: 'Native Arabic',
    sublabel: 'Kecepatan penutur asli',
    rate: 1.15,
    badge: '🇸🇦 Native',
    color: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
  },
  {
    id: 'fast',
    label: 'Native Fast',
    sublabel: 'Tingkat lanjut / cepat',
    rate: 1.45,
    badge: '🚀 Native Fast',
    color: 'bg-rose-500/20 text-rose-300 border-rose-400/30'
  }
];

export const ListeningModule: React.FC = () => {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const currentEx = LISTENING_EXERCISES[exerciseIndex];

  // User Selection & Evaluation State
  const [selectedOptionKey, setSelectedOptionKey] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentLevelId, setCurrentLevelId] = useState<ListeningLevelId>('slow');
  const [showTranscript, setShowTranscript] = useState(false);

  const activeLevelConfig = LISTENING_LEVELS.find((l) => l.id === currentLevelId) || LISTENING_LEVELS[0];

  const speakAudio = (text: string, rateOverride?: number) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = rateOverride ?? activeLevelConfig.rate;

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleSelectOption = (key: string) => {
    setSelectedOptionKey(key);
    const chosen = currentEx.options.find((o) => o.key === key);

    if (chosen?.isCorrect) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  };

  const selectedOptionObj = currentEx.options.find((o) => o.key === selectedOptionKey);
  const isCorrectSelection = selectedOptionObj?.isCorrect ?? false;

  return (
    <div className="w-full space-y-5 p-4 pb-28">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0C291E] to-slate-950 border border-emerald-500/30 rounded-3xl p-4 shadow-2xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-300 to-emerald-500 p-0.5 shadow-lg flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center font-serif font-black text-amber-300 text-xl">
                إ
              </div>
            </div>
            <div>
              <h2 className="text-base font-extrabold text-amber-100 flex items-center gap-2">
                Listening Module (Istima')
                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full uppercase">
                  AI Audio Comprehension
                </span>
              </h2>
              <p className="text-xs text-amber-200/70">
                Dengarkan suara AI Bahasa Arab lalu pilih jawaban teks yang paling akurat.
              </p>
            </div>
          </div>
        </div>

        {/* Exercise Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none pt-1">
          {LISTENING_EXERCISES.map((ex, idx) => (
            <button
              key={ex.id}
              onClick={() => {
                setExerciseIndex(idx);
                setSelectedOptionKey(null);
                setShowTranscript(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                exerciseIndex === idx
                  ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-200'
              }`}
            >
              Soal #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* AI Audio Player Card */}
      <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 space-y-5 shadow-2xl text-center">
        {/* Mode & Level Selector Header */}
        <div className="space-y-3 border-b border-amber-500/20 pb-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-amber-300 uppercase tracking-wide flex items-center gap-2">
              <Headphones className="w-4 h-4 text-amber-400" />
              AI Membacakan Audio:
            </span>
            <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${activeLevelConfig.color}`}>
              {activeLevelConfig.badge} ({activeLevelConfig.rate}x)
            </span>
          </div>

          {/* 4 Listening Level Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
            {LISTENING_LEVELS.map((lvl) => {
              const isSelected = lvl.id === currentLevelId;
              return (
                <button
                  key={lvl.id}
                  onClick={() => {
                    setCurrentLevelId(lvl.id);
                    if (isPlayingAudio) {
                      speakAudio(currentEx.audioText, lvl.rate);
                    }
                  }}
                  className={`p-2.5 rounded-2xl border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900'
                  }`}
                >
                  <div>
                    <span className="text-xs font-extrabold block">{lvl.label}</span>
                    <span className={`text-[10px] block mt-0.5 ${isSelected ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                      {lvl.sublabel}
                    </span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold mt-2 px-1.5 py-0.5 rounded-md inline-block w-fit ${
                    isSelected ? 'bg-slate-950 text-amber-300' : 'bg-slate-900 text-slate-400 border border-slate-800'
                  }`}>
                    {lvl.rate}x Speed
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Big Audio Play Button */}
        <div className="py-2 space-y-3">
          <button
            onClick={() => speakAudio(currentEx.audioText)}
            className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-2xl active:scale-95 border-2 ${
              isPlayingAudio
                ? 'bg-amber-400 border-amber-200 animate-pulse text-slate-950 shadow-[0_0_30px_rgba(251,191,36,0.6)]'
                : 'bg-gradient-to-br from-amber-400 via-amber-300 to-emerald-500 border-amber-300 text-slate-950 hover:brightness-110'
            }`}
          >
            <Volume2 className="w-10 h-10" />
          </button>

          <p className="text-xs font-bold text-amber-200">
            {isPlayingAudio ? '🔊 Sedang Membacakan Audio...' : 'Tekan Tombol Audio di Atas untuk Mendengarkan Suara AI'}
          </p>

          {/* Optional Transcript Toggle */}
          <div className="pt-2">
            <button
              onClick={() => setShowTranscript(!showTranscript)}
              className="text-[11px] text-slate-400 hover:text-amber-300 underline font-medium"
            >
              {showTranscript ? '🙈 Sembunyikan Teks Transkrip' : '👁️ Tampilkan Transkrip Teks Audio'}
            </button>

            {showTranscript && (
              <div className="mt-3 p-3 bg-slate-950/90 rounded-2xl border border-amber-500/30 animate-fadeIn space-y-1">
                <div className="font-serif text-2xl text-amber-300 font-extrabold dir-rtl" dir="rtl">
                  {currentEx.audioText}
                </div>
                <p className="text-xs text-emerald-300 italic font-mono">"{currentEx.phonetic}"</p>
                <p className="text-xs text-slate-300">🇮🇩 Artinya: "{currentEx.translation}"</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Multiple Choice Options Grid */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h3 className="text-xs font-extrabold text-amber-200 uppercase tracking-wider">
            User memilih pilihan jawaban:
          </h3>
          <span className="text-[10px] text-slate-400 font-mono">Pilih 1 Opsi Tepat</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentEx.options.map((option) => {
            const isSelected = selectedOptionKey === option.key;
            let btnStyle = 'bg-slate-950/90 border-slate-800 text-slate-200 hover:border-amber-400/50';

            if (isSelected) {
              if (option.isCorrect) {
                btnStyle = 'bg-emerald-950 border-2 border-emerald-400 text-emerald-100 shadow-[0_0_20px_rgba(52,211,153,0.3)]';
              } else {
                btnStyle = 'bg-rose-950 border-2 border-rose-500 text-rose-100';
              }
            } else if (selectedOptionKey && option.isCorrect) {
              // Highlight correct answer if user answered wrongly
              btnStyle = 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-200';
            }

            return (
              <button
                key={option.key}
                onClick={() => handleSelectOption(option.key)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 active:scale-[0.99] ${btnStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-8 h-8 rounded-xl font-mono font-black text-sm flex items-center justify-center shrink-0 border ${
                      isSelected && option.isCorrect
                        ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                        : isSelected && !option.isCorrect
                        ? 'bg-rose-500 text-white border-rose-400'
                        : 'bg-slate-900 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {option.key}
                  </span>

                  <div>
                    <div className="font-serif text-xl font-bold text-amber-100 dir-rtl" dir="rtl">
                      {option.text}
                    </div>
                    <p className="text-xs text-slate-400 font-medium">🇮🇩 {option.translation}</p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isSelected && option.isCorrect && (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 animate-bounce" />
                  )}
                  {isSelected && !option.isCorrect && (
                    <XCircle className="w-6 h-6 text-rose-400" />
                  )}
                  {!isSelected && (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-700" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Evaluation Result Box */}
      {selectedOptionKey && (
        <div
          className={`p-5 rounded-3xl border-2 space-y-3 shadow-2xl animate-fadeIn ${
            isCorrectSelection
              ? 'bg-gradient-to-b from-[#092B1C] to-slate-950 border-emerald-400'
              : 'bg-gradient-to-b from-[#2A0E13] to-slate-950 border-rose-500'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">{isCorrectSelection ? '🎉' : '💡'}</span>
              <h4 className="text-sm font-black uppercase tracking-wide text-amber-100">
                {isCorrectSelection ? 'Jawaban Anda 100% Tepat!' : 'Belum Tepat, Coba Lagi!'}
              </h4>
            </div>

            <span
              className={`text-xs font-bold font-mono px-3 py-1 rounded-full ${
                isCorrectSelection
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
              }`}
            >
              {isCorrectSelection ? '+100 XP' : 'Cobalah Opsi Lain'}
            </span>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed font-medium">
            📝 <strong>Penjelasan AI Listening Coach:</strong> {currentEx.explanation}
          </p>

          <div className="pt-1 flex items-center justify-between gap-2">
            <button
              onClick={() => speakAudio(currentEx.audioText)}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-amber-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Putar Ulang Suara AI</span>
            </button>

            {exerciseIndex < LISTENING_EXERCISES.length - 1 && isCorrectSelection && (
              <button
                onClick={() => {
                  setExerciseIndex((prev) => prev + 1);
                  setSelectedOptionKey(null);
                  setShowTranscript(false);
                }}
                className="px-4 py-2 bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black rounded-xl text-xs transition-all shadow-lg flex items-center gap-1.5 hover:brightness-110"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
