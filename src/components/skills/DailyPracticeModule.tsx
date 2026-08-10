import React, { useState } from 'react';
import {
  Sparkles,
  Target,
  Clock,
  Flame,
  CheckCircle2,
  Play,
  Volume2,
  Mic,
  MessageSquare,
  BookOpen,
  Brain,
  Headphones,
  Award,
  Zap,
  ArrowRight,
  RefreshCw,
  RotateCcw,
  Star,
  Check,
  ChevronRight
} from 'lucide-react';

export interface DailyPracticeModuleProps {
  onUpdateXp?: (xpEarned: number) => void;
  onOpenSkillModule?: (skill: string) => void;
}

// 1. Vocabulary Items (5 Items)
const DAILY_VOCAB = [
  {
    id: 'v1',
    ar: 'المَطَارُ',
    harakat: 'المَطَارُ',
    latin: 'Al-Mathaaru',
    idMeaning: 'Bandara / Airport',
    category: 'A2 • Transportasi',
    example: 'أَنَا فِي المَطَارِ الآنَ',
    exampleId: 'Saya sedang di bandara sekarang.'
  },
  {
    id: 'v2',
    ar: 'الحَقِيبَةُ',
    harakat: 'الحَقِيبَةُ',
    latin: 'Al-Haqiibatu',
    idMeaning: 'Tas / Koper',
    category: 'A1 • Barang',
    example: 'هَذِهِ حَقِيبَتِي الجَدِيدَةُ',
    exampleId: 'Ini adalah tas baru saya.'
  },
  {
    id: 'v3',
    ar: 'الفُنْدُقُ',
    harakat: 'الفُنْدُقُ',
    latin: 'Al-Funduqu',
    idMeaning: 'Hotel / Penginapan',
    category: 'A2 • Safar & Umrah',
    example: 'الفُنْدُقُ قَرِيبٌ مِنَ المَسْجِدِ',
    exampleId: 'Hotel itu dekat dari masjid.'
  },
  {
    id: 'v4',
    ar: 'جَوَازُ السَّفَرِ',
    harakat: 'جَوَازُ السَّفَرِ',
    latin: 'Jawaazu As-Safari',
    idMeaning: 'Paspor / Travel Passport',
    category: 'A2 • Dokumen',
    example: 'أَيْنَ جَوَازُ سَفَرِكَ؟',
    exampleId: 'Di mana paspor kamu?'
  },
  {
    id: 'v5',
    ar: 'الحَافِلَةُ',
    harakat: 'الحَافِلَةُ',
    latin: 'Al-Haafilatu',
    idMeaning: 'Bus / City Bus',
    category: 'A1 • Transportasi',
    example: 'ركِبْتُ الحَافِلَةَ فِي الصَّبَاحِ',
    exampleId: 'Saya naik bus di pagi hari.'
  }
];

// 2. Grammar Items (3 Items)
const DAILY_GRAMMAR = [
  {
    id: 'g1',
    question: 'Pilih kata tunjuk (Isim Isyarah) yang tepat untuk kalimat: "... حَقِيبَةٌ جَمِيلَةٌ"',
    options: ['هَذَا (Haza)', 'هَذِهِ (Hazihi)', 'ذَلِكَ (Zalika)', 'هُوَ (Huwa)'],
    correctIndex: 1,
    explanation: 'Menggunakan "هَذِهِ" karena kata "حَقِيبَةٌ" bergender Muannas (memiliki Ta\' Marbutah ة di akhir).'
  },
  {
    id: 'g2',
    question: 'Bentuk kata kerja (Fi\'il Madhi) untuk subjek perempuan (Dhamir هِيَ) dari kata "ذَهَبَ" adalah:',
    options: ['ذَهَبْتُ (Zahabtu)', 'ذَهَبُوا (Zahabuu)', 'ذَهَبَتْ (Zahabat)', 'يَذْهَبُ (Yazhabu)'],
    correctIndex: 2,
    explanation: 'Untuk Dhamir هِيَ (Dia Perempuan), Fi\'il Madhi ditambah Ta\' At-Ta\'nith As-Sakinah (تْ) di akhir menjadi "ذَهَبَتْ".'
  },
  {
    id: 'g3',
    question: 'Susunan Kalimat "المَسْجِدُ كَبِيرٌ" (Masjid itu besar) terdiri dari struktur Nahwu:',
    options: ['Fi\'il & Fa\'il', 'Mubtada\' & Khabar', 'Harf Jar & Majrur', 'Mudhaf & Mudhaf Ilaih'],
    correctIndex: 1,
    explanation: 'Kalimat Ismiyyah yang diawali Isim Ma\'rifah (المَسْجِدُ) sebagai Mubtada\' dan kata sifat (كَبِيرٌ) sebagai Khabar.'
  }
];

