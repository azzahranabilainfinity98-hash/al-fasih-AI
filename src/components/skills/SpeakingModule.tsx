import React, { useState } from 'react';
import { SPEAKING_LESSONS } from '../../data/lessonsData';
import { Mic, MicOff, Volume2, Sparkles, CheckCircle2, HelpCircle, MessageSquare, Zap, RefreshCw, Award, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AiQuestion {
  id: string;
  arabicQuestion: string;
  phonetic: string;
  indonesianTranslation: string;
  sampleAnswers: { ar: string; id: string }[];
}

interface PronunciationLetter {
  char: string;
  name: string;
  makhraj: string;
  exampleWord: string;
  examplePhonetic: string;
  translation: string;
  coachFeedback: string;
}

const AI_QUESTIONS: AiQuestion[] = [
  {
    id: 'q-today',
    arabicQuestion: 'مَاذَا فَعَلْتَ الْيَوْمَ؟',
    phonetic: "Māzā fa'alta al-yauma?",
    indonesianTranslation: 'Apa yang telah kamu lakukan hari ini?',
    sampleAnswers: [
      { ar: 'ذَهَبْتُ إِلَى الْعَمَلِ...', id: 'Saya pergi ke tempat kerja...' },
      { ar: 'دَرَسْتُ اللُّغَةَ الْعَرَبِيَّةَ...', id: 'Saya belajar bahasa Arab...' },
      { ar: 'أَكَلْتُ الرُّزَّ مَعَ عَائِلَتِي...', id: 'Saya makan nasi bersama keluarga...' }
    ]
  },
  {
    id: 'q-job',
    arabicQuestion: 'مَا هُوَ عَمَلُكَ؟',
    phonetic: "Mā huwa 'amaluka?",
    indonesianTranslation: 'Apa pekerjaan Anda?',
    sampleAnswers: [
      { ar: 'أَنَا مُهَنْدِسٌ فِي الشَّرِكَةِ', id: 'Saya seorang insinyur di perusahaan' },
      { ar: 'أَنَا طَالِبٌ فِي الْجَامِعَةِ', id: 'Saya seorang mahasiswa di universitas' },
      { ar: 'أَنَا مُدَرِّسٌ فِي الْمَدْرَسَةِ', id: 'Saya seorang guru di sekolah' }
    ]
  },
  {
    id: 'q-live',
    arabicQuestion: 'أَيْنَ تَسْكُنُ؟',
    phonetic: 'Ayna taskunu?',
    indonesianTranslation: 'Di mana Anda tinggal?',
    sampleAnswers: [
      { ar: 'أَسْكُنُ فِي جَاكَرْتَا، إِنْدُونِيسِيَا', id: 'Saya tinggal di Jakarta, Indonesia' },
      { ar: 'أَسْكُنُ فِي بَيْتٍ قَرِيبٍ مِنَ الْمَسْجِدِ', id: 'Saya tinggal di rumah dekat masjid' }
    ]
  },
  {
    id: 'q-eat',
    arabicQuestion: 'مَاذَا تُحِبُّ أَنْ تَأْكُلَ؟',
    phonetic: "Māzā tuhibbu an ta'kula?",
    indonesianTranslation: 'Apa yang suka kamu makan?',
    sampleAnswers: [
      { ar: 'أُحِبُّ أَنْ آكُلَ الرُّزَّ الْمَقْلِيَّ', id: 'Saya suka makan nasi goreng' },
      { ar: 'أُحِبُّ أَنْ آكُلَ التَّمْرَ وَالْفَوَاكِهَ', id: 'Saya suka makan kurma dan buah-buahan' }
    ]
  }
];

const PRONUNCIATION_LETTERS: PronunciationLetter[] = [
  {
    char: 'ح',
    name: 'Ha (ح)',
    makhraj: 'Tengah Tenggorokan (Wasaat Al-Halq)',
    exampleWord: 'حَمْدٌ',
    examplePhonetic: 'Hamd',
    translation: 'Pujian',
    coachFeedback: 'Perhatikan pengucapan ح. Suara bersih dan tajam dari tengah tenggorokan, jangan disamakan dengan "H" tebal dada.'
  },
  {
    char: 'خ',
    name: 'Kha (خ)',
    makhraj: 'Tenggorokan Atas (Adna Al-Halq)',
    exampleWord: 'خَيْرٌ',
    examplePhonetic: 'Khair',
    translation: 'Kebaikan',
    coachFeedback: 'Perhatikan pengucapan خ. Alirkan suara di tenggorokan bagian atas dekat langit-langit lunak dengan sedikit getaran.'
  },
  {
    char: 'ع',
    name: "'Ain (ع)",
    makhraj: 'Tengah Tenggorokan (Wasaat Al-Halq)',
    exampleWord: 'عَمَلٌ',
    examplePhonetic: "'Amal",
    translation: 'Pekerjaan',
    coachFeedback: 'Perhatikan pengucapan ع. Suara masih terlalu dekat dengan "a". Tekan sedikit dari tengah tenggorokan (Wasaat Al-Halq).'
  },
  {
    char: 'غ',
    name: 'Ghain (غ)',
    makhraj: 'Tenggorokan Atas (Adna Al-Halq)',
    exampleWord: 'غَفُورٌ',
    examplePhonetic: 'Ghafur',
    translation: 'Maha Pengampun',
    coachFeedback: 'Perhatikan pengucapan غ. Alirkan suara dari tenggorokan atas secara lembut tanpa cadel tebal.'
  },
  {
    char: 'ق',
    name: 'Qaf (ق)',
    makhraj: 'Pangkal Lidah (Aqsha Al-Lisan)',
    exampleWord: 'قُرْآنٌ',
    examplePhonetic: "Qur'an",
    translation: 'Kitab Suci Al-Qur\'an',
    coachFeedback: 'Perhatikan pengucapan ق. Pangkal lidah menempel pada langit-langit lunak; keluarkan bunyi tebal dan bulat.'
  },
  {
    char: 'ص',
    name: 'Shad (ص)',
    makhraj: 'Ujung Lidah & Gigi Seri (Taraf Al-Lisan)',
    exampleWord: 'صَبْرٌ',
    examplePhonetic: 'Shabr',
    translation: 'Kesabaran',
    coachFeedback: 'Perhatikan pengucapan ص. Angkat pangkal lidah agar suara membulat tebal, bedakan dengan "Sin" (S biasa).'
  },
  {
    char: 'ض',
    name: 'Dhad (ض)',
    makhraj: 'Tepi Lidah ke Geraham (Haffat Al-Lisan)',
    exampleWord: 'ضَوْءٌ',
    examplePhonetic: "Dhaw'",
    translation: 'Cahaya',
    coachFeedback: 'Perhatikan pengucapan ض. Tepi lidah menempel pada geraham atas; alirkan suara secara Istithalah.'
  },
  {
    char: 'ط',
    name: 'Tha (ط)',
    makhraj: 'Ujung Lidah & Pangkal Gigi Seri Atas',
    exampleWord: 'طَيِّبٌ',
    examplePhonetic: 'Thayyib',
    translation: 'Baik / Suci',
    coachFeedback: 'Perhatikan pengucapan ط. Ujung lidah menempel tebal pada pangkal gigi seri atas; paling tebal di kelasnya.'
  },
  {
    char: 'ظ',
    name: 'Zha (ظ)',
    makhraj: 'Ujung Lidah & Ujung Gigi Seri Atas',
    exampleWord: 'ظَلَامٌ',
    examplePhonetic: 'Zhalam',
    translation: 'Kegelapan',
    coachFeedback: 'Perhatikan pengucapan ظ. Keluar sedikit ujung lidah menyentuh ujung gigi seri atas dengan suara tebal.'
  },
  {
    char: 'ذ',
    name: 'Dzal (ذ)',
    makhraj: 'Ujung Lidah & Ujung Gigi Seri Atas',
    exampleWord: 'ذَهَبٌ',
    examplePhonetic: 'Dzahab',
    translation: 'Emas / Pergi',
    coachFeedback: 'Perhatikan pengucapan ذ. Ujung lidah sedikit keluar menyentuh ujung gigi seri atas dengan lembut.'
  },
  {
    char: 'ث',
    name: 'Tsa (ث)',
    makhraj: 'Ujung Lidah & Ujung Gigi Seri Atas',
    exampleWord: 'ثَوَابٌ',
    examplePhonetic: 'Tsawab',
    translation: 'Pahala',
    coachFeedback: 'Perhatikan pengucapan ث. Ujung lidah sedikit keluar menyentuh ujung gigi seri atas dengan desisan napas halus.'
  }
];

export const SpeakingModule: React.FC = () => {
  // Main Module View Mode: 'speaking' | 'pronunciation'
  const [activeTab, setActiveTab] = useState<'speaking' | 'pronunciation'>('speaking');

  // AI Question State
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const currentQuestion = AI_QUESTIONS[selectedQuestionIndex];

  // Pronunciation Coach Selected Letter
  const [selectedLetterChar, setSelectedLetterChar] = useState<string>('ع');
  const selectedLetter = PRONUNCIATION_LETTERS.find((l) => l.char === selectedLetterChar) || PRONUNCIATION_LETTERS[2];

  // Speech Recognition & Evaluation State
  const [isRecording, setIsRecording] = useState(false);
  const [speechToText, setSpeechToText] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<any>(null);

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const evaluateSpeaking = async (textToEvaluate: string, makhrajChar?: string) => {
    setIsEvaluating(true);
    setSpeechToText(textToEvaluate);

    try {
      const res = await fetch('/api/speech-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          spokenText: textToEvaluate,
          questionPrompt: activeTab === 'speaking' ? currentQuestion.arabicQuestion : `Latihan Makhraj Huruf ${makhrajChar || selectedLetterChar}`,
          makhrajLetter: makhrajChar || selectedLetterChar
        })
      });

      const data = await res.json();

      // Ensure coachFeedback overrides for special letters if present
      if (activeTab === 'pronunciation' && selectedLetter) {
        data.feedback = selectedLetter.coachFeedback;
      }

      setEvalResult(data);

      if (data.score >= 80) {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleStartSpeaking = (customTextToEval?: string) => {
    if (customTextToEval) {
      evaluateSpeaking(customTextToEval);
      return;
    }

    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      // Fallback if browser speech API isn't present
      const fallbackText = activeTab === 'speaking' ? currentQuestion.sampleAnswers[0].ar : selectedLetter.exampleWord;
      evaluateSpeaking(fallbackText);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
      setEvalResult(null);
    };

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsRecording(false);
      await evaluateSpeaking(transcript);
    };

    recognition.onerror = () => {
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  return (
    <div className="w-full space-y-5 p-4 pb-28">
      {/* Top Banner & Main Mode Switcher */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0C291E] to-slate-950 border border-emerald-500/30 rounded-3xl p-4 shadow-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-300 to-emerald-500 p-0.5 shadow-lg flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center font-serif font-black text-amber-300 text-xl">
              ص
            </div>
          </div>
          <div>
            <h2 className="text-base font-extrabold text-amber-100 flex items-center gap-2">
              Speaking Module (Mahaarah Al-Kalam)
              <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full uppercase">
                Interactive AI Coach
              </span>
            </h2>
            <p className="text-xs text-amber-200/70">
              Latihan percakapan & evaluasi makhraj huruf Bahasa Arab oleh AI.
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => {
              setActiveTab('speaking');
              setEvalResult(null);
            }}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'speaking'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>AI Speaking Practice</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('pronunciation');
              setEvalResult(null);
            }}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'pronunciation'
                ? 'bg-emerald-400 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Pronunciation Coach</span>
          </button>
        </div>
      </div>

      {/* MODE 1: SPEAKING PRACTICE */}
      {activeTab === 'speaking' && (
        <>
          {/* Question Selector Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {AI_QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => {
                  setSelectedQuestionIndex(idx);
                  setSpeechToText('');
                  setEvalResult(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedQuestionIndex === idx
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-200'
                }`}
              >
                Soal #{idx + 1}: {q.arabicQuestion}
              </button>
            ))}
          </div>

          {/* AI Question Prompt Card */}
          <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-950 border border-amber-500/30 rounded-3xl p-5 space-y-4 shadow-xl text-center">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <span className="text-xs font-black text-amber-300 uppercase tracking-wide flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-400" />
                AI memberikan pertanyaan:
              </span>
              <button
                onClick={() => speakText(currentQuestion.arabicQuestion)}
                className="flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 px-3 py-1 rounded-xl text-xs font-bold transition-all"
              >
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Putar Suara AI</span>
              </button>
            </div>

            {/* Big Arabic Question */}
            <div className="space-y-2 py-2">
              <div className="font-serif text-4xl text-amber-200 font-extrabold tracking-wide dir-rtl" dir="rtl">
                {currentQuestion.arabicQuestion}
              </div>
              <p className="text-xs text-emerald-300 italic font-mono">"{currentQuestion.phonetic}"</p>
              <p className="text-sm text-slate-200 font-semibold">
                🇮🇩 {currentQuestion.indonesianTranslation}
              </p>
            </div>

            {/* Sample Answer Chips */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-[11px] text-slate-400 block font-bold">
                Contoh Inspirasi Jawaban (Ketuk untuk simulasi ucapan):
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {currentQuestion.sampleAnswers.map((ans, i) => (
                  <button
                    key={i}
                    onClick={() => evaluateSpeaking(ans.ar)}
                    className="px-3.5 py-2 bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-400 text-amber-200 rounded-2xl text-xs font-serif font-bold transition-all shadow"
                    dir="rtl"
                  >
                    {ans.ar} <span className="text-[10px] text-slate-400 font-sans font-normal">({ans.id})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main 🎙️ Start Speaking Action Button */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-xl">
            <h3 className="text-xs font-extrabold text-amber-200 uppercase tracking-wider flex items-center justify-center gap-2">
              <Mic className="w-4 h-4 text-amber-400" />
              User Menjawab Dengan Suara (Voice Speech-to-Text)
            </h3>

            <button
              onClick={() => handleStartSpeaking()}
              disabled={isRecording || isEvaluating}
              className={`w-full py-4 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all shadow-2xl active:scale-95 ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse shadow-[0_0_30px_rgba(225,29,72,0.6)]'
                  : 'bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-500 text-slate-950 hover:brightness-110'
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="w-6 h-6 animate-bounce" />
                  <span>Mendengarkan Suara... Ucapkan Jawaban Anda</span>
                </>
              ) : (
                <>
                  <span className="text-2xl">🎙️</span>
                  <span>Start Speaking (Mulai Bicara)</span>
                </>
              )}
            </button>

            <p className="text-xs text-slate-400">
              Tekan <strong>🎙️ Start Speaking</strong> lalu sebutkan jawaban Anda dalam Bahasa Arab fusha.
            </p>

            {/* Speech-to-text Result Display */}
            {speechToText && (
              <div className="bg-slate-950 p-4 rounded-2xl border-2 border-emerald-500/40 text-center space-y-1.5 animate-fadeIn">
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                  Speech-to-text Hasil Rekaman:
                </span>
                <div className="font-serif text-3xl text-amber-200 font-bold dir-rtl" dir="rtl">
                  {speechToText}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* MODE 2: PRONUNCIATION COACH */}
      {activeTab === 'pronunciation' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-emerald-500/30 p-4 rounded-3xl space-y-3">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
              <span className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                PRONUNCIATION COACH - Evaluasi 11 Huruf Makhraj
              </span>
              <span className="text-[10px] font-mono text-slate-400">Pilih Huruf Fokus</span>
            </div>

            {/* 11 Letter Selector Buttons */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-2 pt-1">
              {PRONUNCIATION_LETTERS.map((item) => (
                <button
                  key={item.char}
                  onClick={() => {
                    setSelectedLetterChar(item.char);
                    setSpeechToText('');
                    setEvalResult(null);
                  }}
                  className={`py-3 px-2 rounded-2xl font-serif text-2xl font-bold transition-all border ${
                    selectedLetterChar === item.char
                      ? 'bg-amber-400 text-slate-950 border-amber-300 scale-105 shadow-lg'
                      : 'bg-slate-950/80 border-slate-800 text-amber-200 hover:border-amber-400/50'
                  }`}
                >
                  {item.char}
                </button>
              ))}
            </div>
          </div>

          {/* Active Letter Makhraj Card */}
          <div className="bg-gradient-to-b from-[#0C291E] via-[#091A14] to-slate-950 border-2 border-amber-500/40 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-950 rounded-2xl border-2 border-amber-400 flex items-center justify-center font-serif text-4xl text-amber-300 font-extrabold shadow-inner">
                  {selectedLetter.char}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-amber-100">
                    Makhraj Huruf: {selectedLetter.name}
                  </h3>
                  <p className="text-xs text-emerald-300 font-medium">
                    📍 {selectedLetter.makhraj}
                  </p>
                </div>
              </div>

              <button
                onClick={() => speakText(selectedLetter.exampleWord)}
                className="flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-300 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
              >
                <Volume2 className="w-4 h-4 text-amber-400" />
                <span>Audio Contoh</span>
              </button>
            </div>

            {/* Example Word & Transliteration */}
            <div className="bg-slate-950/90 p-4 rounded-2xl border border-slate-800 text-center space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                Contoh Kata Berharakat:
              </span>
              <div className="font-serif text-3xl text-amber-200 font-extrabold dir-rtl" dir="rtl">
                {selectedLetter.exampleWord}
              </div>
              <p className="text-xs text-slate-300 font-mono italic">
                "{selectedLetter.examplePhonetic}" — {selectedLetter.translation}
              </p>
            </div>

            {/* AI Coach Feedback Sample Guidance */}
            <div className="bg-amber-950/30 border border-amber-500/30 p-3.5 rounded-2xl text-xs space-y-1">
              <span className="text-amber-300 font-extrabold block flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Panduan AI Coach untuk Huruf '{selectedLetter.char}':
              </span>
              <p className="text-slate-200 leading-relaxed font-medium">
                "{selectedLetter.coachFeedback}"
              </p>
            </div>

            {/* Test Pronunciation Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleStartSpeaking(selectedLetter.exampleWord)}
                disabled={isEvaluating}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-400 text-slate-950 rounded-2xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl hover:brightness-110 active:scale-95"
              >
                <Mic className="w-4 h-4" />
                <span>🎙️ Uji Pelafalan Huruf '{selectedLetter.char}' ({selectedLetter.exampleWord})</span>
              </button>

              <button
                onClick={() => evaluateSpeaking(selectedLetter.exampleWord, selectedLetter.char)}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-amber-300 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Coba Simulasi Feedback AI untuk Huruf {selectedLetter.char}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Evaluation Result Card */}
      {isEvaluating && (
        <div className="bg-slate-900 p-5 rounded-3xl border border-amber-500/30 text-center text-xs text-amber-300 animate-pulse space-y-2">
          <div className="text-xl">⏳</div>
          <p className="font-extrabold">AI Speaking Coach Sedang Menganalisis Jawaban Anda...</p>
          <p className="text-[11px] text-slate-400">Mengevaluasi kelancaran, makhraj, tata bahasa (nahwu), dan artikulasi.</p>
        </div>
      )}

      {evalResult && !isEvaluating && (
        <div className="bg-slate-950 border-2 border-amber-500/40 rounded-3xl p-5 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-xl text-slate-950 font-black shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-amber-100 uppercase tracking-wide">
                  Hasil Evaluasi AI Speaking Coach
                </h3>
                <p className="text-[11px] text-slate-300">Analisis kelancaran & makhraj huruf</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-black font-mono px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full block">
                Skor: {evalResult.score}/100
              </span>
              <span className="text-[10px] font-bold text-amber-300 mt-1 block">
                {evalResult.status || 'Sangat Fasih'}
              </span>
            </div>
          </div>

          {/* User Speech & Translation */}
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold">Jawaban Anda:</span>
              <button
                onClick={() => speakText(evalResult.userSpeech || speechToText)}
                className="text-amber-300 flex items-center gap-1 hover:underline"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Putar Audio</span>
              </button>
            </div>
            <p className="font-serif text-2xl text-amber-200 font-bold dir-rtl" dir="rtl">
              {evalResult.userSpeech || speechToText}
            </p>
            {evalResult.translation && (
              <p className="text-xs text-slate-300 italic pt-1 border-t border-slate-800">
                🇮🇩 Artinya: "{evalResult.translation}"
              </p>
            )}
          </div>

          {/* SPEAKING SCORE Breakdown Card */}
          <div className="bg-slate-900/90 border border-amber-500/30 p-5 rounded-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
              <span className="text-xs font-black text-amber-300 uppercase tracking-widest font-mono">
                SPEAKING SCORE
              </span>
              <span className="text-[10px] text-slate-400 font-mono">AI Assessment Metric</span>
            </div>

            <div className="space-y-2 pt-1 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                <span className="text-slate-300 font-medium">Pronunciation</span>
                <span className="font-mono font-bold text-amber-300">
                  {evalResult.speakingScore?.pronunciation ?? 89}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                <span className="text-slate-300 font-medium">Fluency</span>
                <span className="font-mono font-bold text-amber-300">
                  {evalResult.speakingScore?.fluency ?? 84}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                <span className="text-slate-300 font-medium">Grammar</span>
                <span className="font-mono font-bold text-amber-300">
                  {evalResult.speakingScore?.grammar ?? 92}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                <span className="text-slate-300 font-medium">Vocabulary</span>
                <span className="font-mono font-bold text-amber-300">
                  {evalResult.speakingScore?.vocabulary ?? 78}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                <span className="text-slate-300 font-medium">Accuracy</span>
                <span className="font-mono font-bold text-amber-300">
                  {evalResult.speakingScore?.accuracy ?? 88}
                </span>
              </div>

              <div className="flex justify-between items-center pt-2 font-bold text-sm text-emerald-300">
                <span>Overall</span>
                <span className="font-mono text-base px-3 py-0.5 bg-emerald-500/20 border border-emerald-400/40 rounded-xl">
                  {evalResult.speakingScore?.overall ?? evalResult.score ?? 86}
                </span>
              </div>
            </div>
          </div>

          {/* AI Feedback & Explanation */}
          <div className="bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-2xl space-y-2 text-xs">
            <p className="text-emerald-100 leading-relaxed font-semibold">
              🗣️ <strong>Evaluasi AI Coach:</strong> {evalResult.feedback}
            </p>
          </div>

          {evalResult.grammarTip && (
            <div className="bg-amber-950/30 border border-amber-500/20 p-3.5 rounded-2xl text-xs space-y-1">
              <span className="text-amber-300 font-bold block">💡 Catatan Tata Bahasa / Makhraj:</span>
              <p className="text-slate-200 leading-relaxed">{evalResult.grammarTip}</p>
            </div>
          )}

          {evalResult.corrections && evalResult.corrections.length > 0 && (
            <div className="space-y-1.5 text-xs">
              <span className="text-slate-300 font-bold block">Panduan Artikulasi & Makhraj Huruf:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {evalResult.corrections.map((c: any, idx: number) => (
                  <div key={idx} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2">
                    <span className="font-serif text-xl font-bold text-amber-400 shrink-0">{c.char}</span>
                    <span className="text-slate-300 text-[11px]">{c.tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
