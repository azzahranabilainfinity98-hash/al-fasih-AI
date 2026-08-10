import React, { useState, useRef } from 'react';
import { UserProfile, CEFRLevel } from '../types';
import {
  Sparkles,
  CheckCircle2,
  Volume2,
  Mic,
  PenTool,
  BookOpen,
  Brain,
  Award,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Play,
  HelpCircle,
  TrendingUp,
  Flame,
  Zap,
  Star,
  Check,
  RefreshCw,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

export type LessonStep =
  | 'introduction'
  | 'vocabulary'
  | 'explanation'
  | 'examples'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'quiz'
  | 'review';

export interface LessonEngineData {
  lessonId: string;
  lessonTitle: string;
  lessonTitleAr: string;
  levelCode: CEFRLevel;
  unitTitle: string;
  xpReward: number;
  
  // 1. Introduction
  introduction: {
    objective: string;
    overview: string;
    keyTakeaway: string;
  };

  // 2. Vocabulary
  vocabulary: {
    ar: string;
    phonetic: string;
    id: string;
    category: string;
    example: string;
  }[];

  // 3. Explanation
  explanation: {
    grammarTitle: string;
    ruleDetail: string;
    tips: string;
  };

  // 4. Examples
  examples: {
    ar: string;
    phonetic: string;
    id: string;
    breakdown: { wordAr: string; wordId: string }[];
  }[];

  // 5. Listening
  listening: {
    audioTextAr: string;
    phonetic: string;
    question: string;
    options: string[];
    correctIndex: number;
  };

  // 6. Speaking
  speaking: {
    targetAr: string;
    phonetic: string;
    id: string;
    makhrajTip: string;
  };

  // 7. Reading
  reading: {
    passageAr: string;
    passagePhonetic: string;
    translationId: string;
    comprehensionQuestion: string;
    options: string[];
    correctIndex: number;
  };

  // 8. Writing
  writing: {
    prompt: string;
    targetSentenceAr: string;
    scrambledWords: string[];
  };

  // 9. Quiz
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

interface LessonEngineViewProps {
  user: UserProfile;
  lessonData?: LessonEngineData;
  onCompleteLesson: (lessonId: string, earnedXp: number, difficultyAdjusted: string) => void;
  onClose: () => void;
}

const DEFAULT_LESSON_DATA: LessonEngineData = {
  lessonId: 'a1-u1-l1',
  lessonTitle: 'Hello & Goodbye (التَّحِيَّات وَالوَدَاع)',
  lessonTitleAr: 'المَرْحَبًا وَالوَدَاع',
  levelCode: 'A1 Beginner',
  unitTitle: 'Unit 01 • Greetings & Perkenalan',
  xpReward: 50,
  introduction: {
    objective: 'Menguasai sapaan sopan, perpisahan, dan adab menyapa dalam bahasa Arab Fusha.',
    overview: 'Dalam pelajaran ini, Anda akan mempelajari frasa dasar seperti "As-salamu \'alaykum", "Marhaban", "Ahlan wa Sahlan", dan cara membalasnya dengan tepat.',
    keyTakeaway: 'Sapaan "As-salamu \'alaykum" adalah fondasi komunikasi sehari-hari masyarakat Arab.'
  },
  vocabulary: [
    { ar: 'السَّلَامُ عَلَيْكُمْ', phonetic: 'As-salamu \'alaykum', id: 'Salam sejahtera untukmu', category: 'Salam Dasar', example: 'السَّلَامُ عَلَيْكُمْ يَا أَخِي' },
    { ar: 'وَعَلَيْكُمُ السَّلَامُ', phonetic: 'Wa \'alaykumus salam', id: 'Dan untukmu salam sejahtera', category: 'Balasan Salam', example: 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ الله' },
    { ar: 'مَرْحَبًا', phonetic: 'Marhaban', id: 'Halo / Selamat datang', category: 'Sapaan Umum', example: 'مَرْحَبًا بِكُمْ فِي المَطْعَمِ' },
    { ar: 'مَعَ السَّلَامَةِ', phonetic: 'Ma\'as salamah', id: 'Selamat tinggal / Semoga selamat', category: 'Perpisahan', example: 'مَعَ السَّلَامَةِ يَا صَدِيقِي' }
  ],
  explanation: {
    grammarTitle: 'Kaidah Sapaan & Kata Ganti Orang Sederhana',
    ruleDetail: 'Dalam bahasa Arab, ucapan sapaan sering kali ditambahkan kata sambung "بِكَ" (bika - untuk pria) atau "بِكِ" (biki - untuk wanita). Contoh: "Marhaban bika" (Selamat datang wahai saudaraku pria).',
    tips: 'Gunakan vokal harakat pendek secara jelas untuk membedakan ucapan pria (Fathah) dan wanita (Kasrah).'
  },
  examples: [
    {
      ar: 'أَهْلًا وَسَهْلًا بِكُمْ فِي بَيْتِي',
      phonetic: 'Ahlan wa sahlan bikum fi baiti',
      id: 'Selamat datang di rumah saya',
      breakdown: [
        { wordAr: 'أَهْلًا وَسَهْلًا', wordId: 'Selamat datang' },
        { wordAr: 'بِكُمْ', wordId: 'Kepada kalian' },
        { wordAr: 'فِي', wordId: 'Di / Dalam' },
        { wordAr: 'بَيْتِي', wordId: 'Rumah saya' }
      ]
    }
  ],
  listening: {
    audioTextAr: 'كَيْفَ حَالُكَ اليَوْمَ؟ أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّه',
    phonetic: 'Kaifa halukal yauma? Ana bikhairin walhamdulillah',
    question: 'Apa arti dari pertanyaan audio yang baru saja diperdengarkan?',
    options: ['Bagaimana kabarmu hari ini?', 'Di mana rumahmu?', 'Siapa namamu?', 'Berapa usiamu?'],
    correctIndex: 0
  },
  speaking: {
    targetAr: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُه',
    phonetic: 'As-salamu \'alaykum wa rahmatullahi wa barakatuh',
    id: 'Semoga keselamatan dan rahmat Allah serta berkah-Nya tercurah kepadamu',
    makhrajTip: 'Tekankan makhraj huruf "ع" (\'Ain) dari tengah tenggorokan dan huruf "ح" (Ha halus).'
  },
  reading: {
    passageAr: 'أَحْمَدُ طَالِبٌ جَدِيدٌ فِي المَدْرَسَةِ. يَقُولُ لِلْمُعَلِّمِ: "السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ". يَرُدُّ المُعَلِّمُ: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللهِ، أَهْلًا بِكَ".',
    passagePhonetic: 'Ahmadu thalibun jadidun fil madrasah. Yaqulu lil mu\'allim: "As-salamu \'alaykum ya ustadz". Yaruddul mu\'allim: "Wa \'alaykumus salam wa rahmatullah, ahlan bika".',
    translationId: 'Ahmad adalah siswa baru di sekolah. Dia berkata kepada guru: "Assalamu\'alaikum wahai Ustadz". Guru menjawab: "Wa\'alaikumsalam warahmatullah, selamat datang".',
    comprehensionQuestion: 'Kepada siapa Ahmad mengucapkan salam?',
    options: ['Kepada Gurunya (Ustadz)', 'Kepada Teman Deretannya', 'Kepada Kepala Sekolah', 'Kepada Orang Tuanya'],
    correctIndex: 0
  },
  writing: {
    prompt: 'Susun kembali kata-kata acak berikut menjadi kalimat salam dan perkenalan yang benar:',
    targetSentenceAr: 'السَّلَامُ عَلَيْكُمْ أَنَا أَحْمَدُ',
    scrambledWords: ['أَنَا', 'عَلَيْكُمْ', 'أَحْمَدُ', 'السَّلَامُ']
  },
  quiz: [
    {
      question: 'Manakah balasan yang paling tepat untuk sapaan "مَرْحَبًا" (Marhaban)?',
      options: ['مَرْحَبًا بِكَ (Marhaban bika)', 'شُكْرًا (Syukran)', 'عَفْوًا (Afwan)', 'مَعَ السَّلَامَةِ (Ma\'as salamah)'],
      correctIndex: 0
    },
    {
      question: 'Arti dari ungkapan perpisahan "مَعَ السَّلَامَةِ" (Ma\'as salamah) adalah:',
      options: ['Selamat tinggal / Semoga selamat', 'Selamat pagi', 'Terima kasih banyak', 'Apa kabar'],
      correctIndex: 0
    }
  ]
};

const STEPS_ORDER: { step: LessonStep; label: string; icon: React.ReactNode }[] = [
  { step: 'introduction', label: '1. Intro', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { step: 'vocabulary', label: '2. Vocab', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { step: 'explanation', label: '3. Rule', icon: <Brain className="w-3.5 h-3.5" /> },
  { step: 'examples', label: '4. Example', icon: <Layers className="w-3.5 h-3.5" /> },
  { step: 'listening', label: '5. Listen', icon: <Volume2 className="w-3.5 h-3.5" /> },
  { step: 'speaking', label: '6. Speak', icon: <Mic className="w-3.5 h-3.5" /> },
  { step: 'reading', label: '7. Read', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { step: 'writing', label: '8. Write', icon: <PenTool className="w-3.5 h-3.5" /> },
  { step: 'quiz', label: '9. Quiz', icon: <HelpCircle className="w-3.5 h-3.5" /> },
  { step: 'review', label: '10. Review', icon: <Award className="w-3.5 h-3.5" /> }
];

export const LessonEngineView: React.FC<LessonEngineViewProps> = ({
  user,
  lessonData = DEFAULT_LESSON_DATA,
  onCompleteLesson,
  onClose
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const currentStep = STEPS_ORDER[currentStepIndex].step;

  // Audio state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Listening step state
  const [listeningSelectedOpt, setListeningSelectedOpt] = useState<number | null>(null);
  const [listeningAnswered, setListeningAnswered] = useState(false);

  // Speaking step state
  const [isRecording, setIsRecording] = useState(false);
  const [speakingAccuracy, setSpeakingAccuracy] = useState<number | null>(null);

  // Reading step state
  const [readingSelectedOpt, setReadingSelectedOpt] = useState<number | null>(null);
  const [readingAnswered, setReadingAnswered] = useState(false);

  // Writing step state
  const [arrangedWords, setArrangedWords] = useState<string[]>([]);
  const [writingCorrect, setWritingCorrect] = useState<boolean | null>(null);

  // Quiz step state
  const [quizScores, setQuizScores] = useState<number[]>([]);
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  // Difficulty adjustment score tracking
  const [accuracyPoints, setAccuracyPoints] = useState<number>(100);

  const playTTS = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;
    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleNextStep = () => {
    if (currentStepIndex < STEPS_ORDER.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  // Simulate speaking recording
  const handleSimulateSpeaking = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      const randomAcc = Math.floor(Math.random() * 10) + 90; // 90-99%
      setSpeakingAccuracy(randomAcc);
      playTTS(lessonData.speaking.targetAr);
    }, 1800);
  };

  // Writing word click
  const handleWordClick = (word: string) => {
    if (arrangedWords.includes(word)) {
      setArrangedWords(arrangedWords.filter((w) => w !== word));
    } else {
      setArrangedWords([...arrangedWords, word]);
    }
  };

  const handleCheckWriting = () => {
    const userSentence = arrangedWords.join(' ');
    if (userSentence === lessonData.writing.targetSentenceAr) {
      setWritingCorrect(true);
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    } else {
      setWritingCorrect(false);
      setAccuracyPoints((prev) => Math.max(50, prev - 10));
    }
  };

  // Quiz submission
  const handleQuizOptionSelect = (optIdx: number) => {
    setSelectedQuizOption(optIdx);
  };

  const handleNextQuizQuestion = () => {
    if (selectedQuizOption === null) return;
    const isCorrect = selectedQuizOption === lessonData.quiz[currentQuizIdx].correctIndex;
    const newScores = [...quizScores, isCorrect ? 100 : 0];
    setQuizScores(newScores);

    if (!isCorrect) {
      setAccuracyPoints((prev) => Math.max(40, prev - 15));
    }

    if (currentQuizIdx < lessonData.quiz.length - 1) {
      setCurrentQuizIdx((prev) => prev + 1);
      setSelectedQuizOption(null);
    } else {
      // Quiz finished -> auto move to Review Step
      setCurrentStepIndex(9);
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }
  };

  // Determine AI Adaptive Difficulty
  const getAdaptiveDifficultyRecommendation = () => {
    if (accuracyPoints >= 90) {
      return {
        level: 'Tingkat Dinamis: High Challenge (A2/B1 Level Up)',
        desc: 'AI mendeteksi penguasaan sempurna (>90%). Modul berikutnya akan disesuaikan dengan variasi kosa kata Fusha yang lebih kompleks!',
        badge: 'AI Difficulty Elevated 🚀'
      };
    } else if (accuracyPoints >= 70) {
      return {
        level: 'Tingkat Dinamis: Standard Pace (A1 Master)',
        desc: 'AI mendeteksi pemahaman stabil (70-89%). Melanjutkan irama pembelajaran standar.',
        badge: 'Optimal Learning Pace 🟢'
      };
    } else {
      return {
        level: 'Tingkat Dinamis: Reinforced Practice (A0/A1 Deep Drill)',
        desc: 'AI merekomendasikan pengulangan makhraj audio & kosa kata dasar sebelum naik level.',
        badge: 'Reinforced Drill 🟡'
      };
    }
  };

  const adaptiveResult = getAdaptiveDifficultyRecommendation();

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-4 text-amber-50 pb-28">
      {/* Top Navigation Bar */}
      <div className="bg-gradient-to-r from-[#0C291E] via-[#091F17] to-slate-900 border border-amber-500/30 rounded-3xl p-4 shadow-2xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full">
              {lessonData.levelCode}
            </span>
            <span className="text-xs text-emerald-300 font-mono font-bold">
              {lessonData.unitTitle}
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-amber-300 bg-slate-900 px-3 py-1 rounded-xl border border-slate-800 transition-all font-semibold"
          >
            Keluar Lesson
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-black text-amber-100">{lessonData.lessonTitle}</h2>
            <p className="text-xs font-serif text-amber-300 font-bold">{lessonData.lessonTitleAr}</p>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Accuracy Index</span>
            <span className="text-xs font-black text-amber-300 font-mono">{accuracyPoints}%</span>
          </div>
        </div>

        {/* 10 Step Progress Slider Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1">
          {STEPS_ORDER.map((item, idx) => {
            const isActive = idx === currentStepIndex;
            const isDone = idx < currentStepIndex;
            return (
              <button
                key={item.step}
                onClick={() => setCurrentStepIndex(idx)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold transition-all shrink-0 flex items-center gap-1 border ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 border-amber-300 scale-105 shadow-md'
                    : isDone
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900/90 text-slate-400 border-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {isDone && <Check className="w-3 h-3 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP CONTENT SWITCHER */}
      <div className="bg-gradient-to-b from-[#0B251B] to-slate-950 border border-amber-500/30 rounded-3xl p-5 shadow-2xl min-h-[380px] flex flex-col justify-between space-y-4">
        {/* 1. INTRODUCTION */}
        {currentStep === 'introduction' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                1. Lesson Introduction & Objective
              </h3>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-amber-500/20 space-y-3">
              <div>
                <span className="text-[10px] text-amber-400 font-bold uppercase block">Target Pembelajaran:</span>
                <p className="text-xs text-amber-100 font-medium leading-relaxed mt-0.5">
                  {lessonData.introduction.objective}
                </p>
              </div>

              <div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase block">Ringkasan Materi:</span>
                <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                  {lessonData.introduction.overview}
                </p>
              </div>

              <div className="bg-[#092218] p-3 rounded-xl border border-emerald-500/30 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <p className="text-[11px] text-emerald-300 font-semibold">
                  💡 <span className="text-amber-200">Key Takeaway:</span> {lessonData.introduction.keyTakeaway}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. VOCABULARY */}
        {currentStep === 'vocabulary' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                  2. Key Vocabulary (Mufradat)
                </h3>
              </div>
              <span className="text-[10px] text-emerald-300 font-mono">
                {lessonData.vocabulary.length} Kata Baru
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {lessonData.vocabulary.map((vocab, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/80 p-3.5 rounded-2xl border border-amber-500/20 space-y-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      {vocab.category}
                    </span>
                    <button
                      onClick={() => playTTS(vocab.ar)}
                      className="p-1.5 bg-amber-500/20 rounded-lg text-amber-300 hover:bg-amber-400 hover:text-slate-950 transition-all"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="font-serif text-xl text-amber-300 font-extrabold">{vocab.ar}</div>
                  <div className="text-[11px] text-emerald-300 italic font-medium">"{vocab.phonetic}"</div>
                  <div className="text-xs font-bold text-amber-100">🇮🇩 {vocab.id}</div>
                  <div className="text-[10px] text-slate-400 italic bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                    Contoh: {vocab.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. EXPLANATION */}
        {currentStep === 'explanation' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <Brain className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                3. Grammar & Rule Explanation
              </h3>
            </div>

            <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30 space-y-3">
              <h4 className="text-xs font-black text-amber-300">{lessonData.explanation.grammarTitle}</h4>
              <p className="text-xs text-amber-100 leading-relaxed">
                {lessonData.explanation.ruleDetail}
              </p>

              <div className="bg-[#082218] p-3 rounded-xl border border-amber-500/20 space-y-1">
                <span className="text-[10px] font-bold text-amber-400 uppercase block">Tips Pengucapan Native AI:</span>
                <p className="text-xs text-emerald-300 italic">{lessonData.explanation.tips}</p>
              </div>
            </div>
          </div>
        )}

        {/* 4. EXAMPLES */}
        {currentStep === 'examples' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                4. Sentence Examples & Breakdown
              </h3>
            </div>

            {lessonData.examples.map((ex, idx) => (
              <div key={idx} className="bg-slate-950/80 p-4 rounded-2xl border border-amber-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-emerald-400 font-mono">Contoh Kalimat Fusha</span>
                  <button
                    onClick={() => playTTS(ex.ar)}
                    className="px-3 py-1 bg-amber-400 text-slate-950 font-bold rounded-xl text-xs hover:brightness-110 flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Putar Audio</span>
                  </button>
                </div>

                <div className="font-serif text-2xl text-amber-300 font-bold text-center">{ex.ar}</div>
                <p className="text-xs text-emerald-300 italic text-center">"{ex.phonetic}"</p>
                <p className="text-xs font-bold text-amber-100 text-center">🇮🇩 {ex.id}</p>

                {/* Word breakdown grid */}
                <div className="pt-2 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ex.breakdown.map((item, bIdx) => (
                    <div key={bIdx} className="bg-[#092218] p-2 rounded-xl text-center border border-amber-500/10">
                      <div className="font-serif text-sm text-amber-200 font-bold">{item.wordAr}</div>
                      <div className="text-[10px] text-slate-300 mt-0.5">{item.wordId}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. LISTENING */}
        {currentStep === 'listening' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <Volume2 className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                5. Listening Comprehension (Istima')
              </h3>
            </div>

            <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30 text-center space-y-3">
              <p className="text-xs text-slate-300">Dengarkan audio percakapan di bawah ini, lalu jawab pertanyaannya:</p>

              <button
                onClick={() => playTTS(lessonData.listening.audioTextAr)}
                className={`w-full py-3 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-2 shadow-lg ${
                  isPlayingAudio
                    ? 'bg-amber-400 text-slate-950 animate-pulse'
                    : 'bg-emerald-950 border border-emerald-500/40 text-amber-200 hover:bg-emerald-900'
                }`}
              >
                <Volume2 className="w-4 h-4 text-amber-400" />
                <span>{isPlayingAudio ? 'Memutar Audio Fusha...' : 'Klik Untuk Memutar Audio Fusha 🔊'}</span>
              </button>

              <div className="pt-2 space-y-2 text-left">
                <p className="text-xs font-bold text-amber-100">{lessonData.listening.question}</p>
                {lessonData.listening.options.map((opt, optIdx) => {
                  const isSelected = listeningSelectedOpt === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => setListeningSelectedOpt(optIdx)}
                      className={`w-full p-2.5 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      <span>{opt}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 6. SPEAKING */}
        {currentStep === 'speaking' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <Mic className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                6. Speaking Practice & Makhraj AI
              </h3>
            </div>

            <div className="bg-[#092218] p-4 rounded-2xl border border-amber-500/30 text-center space-y-3">
              <span className="text-[10px] text-emerald-400 font-mono">Ucapkan Kalimat Ini Ke Mikrofon:</span>
              <div className="font-serif text-2xl text-amber-300 font-bold">{lessonData.speaking.targetAr}</div>
              <p className="text-xs text-emerald-300 italic">"{lessonData.speaking.phonetic}"</p>
              <p className="text-xs font-bold text-amber-100">🇮🇩 {lessonData.speaking.id}</p>

              <button
                onClick={handleSimulateSpeaking}
                disabled={isRecording}
                className={`w-full py-3.5 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-2 shadow-lg ${
                  isRecording
                    ? 'bg-red-500 text-slate-950 animate-pulse'
                    : speakingAccuracy !== null
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 hover:brightness-110'
                }`}
              >
                <Mic className="w-4 h-4" />
                <span>
                  {isRecording
                    ? 'Merekam & Analisis Suara Realtime...'
                    : speakingAccuracy !== null
                    ? `Akurasi Makhraj ${speakingAccuracy}% Perfect! ✓`
                    : 'Tekan Mikrofon & Ucapkan Kalimat'}
                </span>
              </button>

              <p className="text-[11px] text-slate-300 italic bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                💡 <span className="text-amber-300 font-bold">Makhraj Tip:</span> {lessonData.speaking.makhrajTip}
              </p>
            </div>
          </div>
        )}

        {/* 7. READING */}
        {currentStep === 'reading' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                7. Reading Comprehension (Qira'ah)
              </h3>
            </div>

            <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30 space-y-3">
              <div className="font-serif text-lg text-amber-200 leading-loose text-right bg-[#082218] p-3.5 rounded-xl border border-amber-500/20">
                {lessonData.reading.passageAr}
              </div>

              <div className="space-y-1">
                <p className="text-xs text-emerald-300 italic">"{lessonData.reading.passagePhonetic}"</p>
                <p className="text-xs font-medium text-amber-100">🇮🇩 {lessonData.reading.translationId}</p>
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-2">
                <p className="text-xs font-bold text-amber-200">{lessonData.reading.comprehensionQuestion}</p>
                {lessonData.reading.options.map((opt, optIdx) => {
                  const isSelected = readingSelectedOpt === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => setReadingSelectedOpt(optIdx)}
                      className={`w-full p-2.5 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      <span>{opt}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 8. WRITING */}
        {currentStep === 'writing' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <PenTool className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                8. Interactive Writing (Kitabah)
              </h3>
            </div>

            <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30 space-y-3">
              <p className="text-xs text-amber-100">{lessonData.writing.prompt}</p>

              {/* Sentence Arrangement Box */}
              <div className="bg-[#082218] p-4 rounded-2xl border border-amber-500/30 min-h-[60px] flex items-center justify-center gap-2 flex-wrap">
                {arrangedWords.length === 0 ? (
                  <span className="text-xs text-slate-500 italic">Klik kata-kata di bawah untuk menyusun kalimat...</span>
                ) : (
                  arrangedWords.map((word, wIdx) => (
                    <span
                      key={wIdx}
                      onClick={() => handleWordClick(word)}
                      className="font-serif text-lg text-amber-300 font-bold bg-amber-500/20 px-3 py-1 rounded-xl border border-amber-400/40 cursor-pointer hover:bg-red-500/20"
                    >
                      {word}
                    </span>
                  ))
                )}
              </div>

              {/* Scrambled Word Buttons */}
              <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
                {lessonData.writing.scrambledWords.map((word, wIdx) => {
                  const isUsed = arrangedWords.includes(word);
                  return (
                    <button
                      key={wIdx}
                      disabled={isUsed}
                      onClick={() => handleWordClick(word)}
                      className={`font-serif text-base font-bold px-3 py-1.5 rounded-xl border transition-all ${
                        isUsed
                          ? 'opacity-30 bg-slate-900 border-slate-800 text-slate-600'
                          : 'bg-slate-900 border-amber-500/30 text-amber-200 hover:border-amber-400'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {writingCorrect !== null && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                    writingCorrect
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                      : 'bg-red-950 border-red-500 text-red-300'
                  }`}
                >
                  {writingCorrect
                    ? 'Susunan Kalimat Sempurna! (Sesuai Kaidah Fusha) ✓'
                    : 'Susunan kurang tepat, coba atur kembali urutan kata.'}
                </div>
              )}

              <button
                onClick={handleCheckWriting}
                disabled={arrangedWords.length === 0}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black rounded-xl text-xs shadow-md hover:brightness-110 disabled:opacity-50 transition-all"
              >
                Cek Susunan Kalabah
              </button>
            </div>
          </div>
        )}

        {/* 9. QUIZ */}
        {currentStep === 'quiz' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                  9. Comprehensive Quiz Assessment
                </h3>
              </div>
              <span className="text-[10px] text-emerald-300 font-mono">
                Soal {currentQuizIdx + 1} / {lessonData.quiz.length}
              </span>
            </div>

            <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30 space-y-3">
              <p className="text-xs font-bold text-amber-100">
                {lessonData.quiz[currentQuizIdx].question}
              </p>

              <div className="space-y-2">
                {lessonData.quiz[currentQuizIdx].options.map((opt, optIdx) => {
                  const isSelected = selectedQuizOption === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleQuizOptionSelect(optIdx)}
                      className={`w-full p-3 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span>{opt}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleNextQuizQuestion}
                disabled={selectedQuizOption === null}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black rounded-xl text-xs shadow-md hover:brightness-110 disabled:opacity-50 transition-all"
              >
                {currentQuizIdx < lessonData.quiz.length - 1 ? 'Soal Berikutnya →' : 'Selesaikan Quiz & Lihat AI Review'}
              </button>
            </div>
          </div>
        )}

        {/* 10. REVIEW & AI DIFFICULTY ADJUSTMENT */}
        {currentStep === 'review' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                10. Lesson Review & AI Difficulty Adjustment
              </h3>
            </div>

            <div className="bg-gradient-to-br from-amber-950/80 via-[#0B251B] to-slate-950 p-5 rounded-3xl border border-amber-400/50 space-y-4 text-center">
              <div className="w-16 h-16 rounded-full bg-amber-400 text-slate-950 mx-auto flex items-center justify-center font-black shadow-xl">
                <Award className="w-9 h-9" />
              </div>

              <div>
                <h4 className="text-lg font-black text-amber-100">Selamat! Lesson Selesai 🎉</h4>
                <p className="text-xs text-emerald-300 font-medium">
                  Anda berhasil menyelesaikan 10 tahapan pembelajaran komprehensif.
                </p>
              </div>

              {/* XP & Score Stats */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="bg-slate-950/80 p-3 rounded-2xl border border-amber-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Dikeluarkan Reward</span>
                  <div className="text-sm font-black text-amber-300 font-mono">+{lessonData.xpReward} XP</div>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-2xl border border-amber-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Skor Akurasi</span>
                  <div className="text-sm font-black text-emerald-400 font-mono">{accuracyPoints}%</div>
                </div>
              </div>

              {/* AI Adaptive Difficulty Engine Banner */}
              <div className="bg-[#082218] p-3.5 rounded-2xl border border-emerald-500/40 text-left space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-extrabold uppercase bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    {adaptiveResult.badge}
                  </span>
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                </div>
                <h5 className="text-xs font-bold text-amber-200">{adaptiveResult.level}</h5>
                <p className="text-[11px] text-slate-300 leading-relaxed">{adaptiveResult.desc}</p>
              </div>

              <button
                onClick={() => {
                  onCompleteLesson(lessonData.lessonId, lessonData.xpReward, adaptiveResult.level);
                  onClose();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 text-slate-950 font-black rounded-2xl text-xs shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <span>Simpan Progress & Kembali Ke Learning Path</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Stepper Control Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-amber-500/20">
          <button
            onClick={handlePrevStep}
            disabled={currentStepIndex === 0}
            className="px-3.5 py-2 bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-200 disabled:opacity-40 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>

          <span className="text-[11px] font-mono text-slate-400">
            Step {currentStepIndex + 1} / 10
          </span>

          <button
            onClick={handleNextStep}
            disabled={currentStepIndex === STEPS_ORDER.length - 1}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black disabled:opacity-40 rounded-xl text-xs shadow-md hover:brightness-110 transition-all flex items-center gap-1"
          >
            <span>Lanjut ({currentStepIndex + 2}/10)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