// 3. Reading Item (1 Passage)
const DAILY_READING = {
  id: 'r1',
  titleAr: 'فِي المَطَارِ جَدَّةَ',
  titleId: 'Di Bandara Jeddah',
  passageAr: 'وَصَلَ أَحْمَدُ إِلَى مَطَارِ جَدَّةَ فِي الصَّبَاحِ. حَمَلَ حَقِيبَتَهُ وَذَهَبَ إِلَى الفُنْدُقِ بِالحَافِلَةِ. كَانَ المَطَارُ كَبِيرًا وَجَمِيلًا.',
  passageLatin: 'Washala Ahmadu ilaa mathaari Jaddata fis-shabaah. Hamala haqiibatahu wa zahaba ilal-funduqi bil-haafilah. Kaana al-mathaaru kabiiran wa jamiilan.',
  passageTranslation: 'Ahmad tiba di bandara Jeddah pada pagi hari. Dia membawa tasnya dan pergi ke hotel menggunakan bus. Bandara itu sangat besar dan indah.',
  question: 'Bagaimana Ahmad pergi dari bandara menuju hotel?',
  options: ['Naik Taksi (Taksi)', 'Naik Bus (Bil-Haafilah)', 'Jalan Kaki', 'Naik Kereta'],
  correctIndex: 1,
  explanation: 'Tercantum pada kalimat "وَذَهَبَ إِلَى الفُنْدُقِ بِالحَافِلَةِ" (dan dia pergi ke hotel dengan bus).'
};

// 4. Listening Item (1 Item)
const DAILY_LISTENING = {
  id: 'l1',
  audioText: 'أَهْلًا وَسَهْلًا! أَيْنَ جَوَازُ سَفَرِكَ يَا أَخِي؟',
  latinText: 'Ahlan wa sahlan! Ayna jawaazu safarika yaa akhi?',
  idTranslation: 'Selamat datang! Di mana paspor kamu wahai saudaraku?',
  question: 'Apa yang ditanyakan oleh petugas dalam rekaman audio tersebut?',
  options: ['Menanyakan nama', 'Menanyakan tempat hotel', 'Menanyakan letak paspor', 'Menanyakan tiket bus'],
  correctIndex: 2,
  explanation: 'Petugas mengucapkan "أَيْنَ جَوَازُ سَفَرِكَ؟" yang artinya "Di mana paspor kamu?".'
};

// 5. Speaking Item (1 Item)
const DAILY_SPEAKING = {
  id: 's1',
  arText: 'أَنَا قَادِمٌ لِلعُمْرَةِ وَالزِّيَارَةِ',
  latinText: 'Ana qaadimun lil-\'umrati waz-ziyaarah',
  idTranslation: 'Saya datang untuk ibadah umrah dan ziarah.',
  tip: 'Tekan tombol mikrofon dan ucapkan kalimat di atas dengan tajwid makhraj yang fasih.'
};

// 6. Conversation Item (1 Roleplay Turn)
const DAILY_CONVERSATION = {
  id: 'c1',
  aiPromptAr: 'مَرْحَبًا بِكَ فِي المَمْلَكَةِ! هَلْ هَذِهِ زِيَارَتُكَ الأُولَى؟',
  aiPromptLatin: 'Marhaban bika fil-mamlakah! Hal hazihi ziyaaratuka al-uulaa?',
  aiPromptId: 'Selamat datang di Kerajaan! Apakah ini kunjungan pertama Anda?',
  userReplies: [
    { ar: 'نَعَمْ، هَذِهِ زِيَارَتِي الأُولَى لِلعُمْرَةِ', latin: 'Na\'am, hazihi ziyaaratii al-uulaa lil-\'umrah', id: 'Ya, ini kunjungan pertama saya untuk umrah' },
    { ar: 'لَا، زُرْتُ مَكَّةَ فِي العَامِ المَاضِي', latin: 'Laa, zurtu Makkata fil-\'aamil-maadhii', id: 'Tidak, saya pernah mengunjungi Makkah tahun lalu' },
    { ar: 'أَنَا سَعِيدٌ جِدًّا بِوُصُولِي هُنَا', latin: 'Ana sa\'iidun jiddaan bi-wushuulii hunaa', id: 'Saya sangat senang tiba di sini' }
  ]
};

export const DailyPracticeModule: React.FC<DailyPracticeModuleProps> = ({
  onUpdateXp,
  onOpenSkillModule
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [playingText, setPlayingText] = useState<string | null>(null);

  // Completed Items Tracking
  const [completedVocabIds, setCompletedVocabIds] = useState<string[]>([]);
  const [completedGrammarIds, setCompletedGrammarIds] = useState<string[]>([]);
  const [isReadingCompleted, setIsReadingCompleted] = useState<boolean>(false);
  const [isListeningCompleted, setIsListeningCompleted] = useState<boolean>(false);
  const [isSpeakingCompleted, setIsSpeakingCompleted] = useState<boolean>(false);
  const [isConversationCompleted, setIsConversationCompleted] = useState<boolean>(false);

  // User Quiz Selections
  const [selectedGrammarAnswers, setSelectedGrammarAnswers] = useState<Record<string, number>>({});
  const [selectedReadingAnswer, setSelectedReadingAnswer] = useState<number | null>(null);
  const [selectedListeningAnswer, setSelectedListeningAnswer] = useState<number | null>(null);
  const [speakingRecorded, setSpeakingRecorded] = useState<boolean>(false);
  const [selectedConversationReply, setSelectedConversationReply] = useState<number | null>(null);

  // Total XP Earned Session
  const [sessionXp, setSessionXp] = useState<number>(0);

  // Calculate overall progress percentage
  // Total exercises = 5 (Vocab) + 3 (Grammar) + 1 (Reading) + 1 (Listening) + 1 (Speaking) + 1 (Conversation) = 12 Items
  const totalItems = 12;
  const completedCount =
    completedVocabIds.length +
    completedGrammarIds.length +
    (isReadingCompleted ? 1 : 0) +
    (isListeningCompleted ? 1 : 0) +
    (isSpeakingCompleted ? 1 : 0) +
    (isConversationCompleted ? 1 : 0);

  const progressPercent = Math.round((completedCount / totalItems) * 100);

  // Audio Playback Helper
  const handlePlayTTS = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setPlayingText(text);
    setIsPlayingAudio(true);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setPlayingText(null);
    };
    utterance.onerror = () => {
      setIsPlayingAudio(false);
      setPlayingText(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleVocabComplete = (id: string) => {
    if (completedVocabIds.includes(id)) {
      setCompletedVocabIds(completedVocabIds.filter((item) => item !== id));
    } else {
      setCompletedVocabIds([...completedVocabIds, id]);
      setSessionXp((prev) => prev + 10);
      if (onUpdateXp) onUpdateXp(10);
    }
  };

  const handleSelectGrammarAnswer = (questionId: string, optionIdx: number, correctIdx: number) => {
    setSelectedGrammarAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    if (!completedGrammarIds.includes(questionId) && optionIdx === correctIdx) {
      setCompletedGrammarIds((prev) => [...prev, questionId]);
      setSessionXp((prev) => prev + 15);
      if (onUpdateXp) onUpdateXp(15);
    }
  };

  const handleSelectReadingAnswer = (optionIdx: number) => {
    setSelectedReadingAnswer(optionIdx);
    if (!isReadingCompleted && optionIdx === DAILY_READING.correctIndex) {
      setIsReadingCompleted(true);
      setSessionXp((prev) => prev + 20);
      if (onUpdateXp) onUpdateXp(20);
    }
  };

  const handleSelectListeningAnswer = (optionIdx: number) => {
    setSelectedListeningAnswer(optionIdx);
    if (!isListeningCompleted && optionIdx === DAILY_LISTENING.correctIndex) {
      setIsListeningCompleted(true);
      setSessionXp((prev) => prev + 20);
      if (onUpdateXp) onUpdateXp(20);
    }
  };

  const handleSimulateSpeakingRecord = () => {
    handlePlayTTS(DAILY_SPEAKING.arText);
    setSpeakingRecorded(true);
    setTimeout(() => {
      if (!isSpeakingCompleted) {
        setIsSpeakingCompleted(true);
        setSessionXp((prev) => prev + 20);
        if (onUpdateXp) onUpdateXp(20);
      }
    }, 1200);
  };

  const handleSelectConversationReply = (idx: number) => {
    setSelectedConversationReply(idx);
    handlePlayTTS(DAILY_CONVERSATION.userReplies[idx].ar);
    if (!isConversationCompleted) {
      setIsConversationCompleted(true);
      setSessionXp((prev) => prev + 25);
      if (onUpdateXp) onUpdateXp(25);
    }
  };

  return (
    <div className="w-full space-y-6 max-w-5xl mx-auto p-4 sm:p-6 bg-slate-950/90 border border-amber-500/30 rounded-3xl text-slate-100 shadow-2xl">
      {/* 1. TOP HEADER BANNER */}
      <div className="p-6 bg-gradient-to-r from-[#0C291E] via-[#091F17] to-slate-900 border-2 border-amber-500/40 rounded-3xl space-y-4 relative overflow-hidden shadow-2xl">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-500/20 pb-4">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl text-slate-950 shadow-lg">
              <Sparkles className="w-6 h-6 stroke-[2.5]" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-amber-200 tracking-tight">
                  TODAY'S PRACTICE
                </h2>
                <span className="text-[10px] bg-amber-500/20 border border-amber-400/40 text-amber-300 px-2.5 py-0.5 rounded-full font-mono font-bold">
                  AI Generated
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium mt-0.5">
                Setiap hari AI membuat paket latihan otomatis serba lengkap.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-950 border border-amber-500/30 px-3 py-1.5 rounded-full text-xs font-mono text-amber-300 font-bold">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Target 10–15 Menit</span>
            </div>
            <div className="flex items-center gap-1.5 bg-orange-950/60 border border-orange-500/40 px-3 py-1.5 rounded-full text-xs font-mono text-orange-300 font-bold">
              <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
              <span>12 Day Streak 🔥</span>
            </div>
          </div>
        </div>

        {/* PROGRESS OVERVIEW DISPLAY */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-1">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-amber-200 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-amber-400" />
                Progress Latihan Hari Ini: {completedCount} / {totalItems} Selesai
              </span>
              <span className="text-emerald-400 font-mono font-bold">{progressPercent}%</span>
            </div>

            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-4 bg-slate-950/80 p-3 rounded-2xl border border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
              <div>
                <div className="text-xs font-black text-amber-100">+{sessionXp} XP Diperoleh</div>
                <div className="text-[10px] text-emerald-300">Target Hari Ini +100 XP</div>
              </div>
            </div>
            {progressPercent === 100 && (
              <span className="px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-wider animate-bounce">
                SELESAI ★
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 2. SUMMARY BREAKDOWN CARDS (REQUESTED BY USER):
          - 5 Vocabulary
          - 3 Grammar
          - 1 Reading
          - 1 Listening
          - 1 Speaking
          - 1 Conversation
      */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {/* 1. Vocabulary */}
        <div
          onClick={() => setActiveStepIndex(0)}
          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
            activeStepIndex === 0
              ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-lg scale-105'
              : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-extrabold">🔤 VOCAB</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${completedVocabIds.length === 5 ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-950/60'}`}>
              {completedVocabIds.length}/5
            </span>
          </div>
          <div className="text-sm font-black">5 Vocabulary</div>
          <div className="text-[10px] opacity-80">Mufradat Harian</div>
        </div>

        {/* 2. Grammar */}
        <div
          onClick={() => setActiveStepIndex(1)}
          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
            activeStepIndex === 1
              ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-lg scale-105'
              : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-extrabold">📖 GRAMMAR</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${completedGrammarIds.length === 3 ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-950/60'}`}>
              {completedGrammarIds.length}/3
            </span>
          </div>
          <div className="text-sm font-black">3 Grammar</div>
          <div className="text-[10px] opacity-80">Nahwu &amp; Shorof</div>
        </div>

        {/* 3. Reading */}
        <div
          onClick={() => setActiveStepIndex(2)}
          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
            activeStepIndex === 2
              ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-lg scale-105'
              : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-extrabold">📚 READING</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${isReadingCompleted ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-950/60'}`}>
              {isReadingCompleted ? '1/1' : '0/1'}
            </span>
          </div>
          <div className="text-sm font-black">1 Reading</div>
          <div className="text-[10px] opacity-80">Qira'ah Singkat</div>
        </div>

        {/* 4. Listening */}
        <div
          onClick={() => setActiveStepIndex(3)}
          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
            activeStepIndex === 3
              ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-lg scale-105'
              : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-extrabold">🎧 LISTENING</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${isListeningCompleted ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-950/60'}`}>
              {isListeningCompleted ? '1/1' : '0/1'}
            </span>
          </div>
          <div className="text-sm font-black">1 Listening</div>
          <div className="text-[10px] opacity-80">Istmā' Audio</div>
        </div>

        {/* 5. Speaking */}
        <div
          onClick={() => setActiveStepIndex(4)}
          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
            activeStepIndex === 4
              ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-lg scale-105'
              : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-extrabold">🎙️ SPEAKING</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${isSpeakingCompleted ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-950/60'}`}>
              {isSpeakingCompleted ? '1/1' : '0/1'}
            </span>
          </div>
          <div className="text-sm font-black">1 Speaking</div>
          <div className="text-[10px] opacity-80">Pelafalan Makhraj</div>
        </div>

        {/* 6. Conversation */}
        <div
          onClick={() => setActiveStepIndex(5)}
          className={`p-3 rounded-2xl border cursor-pointer transition-all ${
            activeStepIndex === 5
              ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-lg scale-105'
              : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40 text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-extrabold">💬 CONVERSATION</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${isConversationCompleted ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-950/60'}`}>
              {isConversationCompleted ? '1/1' : '0/1'}
            </span>
          </div>
          <div className="text-sm font-black">1 Conversation</div>
          <div className="text-[10px] opacity-80">Dialog Skenario</div>
        </div>
      </div>

      {/* 3. ACTIVE EXERCISE MODULE CONTENT */}
      <div className="p-6 bg-slate-900/90 border border-amber-500/30 rounded-3xl space-y-6 shadow-xl">
        {/* MODULE 1: 5 VOCABULARY */}
        {activeStepIndex === 0 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-mono font-bold text-xs">
                  SECTION 1/6
                </span>
                <h3 className="text-lg font-black text-amber-200">
                  🔤 5 Vocabulary Hari Ini (Mufradat Practice)
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {completedVocabIds.length} dari 5 Dikuasai
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Dengarkan pengucapan audio, pelajari arti kata, dan centang kata yang sudah kamu hapal untuk menyelesaikan target Vocabulary hari ini.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {DAILY_VOCAB.map((vocab, index) => {
                const isCompleted = completedVocabIds.includes(vocab.id);
                return (
                  <div
                    key={vocab.id}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                      isCompleted
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                        : 'bg-slate-950 border-slate-800 hover:border-amber-500/40 text-slate-100'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full">
                          #{index + 1} • {vocab.category}
                        </span>
                        <button
                          onClick={() => handlePlayTTS(vocab.harakat)}
                          className={`p-2 rounded-xl border transition-all ${
                            playingText === vocab.harakat
                              ? 'bg-amber-400 text-slate-950 border-amber-300 animate-pulse'
                              : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-2xl font-serif font-bold text-amber-200 pt-1 dir-rtl" dir="rtl">
                        {vocab.harakat}
                      </div>
                      <div className="text-xs text-emerald-300 font-mono italic">"{vocab.latin}"</div>
                      <div className="text-xs font-bold text-slate-200">{vocab.idMeaning}</div>

                      <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-800/80">
                        <span className="text-amber-300 font-serif dir-rtl inline-block mr-1" dir="rtl">{vocab.example}</span>
                        <span>- {vocab.exampleId}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleVocabComplete(vocab.id)}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isCompleted
                          ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                          : 'bg-slate-900 hover:bg-amber-400 hover:text-slate-950 text-amber-300 border border-slate-700'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Dikuasai ✓ (+10 XP)</span>
                        </>
                      ) : (
                        <span>Tandai Hapal (+10 XP)</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveStepIndex(1)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke 3 Grammar</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* MODULE 2: 3 GRAMMAR */}
        {activeStepIndex === 1 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-mono font-bold text-xs">
                  SECTION 2/6
                </span>
                <h3 className="text-lg font-black text-amber-200">
                  📖 3 Grammar Hari Ini (Nahwu &amp; Shorof)
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {completedGrammarIds.length} dari 3 Selesai
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Jawab 3 pertanyaan kaidah tata bahasa otomatis hari ini untuk memperkuat pemahaman struktur kalimat Arab.
            </p>

            <div className="space-y-4">
              {DAILY_GRAMMAR.map((gItem, idx) => {
                const userChoice = selectedGrammarAnswers[gItem.id];
                const isAnswered = userChoice !== undefined;
                const isCorrect = userChoice === gItem.correctIndex;

                return (
                  <div
                    key={gItem.id}
                    className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
                      <span>Soal #{idx + 1}</span>
                    </div>

                    <p className="text-sm font-semibold text-slate-100">{gItem.question}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {gItem.options.map((opt, optIdx) => {
                        let btnStyle = 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-400/50';

                        if (isAnswered) {
                          if (optIdx === gItem.correctIndex) {
                            btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 font-bold';
                          } else if (userChoice === optIdx) {
                            btnStyle = 'bg-rose-950 border-rose-500 text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={isAnswered}
                            onClick={() => handleSelectGrammarAnswer(gItem.id, optIdx, gItem.correctIndex)}
                            className={`p-3 rounded-xl border text-left text-xs font-medium transition-all ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 space-y-1">
                        <div className="font-bold text-amber-300 flex items-center gap-1.5">
                          <Brain className="w-4 h-4 text-amber-400" />
                          <span>Penjelasan AI:</span>
                        </div>
                        <p>{gItem.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => setActiveStepIndex(0)}
                className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold text-slate-300 hover:text-amber-200"
              >
                ← Kembali
              </button>
              <button
                onClick={() => setActiveStepIndex(2)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke 1 Reading</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* MODULE 3: 1 READING */}
        {activeStepIndex === 2 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-mono font-bold text-xs">
                  SECTION 3/6
                </span>
                <h3 className="text-lg font-black text-amber-200">
                  📚 1 Reading Hari Ini (Qira'ah Practice)
                </h3>
              </div>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${isReadingCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500/20 text-amber-300'}`}>
                {isReadingCompleted ? 'Selesai ✓' : 'Belum Selesai'}
              </span>
            </div>

            {/* PASSAGE CARD */}
            <div className="p-5 bg-slate-950 border border-amber-500/30 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h4 className="text-sm font-black text-amber-300">{DAILY_READING.titleId}</h4>
                <button
                  onClick={() => handlePlayTTS(DAILY_READING.passageAr)}
                  className="px-3 py-1 bg-emerald-950 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-900"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar Audio Paragraf</span>
                </button>
              </div>

              <div className="text-xl sm:text-2xl font-serif text-amber-100 font-bold leading-relaxed dir-rtl pt-1" dir="rtl">
                {DAILY_READING.passageAr}
              </div>

              <div className="text-xs text-emerald-300 font-mono italic">
                "{DAILY_READING.passageLatin}"
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-300">
                <span className="font-bold text-amber-300">Terjemahan:</span> {DAILY_READING.passageTranslation}
              </div>
            </div>

            {/* QUESTION CARD */}
            <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
              <p className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Pertanyaan Pemahaman Bacaan:
              </p>
              <p className="text-sm font-semibold text-slate-100">{DAILY_READING.question}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DAILY_READING.options.map((opt, optIdx) => {
                  let btnStyle = 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-400/50';

                  if (selectedReadingAnswer !== null) {
                    if (optIdx === DAILY_READING.correctIndex) {
                      btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 font-bold';
                    } else if (selectedReadingAnswer === optIdx) {
                      btnStyle = 'bg-rose-950 border-rose-500 text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={selectedReadingAnswer !== null}
                      onClick={() => handleSelectReadingAnswer(optIdx)}
                      className={`p-3 rounded-xl border text-left text-xs font-medium transition-all ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedReadingAnswer !== null && (
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 space-y-1">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Brain className="w-4 h-4 text-amber-400" />
                    <span>Penjelasan AI:</span>
                  </div>
                  <p>{DAILY_READING.explanation}</p>
                </div>
              )}
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => setActiveStepIndex(1)}
                className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold text-slate-300 hover:text-amber-200"
              >
                ← Kembali
              </button>
              <button
                onClick={() => setActiveStepIndex(3)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke 1 Listening</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* MODULE 4: 1 LISTENING */}
        {activeStepIndex === 3 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-mono font-bold text-xs">
                  SECTION 4/6
                </span>
                <h3 className="text-lg font-black text-amber-200">
                  🎧 1 Listening Hari Ini (Istmā' Practice)
                </h3>
              </div>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${isListeningCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500/20 text-amber-300'}`}>
                {isListeningCompleted ? 'Selesai ✓' : 'Belum Selesai'}
              </span>
            </div>

            {/* AUDIO PLAYER CARD */}
            <div className="p-6 bg-slate-950 border-2 border-emerald-500/40 rounded-2xl space-y-4 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mx-auto">
                <Headphones className="w-8 h-8 animate-pulse" />
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-black text-amber-200">Dengarkan Rekaman Bahasa Arab</h4>
                <p className="text-xs text-slate-400">Tekan tombol putar di bawah untuk mendengar suara native tutor</p>
              </div>

              <button
                onClick={() => handlePlayTTS(DAILY_LISTENING.audioText)}
                className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center justify-center gap-2 mx-auto"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Putar Audio Listening</span>
              </button>
            </div>

            {/* QUESTION CARD */}
            <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
              <p className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Pertanyaan Pendengaran:
              </p>
              <p className="text-sm font-semibold text-slate-100">{DAILY_LISTENING.question}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DAILY_LISTENING.options.map((opt, optIdx) => {
                  let btnStyle = 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-400/50';

                  if (selectedListeningAnswer !== null) {
                    if (optIdx === DAILY_LISTENING.correctIndex) {
                      btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 font-bold';
                    } else if (selectedListeningAnswer === optIdx) {
                      btnStyle = 'bg-rose-950 border-rose-500 text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={selectedListeningAnswer !== null}
                      onClick={() => handleSelectListeningAnswer(optIdx)}
                      className={`p-3 rounded-xl border text-left text-xs font-medium transition-all ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedListeningAnswer !== null && (
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2 text-xs">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Brain className="w-4 h-4 text-amber-400" />
                    <span>Transkrip Teks &amp; Penjelasan AI:</span>
                  </div>
                  <div className="text-lg font-serif text-amber-200 dir-rtl font-bold" dir="rtl">
                    {DAILY_LISTENING.audioText}
                  </div>
                  <p className="text-slate-300">{DAILY_LISTENING.explanation}</p>
                </div>
              )}
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => setActiveStepIndex(2)}
                className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold text-slate-300 hover:text-amber-200"
              >
                ← Kembali
              </button>
              <button
                onClick={() => setActiveStepIndex(4)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke 1 Speaking</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* MODULE 5: 1 SPEAKING */}
        {activeStepIndex === 4 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-mono font-bold text-xs">
                  SECTION 5/6
                </span>
                <h3 className="text-lg font-black text-amber-200">
                  🎙️ 1 Speaking Hari Ini (Kalam &amp; Makhraj)
                </h3>
              </div>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${isSpeakingCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500/20 text-amber-300'}`}>
                {isSpeakingCompleted ? 'Selesai ✓' : 'Belum Selesai'}
              </span>
            </div>

            <div className="p-6 bg-slate-950 border border-amber-500/30 rounded-2xl space-y-4 text-center">
              <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-[11px] font-mono font-bold">
                Kalimat Target Pelafalan
              </span>

              <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 dir-rtl pt-2" dir="rtl">
                {DAILY_SPEAKING.arText}
              </div>

              <div className="text-xs text-emerald-300 font-mono italic">
                "{DAILY_SPEAKING.latinText}"
              </div>

              <div className="text-xs font-semibold text-slate-300">
                {DAILY_SPEAKING.idTranslation}
              </div>

              <div className="pt-4 flex flex-col items-center justify-center gap-3">
                <button
                  onClick={handleSimulateSpeakingRecord}
                  className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${
                    speakingRecorded
                      ? 'bg-emerald-500 text-slate-950 animate-bounce'
                      : 'bg-gradient-to-br from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 hover:scale-110'
                  }`}
                >
                  <Mic className="w-8 h-8 stroke-[2.5]" />
                </button>

                <p className="text-xs text-amber-300 font-mono font-bold">
                  {speakingRecorded ? '✓ Suara Terdeteksi! Kemiripan Makhraj: 96% (Fasikh ★)' : 'Klik mikrofon untuk merekam pelafalan kamu'}
                </p>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => setActiveStepIndex(3)}
                className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold text-slate-300 hover:text-amber-200"
              >
                ← Kembali
              </button>
              <button
                onClick={() => setActiveStepIndex(5)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke 1 Conversation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* MODULE 6: 1 CONVERSATION */}
        {activeStepIndex === 5 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-mono font-bold text-xs">
                  SECTION 6/6
                </span>
                <h3 className="text-lg font-black text-amber-200">
                  💬 1 Conversation Hari Ini (Dialog Skenario)
                </h3>
              </div>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${isConversationCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500/20 text-amber-300'}`}>
                {isConversationCompleted ? 'Selesai ✓' : 'Belum Selesai'}
              </span>
            </div>

            {/* AI TUTOR DIALOGUE BUBBLE */}
            <div className="p-5 bg-gradient-to-r from-[#0C291E] to-slate-950 border border-amber-500/30 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl font-bold text-xs">🤖 AI Tutor</span>
                <button
                  onClick={() => handlePlayTTS(DAILY_CONVERSATION.aiPromptAr)}
                  className="px-2.5 py-1 bg-emerald-950 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar Suara AI</span>
                </button>
              </div>

              <div className="text-xl sm:text-2xl font-serif font-bold text-amber-100 dir-rtl pt-1" dir="rtl">
                {DAILY_CONVERSATION.aiPromptAr}
              </div>

              <div className="text-xs text-emerald-300 font-mono italic">
                "{DAILY_CONVERSATION.aiPromptLatin}"
              </div>

              <div className="text-xs text-slate-300">
                {DAILY_CONVERSATION.aiPromptId}
              </div>
            </div>

            {/* USER REPLY SELECTION OPTIONS */}
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Pilih Balasan Kalimat Kamu:
              </p>

              <div className="space-y-2">
                {DAILY_CONVERSATION.userReplies.map((reply, rIdx) => {
                  const isSelected = selectedConversationReply === rIdx;
                  return (
                    <button
                      key={rIdx}
                      disabled={selectedConversationReply !== null}
                      onClick={() => handleSelectConversationReply(rIdx)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-emerald-950 border-emerald-400 text-emerald-100 font-bold'
                          : 'bg-slate-950 border-slate-800 hover:border-amber-400/50 text-slate-200'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-lg font-serif font-bold text-amber-200 dir-rtl" dir="rtl">
                          {reply.ar}
                        </div>
                        <div className="text-xs text-emerald-300 font-mono italic">"{reply.latin}"</div>
                        <div className="text-xs text-slate-300">{reply.id}</div>
                      </div>

                      {isSelected && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {isConversationCompleted && (
              <div className="p-5 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-amber-500/20 border-2 border-emerald-400/50 rounded-2xl space-y-2 text-center animate-fade-in">
                <Award className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
                <h4 className="text-lg font-black text-amber-200">
                  🎉 SELAMAT! PACKAGE PRACTICE HARI INI SELESAI!
                </h4>
                <p className="text-xs text-slate-200 max-w-md mx-auto">
                  Kamu telah menyelesaikan seluruh paket target latihan harian (5 Vocab, 3 Grammar, 1 Reading, 1 Listening, 1 Speaking, 1 Conversation).
                </p>
                <div className="pt-2 text-xs font-mono font-black text-amber-300">
                  🔥 Daily Streak +1 • Total XP Hari Ini: +{sessionXp} XP
                </div>
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                onClick={() => setActiveStepIndex(4)}
                className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold text-slate-300 hover:text-amber-200"
              >
                ← Kembali
              </button>
              {onOpenSkillModule && (
                <button
                  onClick={() => onOpenSkillModule('aitalk')}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2"
                >
                  <span>Lanjut ke Live AI Conversation →</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
