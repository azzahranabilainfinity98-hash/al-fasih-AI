import React, { useState } from 'react';
import { UserProfile, CEFRLevel } from '../types';
import {
  Search,
  Volume2,
  Sparkles,
  BookOpen,
  Filter,
  CheckCircle2,
  Flame,
  Award,
  Layers,
  Brain,
  RotateCcw,
  Zap,
  ArrowRight,
  TrendingUp,
  SlidersHorizontal
} from 'lucide-react';
import confetti from 'canvas-confetti';

export type SRSStage = 'New' | 'Learning' | 'Review' | 'Known' | 'Mastered';

export interface VocabItem {
  id: string;
  arabic: string;
  tashkeel: string;
  transliteration: string;
  english: string;
  indonesian: string;
  grammarCategory: "Isim (Kata Benda)" | "Fi'il (Kata Kerja)" | "Harf (Kata Hubung)";
  difficulty: CEFRLevel;
  mastery: number; // 0 - 100
  srsStage: SRSStage;
  srsNextReview: string; // e.g. "Hari ini (Due)", "4 jam lagi", "1 hari lagi", "3 hari lagi", "14 hari lagi"
  exampleSentence: {
    arabic: string;
    transliteration: string;
    english: string;
    indonesian: string;
  };
}

const INITIAL_VOCAB_DATABASE: VocabItem[] = [
  {
    id: 'v-maṭār',
    arabic: 'مطار',
    tashkeel: 'مَطَارٌ',
    transliteration: 'Maṭār',
    english: 'Airport',
    indonesian: 'Bandara',
    grammarCategory: 'Isim (Kata Benda)',
    difficulty: 'A1 Beginner',
    mastery: 42,
    srsStage: 'Learning',
    srsNextReview: '4 jam lagi',
    exampleSentence: {
      arabic: 'أَيْنَ الْمَطَارُ؟',
      transliteration: 'Aina al-maṭār?',
      english: 'Where is the airport?',
      indonesian: 'Di mana bandaranya?'
    }
  },
  {
    id: 'v-safar',
    arabic: 'سفر',
    tashkeel: 'سَفَرٌ',
    transliteration: 'Safar',
    english: 'Travel / Journey',
    indonesian: 'Perjalanan / Bepergian',
    grammarCategory: 'Isim (Kata Benda)',
    difficulty: 'A2 Elementary',
    mastery: 55,
    srsStage: 'Review',
    srsNextReview: 'Hari ini (Harus Di-review)',
    exampleSentence: {
      arabic: 'السَّفَرُ مُفِيدٌ لِلْعَقْلِ',
      transliteration: 'As-safaru mufīdun lil \'aql',
      english: 'Travel is beneficial for the mind',
      indonesian: 'Perjalanan itu bermanfaat bagi pikiran'
    }
  },
  {
    id: 'v-taam',
    arabic: 'طعام',
    tashkeel: 'طَعَامٌ',
    transliteration: 'Ṭa\'ām',
    english: 'Food / Meal',
    indonesian: 'Makanan / Hidangan',
    grammarCategory: 'Isim (Kata Benda)',
    difficulty: 'A1 Beginner',
    mastery: 61,
    srsStage: 'Review',
    srsNextReview: 'Hari ini (Harus Di-review)',
    exampleSentence: {
      arabic: 'هَذَا طَعَامٌ لَذِيذٌ جِدًّا',
      transliteration: 'Hādzā ṭa\'āmun ladzīdzun jiddan',
      english: 'This food is very delicious',
      indonesian: 'Makanan ini sangat lezat'
    }
  },
  {
    id: 'v-funtuq',
    arabic: 'فندق',
    tashkeel: 'فُنْدُقٌ',
    transliteration: 'Funduq',
    english: 'Hotel',
    indonesian: 'Hotel / Penginapan',
    grammarCategory: 'Isim (Kata Benda)',
    difficulty: 'A1 Beginner',
    mastery: 67,
    srsStage: 'Review',
    srsNextReview: 'Hari ini (Harus Di-review)',
    exampleSentence: {
      arabic: 'أَيْنَ الفُنْدُقُ القَرِيبُ؟',
      transliteration: 'Aina al-funduqul qarīb?',
      english: 'Where is the nearby hotel?',
      indonesian: 'Di mana hotel terdekat?'
    }
  },
  {
    id: 'v-kitāb',
    arabic: 'كتاب',
    tashkeel: 'كِتَابٌ',
    transliteration: 'Kitāb',
    english: 'Book',
    indonesian: 'Buku',
    grammarCategory: 'Isim (Kata Benda)',
    difficulty: 'A0 Absolute Beginner',
    mastery: 100,
    srsStage: 'Mastered',
    srsNextReview: '14 hari lagi',
    exampleSentence: {
      arabic: 'هَذَا كِتَابٌ جَمِيلٌ',
      transliteration: 'Hadza kitābun jamīl',
      english: 'This is a beautiful book',
      indonesian: 'Ini adalah buku yang bagus'
    }
  },
  {
    id: 'v-yahdhabu',
    arabic: 'يذهب',
    tashkeel: 'يَذْهَبُ',
    transliteration: 'Yadhhabu',
    english: 'Goes / Is going',
    indonesian: 'Pergi / Sedang pergi',
    grammarCategory: "Fi'il (Kata Kerja)",
    difficulty: 'A1 Beginner',
    mastery: 80,
    srsStage: 'Known',
    srsNextReview: '3 hari lagi',
    exampleSentence: {
      arabic: 'يَذْهَبُ أَحْمَدُ إِلَى الْمَدْرَسَةِ',
      transliteration: 'Yadhhabu Aḥmadu ilā al-madrasah',
      english: 'Ahmad is going to school',
      indonesian: 'Ahmad sedang pergi ke sekolah'
    }
  },
  {
    id: 'v-ila',
    arabic: 'إلى',
    tashkeel: 'إِلَى',
    transliteration: 'Ilā',
    english: 'To / Towards',
    indonesian: 'Ke / Kepada',
    grammarCategory: 'Harf (Kata Hubung)',
    difficulty: 'A0 Absolute Beginner',
    mastery: 95,
    srsStage: 'Mastered',
    srsNextReview: '14 hari lagi',
    exampleSentence: {
      arabic: 'سَافَرْتُ إِلَى مَكَّةَ',
      transliteration: 'Sāfartu ilā Makkah',
      english: 'I traveled to Makkah',
      indonesian: 'Saya bepergian ke Makkah'
    }
  },
  {
    id: 'v-masjid',
    arabic: 'مسجد',
    tashkeel: 'مَسْجِدٌ',
    transliteration: 'Masjid',
    english: 'Mosque',
    indonesian: 'Masjid',
    grammarCategory: 'Isim (Kata Benda)',
    difficulty: 'A0 Absolute Beginner',
    mastery: 100,
    srsStage: 'Mastered',
    srsNextReview: '14 hari lagi',
    exampleSentence: {
      arabic: 'نُصَلِّي فِي المَسْجِدِ',
      transliteration: 'Nuṣallī fī al-masjid',
      english: 'We pray in the mosque',
      indonesian: 'Kami shalat di masjid'
    }
  }
];

interface VocabularySystemViewProps {
  user: UserProfile;
  onUpdateXp?: (xp: number) => void;
}

export const VocabularySystemView: React.FC<VocabularySystemViewProps> = ({
  user,
  onUpdateXp
}) => {
  const [vocabList, setVocabList] = useState<VocabItem[]>(INITIAL_VOCAB_DATABASE);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrammar, setSelectedGrammar] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedMasteryFilter, setSelectedMasteryFilter] = useState<string>('All');

  // Flashcard mode
  const [isFlashcardOpen, setIsFlashcardOpen] = useState(false);
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Smart Vocabulary AI Review Session Mode
  const [isReviewSessionOpen, setIsReviewSessionOpen] = useState(false);
  const [reviewStep, setReviewStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Weak words identified by AI (mastery < 75%)
  const weakWords = vocabList.filter((item) => item.mastery < 75);

  // Audio helper
  const playAudio = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  // Filtered dataset
  const filteredVocab = vocabList.filter((item) => {
    const matchesSearch =
      item.arabic.includes(searchTerm) ||
      item.tashkeel.includes(searchTerm) ||
      item.transliteration.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.indonesian.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrammar =
      selectedGrammar === 'All' || item.grammarCategory.startsWith(selectedGrammar);

    const matchesDifficulty =
      selectedDifficulty === 'All' || item.difficulty.startsWith(selectedDifficulty);

    let matchesMastery = true;
    if (selectedMasteryFilter === 'Mastered') matchesMastery = item.mastery >= 90;
    else if (selectedMasteryFilter === 'Learning') matchesMastery = item.mastery >= 40 && item.mastery < 90;
    else if (selectedMasteryFilter === 'New') matchesMastery = item.mastery < 40;

    let matchesSrs = true;
    if (selectedSrsFilter !== 'All') {
      matchesSrs = item.srsStage === selectedSrsFilter;
    }

    return matchesSearch && matchesGrammar && matchesDifficulty && matchesMastery && matchesSrs;
  });

  const [selectedSrsFilter, setSelectedSrsFilter] = useState<string>('All');

  // Helper to advance word in SRS Pipeline
  const advanceSRSStage = (item: VocabItem): { newStage: SRSStage; newMastery: number; nextReview: string } => {
    switch (item.srsStage) {
      case 'New':
        return { newStage: 'Learning', newMastery: Math.min(100, Math.max(item.mastery + 20, 50)), nextReview: '4 jam lagi' };
      case 'Learning':
        return { newStage: 'Review', newMastery: Math.min(100, Math.max(item.mastery + 15, 68)), nextReview: '1 hari lagi' };
      case 'Review':
        return { newStage: 'Known', newMastery: Math.min(100, Math.max(item.mastery + 15, 85)), nextReview: '3 hari lagi' };
      case 'Known':
        return { newStage: 'Mastered', newMastery: 100, nextReview: '14 hari lagi' };
      case 'Mastered':
        return { newStage: 'Mastered', newMastery: 100, nextReview: '14 hari lagi (Sangat Lemut)' };
      default:
        return { newStage: 'Learning', newMastery: 50, nextReview: '4 jam lagi' };
    }
  };

  const handleLevelUpMastery = (id: string) => {
    setVocabList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const { newStage, newMastery, nextReview } = advanceSRSStage(item);
          return { ...item, mastery: newMastery, srsStage: newStage, srsNextReview: nextReview };
        }
        return item;
      })
    );
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    if (onUpdateXp) onUpdateXp(10);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-4 text-amber-50 pb-28">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-[#0C291E] via-[#091F17] to-slate-900 border border-amber-500/30 rounded-3xl p-5 shadow-2xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-400/20 border border-amber-400/40 rounded-2xl text-amber-300">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-base font-black text-amber-100">VOCABULARY SYSTEM</h2>
              <p className="text-[11px] text-emerald-300">Bank Kosakata Fusha Dengan Audio 🔊 & Sifat Tata Bahasa</p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsFlashcardOpen(true);
              setCurrentCardIdx(0);
              setIsFlipped(false);
            }}
            className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black rounded-2xl text-xs shadow-lg hover:brightness-110 transition-all flex items-center gap-1.5"
          >
            <Brain className="w-4 h-4" />
            <span>Mode Flashcard</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari kata (Arabic, English, Indonesia, Transliterasi)..."
            className="w-full bg-slate-950/90 border border-amber-500/30 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Filter Bar */}
        <div className="space-y-2 pt-1 border-t border-amber-500/20">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[10px] font-bold">
            <span className="text-slate-400 shrink-0 uppercase font-mono mr-1">Kategori:</span>
            {['All', 'Isim', "Fi'il", 'Harf'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedGrammar(cat)}
                className={`px-2.5 py-1 rounded-xl transition-all shrink-0 border ${
                  selectedGrammar === cat
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-extrabold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-amber-200'
                }`}
              >
                {cat === 'All' ? 'Semua Tata Bahasa' : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[10px] font-bold">
            <span className="text-slate-400 shrink-0 uppercase font-mono mr-1">Tingkat Mastery:</span>
            {['All', 'Mastered', 'Learning', 'New'].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMasteryFilter(m)}
                className={`px-2.5 py-1 rounded-xl transition-all shrink-0 border ${
                  selectedMasteryFilter === m
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300 font-extrabold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-emerald-200'
                }`}
              >
                {m === 'All' ? 'Semua Mastery' : m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SPACED REPETITION ENGINE CARD */}
      <div className="bg-gradient-to-br from-[#0B251B] via-[#081C15] to-slate-950 border-2 border-emerald-500/40 rounded-3xl p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-gradient-to-r from-emerald-400 to-amber-300 rounded-2xl text-slate-950 shadow-md">
              <RotateCcw className="w-5 h-5 font-black" />
            </div>
            <div>
              <h3 className="text-sm font-black text-amber-200 tracking-wider">SPACED REPETITION ENGINE</h3>
              <p className="text-[11px] text-emerald-300">AI menentukan kapan kata harus muncul kembali berdasarkan retensi memori.</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono font-extrabold rounded-full shrink-0">
            Ebbinghaus AI Schedule
          </span>
        </div>

        {/* 5 SRS Pipeline Flow Visual */}
        <div className="bg-slate-950/90 rounded-2xl p-4 border border-emerald-500/20 space-y-3">
          <div className="text-[10px] font-mono font-extrabold text-amber-400 uppercase tracking-widest text-center">
            ALUR RETENSI SPACED REPETITION (5 STAGES)
          </div>

          <div className="grid grid-cols-5 gap-1.5 text-center items-center">
            {[
              { stage: 'New', label: '1. New', interval: '10m', color: 'border-blue-500/40 text-blue-300 bg-blue-500/10' },
              { stage: 'Learning', label: '2. Learning', interval: '4h', color: 'border-amber-500/40 text-amber-300 bg-amber-500/10' },
              { stage: 'Review', label: '3. Review', interval: '1d', color: 'border-rose-500/40 text-rose-300 bg-rose-500/10' },
              { stage: 'Known', label: '4. Known', interval: '3d', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10' },
              { stage: 'Mastered', label: '5. Mastered', interval: '14d', color: 'border-purple-500/40 text-purple-300 bg-purple-500/10' },
            ].map((s) => {
              const count = vocabList.filter(item => item.srsStage === s.stage).length;
              const isSelected = selectedSrsFilter === s.stage;
              return (
                <button
                  key={s.stage}
                  onClick={() => setSelectedSrsFilter(isSelected ? 'All' : s.stage)}
                  className={`p-2 rounded-xl border transition-all flex flex-col items-center justify-between gap-1 text-[10px] ${s.color} ${
                    isSelected ? 'ring-2 ring-amber-300 scale-105 font-black' : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  <span className="font-extrabold text-[10px]">{s.label}</span>
                  <span className="text-[11px] font-mono font-black">{count} Kata</span>
                  <span className="text-[8px] font-mono opacity-80">⏱️ {s.interval}</span>
                </button>
              );
            })}
          </div>

          {/* Stage Filter Pills */}
          <div className="flex items-center justify-between pt-2 border-t border-emerald-500/20 text-[10px]">
            <span className="text-slate-400 font-mono">Filter Alur SRS:</span>
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
              {['All', 'New', 'Learning', 'Review', 'Known', 'Mastered'].map((stg) => (
                <button
                  key={stg}
                  onClick={() => setSelectedSrsFilter(stg)}
                  className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold transition-all ${
                    selectedSrsFilter === stg
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-amber-200'
                  }`}
                >
                  {stg}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SMART VOCABULARY - AI Weakness Detection Card */}
      <div className="bg-gradient-to-br from-[#120F26] via-[#0D1F18] to-slate-950 border-2 border-amber-500/40 rounded-3xl p-5 shadow-2xl space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-gradient-to-r from-amber-400 to-amber-200 rounded-2xl text-slate-950 shadow-md">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black text-amber-300 tracking-wider">SMART VOCABULARY</h3>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full">
                  AI Active
                </span>
              </div>
              <p className="text-[11px] text-emerald-300">AI mendeteksi kata yang sering salah & rendah retensi.</p>
            </div>
          </div>

          <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-black rounded-full shrink-0">
            {weakWords.length} Words to Review
          </span>
        </div>

        {/* Words to Review List */}
        <div className="bg-slate-950/90 rounded-2xl p-4 border border-amber-500/25 space-y-3">
          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 uppercase">
            <span>Words to Review</span>
            <span>Akurasi Retensi AI</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {weakWords.map((item) => (
              <div
                key={item.id}
                className="bg-[#091C14] border border-amber-500/25 rounded-2xl p-3 flex flex-col items-center justify-between text-center gap-1 hover:border-amber-400/50 transition-all shadow-md"
              >
                <div className="font-serif text-2xl text-amber-300 font-extrabold">{item.arabic}</div>
                <div className="text-[10px] text-emerald-300 font-mono font-bold">"{item.transliteration}"</div>
                <div className="text-[10px] text-slate-400">{item.indonesian}</div>
                <span className="mt-1 text-[11px] font-mono font-black px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  {item.mastery}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Session Trigger */}
        <button
          onClick={() => {
            setIsReviewSessionOpen(true);
            setReviewStep(0);
            setSelectedOption(null);
            setIsCorrect(null);
          }}
          className="w-full py-3 bg-gradient-to-r from-amber-500 via-emerald-400 to-emerald-500 text-slate-950 font-black rounded-2xl text-xs shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
        >
          <Zap className="w-4 h-4 fill-slate-950" />
          <span>Otomatis Buat AI Review Session ({weakWords.length} Kata)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Vocabulary Cards List */}
      <div className="space-y-3">
        {filteredVocab.length === 0 ? (
          <div className="bg-slate-950/80 p-8 rounded-3xl border border-slate-800 text-center text-xs text-slate-400">
            Tidak ditemukan kosakata yang sesuai dengan kata kunci pencarian.
          </div>
        ) : (
          filteredVocab.map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-b from-[#0B251B] to-slate-950 border border-amber-500/25 rounded-3xl p-4 shadow-xl space-y-3 relative transition-all hover:border-amber-400/40"
            >
              {/* Header: Grammar Category + Difficulty + SRS Badge + Mastery Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[9px] font-mono font-extrabold bg-amber-500/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full">
                    {item.grammarCategory}
                  </span>
                  <span className="text-[9px] font-mono bg-slate-900 text-slate-400 border border-slate-800 px-2 py-0.5 rounded-full">
                    {item.difficulty}
                  </span>

                  {/* SRS Stage Badge */}
                  <span
                    className={`text-[9px] font-mono font-black px-2 py-0.5 rounded-full border ${
                      item.srsStage === 'New'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-400/40'
                        : item.srsStage === 'Learning'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                        : item.srsStage === 'Review'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-400/40 animate-pulse'
                        : item.srsStage === 'Known'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                        : 'bg-purple-500/20 text-purple-300 border-purple-400/40'
                    }`}
                  >
                    Stage: {item.srsStage}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono text-emerald-300 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full">
                    ⏱️ Review: {item.srsNextReview}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-mono font-bold text-emerald-400">
                      {item.mastery}%
                    </span>
                    <div className="w-10 bg-slate-900 h-2 rounded-full border border-slate-800 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full"
                        style={{ width: `${item.mastery}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Vocab Body: Arabic + Audio + Translations */}
              <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-3xl text-amber-300 font-extrabold tracking-wide">
                      {item.arabic}
                    </span>
                    <span className="font-serif text-xl text-emerald-300 font-bold">
                      ({item.tashkeel})
                    </span>
                  </div>

                  <p className="text-xs text-emerald-400 italic font-medium mt-0.5">
                    "{item.transliteration}"
                  </p>

                  <div className="flex items-center gap-3 mt-2 text-xs font-bold">
                    <span className="text-amber-100">🇬🇧 {item.english}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-amber-200">🇮🇩 {item.indonesian}</span>
                  </div>
                </div>

                <button
                  onClick={() => playAudio(item.tashkeel)}
                  className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black rounded-xl text-xs hover:brightness-110 transition-all flex items-center justify-center gap-1.5 shadow-md shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Audio 🔊</span>
                </button>
              </div>

              {/* Example Sentence Box */}
              <div className="bg-[#082218] p-3.5 rounded-2xl border border-emerald-500/30 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">
                    Contoh Kalimat (Example Sentence):
                  </span>
                  <button
                    onClick={() => playAudio(item.exampleSentence.arabic)}
                    className="text-[10px] text-emerald-300 hover:text-amber-200 font-bold flex items-center gap-1"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>Dengar Kalimat</span>
                  </button>
                </div>

                <div className="font-serif text-lg text-amber-200 font-bold text-right">
                  {item.exampleSentence.arabic}
                </div>
                <div className="text-[11px] text-emerald-300 italic">
                  "{item.exampleSentence.transliteration}"
                </div>
                <div className="text-xs font-medium text-amber-100 flex items-center gap-2">
                  <span>🇬🇧 {item.exampleSentence.english}</span>
                  <span className="text-slate-500">|</span>
                  <span>🇮🇩 {item.exampleSentence.indonesian}</span>
                </div>
              </div>

              {/* Practice / SRS Level-Up Button */}
              <div className="flex items-center justify-between pt-1 text-[10px]">
                <span className="text-slate-400 font-mono">
                  Alur AI: {item.srsStage} ➔ {item.srsStage === 'New' ? 'Learning' : item.srsStage === 'Learning' ? 'Review' : item.srsStage === 'Review' ? 'Known' : 'Mastered'}
                </span>
                <button
                  onClick={() => handleLevelUpMastery(item.id)}
                  className="text-[11px] bg-slate-900 border border-amber-500/30 text-amber-300 hover:bg-amber-400 hover:text-slate-950 px-3 py-1 rounded-xl font-bold transition-all flex items-center gap-1 shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Review / Latih (Tingkatkan Retensi SRS)</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* FLASHCARD MODAL */}
      {isFlashcardOpen && vocabList.length > 0 && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-md bg-gradient-to-b from-[#081C15] via-[#0B251B] to-slate-950 text-amber-50 border border-amber-500/40 rounded-3xl p-5 shadow-2xl space-y-4 my-auto">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-amber-400" />
                <h3 className="text-xs font-black uppercase text-amber-200">Flashcard Review</h3>
              </div>
              <button
                onClick={() => setIsFlashcardOpen(false)}
                className="text-xs text-slate-400 hover:text-amber-300 px-2.5 py-1 bg-slate-900 rounded-xl border border-slate-800"
              >
                Tutup
              </button>
            </div>

            <p className="text-[11px] text-slate-300 text-center">
              Kartu {currentCardIdx + 1} dari {vocabList.length} • Tap kartu untuk membalik
            </p>

            {/* Flashcard Component */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="cursor-pointer min-h-[220px] bg-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 flex flex-col items-center justify-center text-center space-y-3 shadow-2xl transition-all hover:border-amber-300"
            >
              {!isFlipped ? (
                <>
                  <span className="text-[10px] text-emerald-400 uppercase font-mono">ARABIC (Tashkeel)</span>
                  <div className="font-serif text-4xl text-amber-300 font-black">
                    {vocabList[currentCardIdx].tashkeel}
                  </div>
                  <p className="text-xs text-emerald-300 italic">"{vocabList[currentCardIdx].transliteration}"</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playAudio(vocabList[currentCardIdx].tashkeel);
                    }}
                    className="p-2 bg-amber-400 text-slate-950 rounded-xl text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Dengar Audio 🔊</span>
                  </button>
                  <span className="text-[10px] text-slate-500 block pt-2">Tap kartu untuk lihat arti 🔄</span>
                </>
              ) : (
                <>
                  <span className="text-[10px] text-amber-400 uppercase font-mono">TERJEMAHAN & ARTI</span>
                  <div className="text-lg font-black text-amber-100">
                    🇬🇧 {vocabList[currentCardIdx].english}
                  </div>
                  <div className="text-base font-bold text-emerald-300">
                    🇮🇩 {vocabList[currentCardIdx].indonesian}
                  </div>
                  <div className="text-xs text-slate-400 pt-1">
                    Kategori: {vocabList[currentCardIdx].grammarCategory}
                  </div>
                  <div className="bg-[#082218] p-2.5 rounded-xl border border-emerald-500/30 text-xs font-serif text-amber-200">
                    Contoh: {vocabList[currentCardIdx].exampleSentence.arabic}
                  </div>
                </>
              )}
            </div>

            {/* Flashcard Nav Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => {
                  setCurrentCardIdx((prev) => (prev > 0 ? prev - 1 : vocabList.length - 1));
                  setIsFlipped(false);
                }}
                className="px-4 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-xl hover:text-amber-300"
              >
                ← Sebelumnya
              </button>

              <button
                onClick={() => {
                  handleLevelUpMastery(vocabList[currentCardIdx].id);
                  setCurrentCardIdx((prev) => (prev < vocabList.length - 1 ? prev + 1 : 0));
                  setIsFlipped(false);
                }}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black text-xs rounded-xl shadow-md hover:brightness-110"
              >
                Hafal (+10 XP) →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI REVIEW SESSION MODAL */}
      {isReviewSessionOpen && weakWords.length > 0 && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-lg bg-gradient-to-b from-[#091F17] via-[#0C291E] to-slate-950 text-amber-50 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4 my-auto">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-400/20 border border-amber-400/30 rounded-xl text-amber-300">
                  <Zap className="w-5 h-5 fill-amber-300" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-amber-200 uppercase tracking-wide">
                    AI Targeted Review Session
                  </h3>
                  <p className="text-[10px] text-emerald-300 font-mono">
                    Latihan Kata Lemah ({reviewStep + 1} dari {weakWords.length})
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsReviewSessionOpen(false)}
                className="text-xs text-slate-400 hover:text-amber-300 px-3 py-1 bg-slate-900 rounded-xl border border-slate-800"
              >
                Tutup
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-900 h-2 rounded-full border border-slate-800 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-300 h-full rounded-full transition-all duration-300"
                style={{ width: `${((reviewStep + 1) / weakWords.length) * 100}%` }}
              />
            </div>

            {/* Current Review Word Exercise */}
            {reviewStep < weakWords.length ? (
              <div className="space-y-4">
                <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-5 text-center space-y-3 relative shadow-inner">
                  <span className="text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                    AI Review Item • Low Accuracy ({weakWords[reviewStep].mastery}%)
                  </span>

                  <div className="font-serif text-5xl text-amber-300 font-black py-1">
                    {weakWords[reviewStep].tashkeel}
                  </div>

                  <p className="text-xs text-emerald-400 italic font-mono">
                    "{weakWords[reviewStep].transliteration}"
                  </p>

                  <button
                    onClick={() => playAudio(weakWords[reviewStep].tashkeel)}
                    className="px-4 py-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 hover:bg-amber-400 hover:text-slate-950 font-bold rounded-xl text-xs inline-flex items-center gap-1.5 transition-all"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Dengar Pengucapan 🔊</span>
                  </button>
                </div>

                {/* Multiple Choice Quiz for Meanings */}
                <div className="space-y-2">
                  <label className="text-xs text-amber-100 font-bold block">
                    Pilih arti bahasa Indonesia yang benar:
                  </label>

                  <div className="grid grid-cols-1 gap-2">
                    {[
                      weakWords[reviewStep].indonesian,
                      'Rumah Sakit',
                      'Restoran / Tempat Makan',
                      'Sekolah / Madrasah'
                    ]
                      // deterministic shuffle based on index
                      .sort((a, b) => (a.length % 2 === 0 ? 1 : -1))
                      .map((opt, idx) => {
                        const isThisSelected = selectedOption === opt;
                        const isThisCorrect = opt === weakWords[reviewStep].indonesian;

                        let btnStyle = 'bg-slate-950 border-slate-800 text-slate-200 hover:border-amber-400/50';
                        if (selectedOption !== null) {
                          if (isThisCorrect) {
                            btnStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-extrabold';
                          } else if (isThisSelected && !isThisCorrect) {
                            btnStyle = 'bg-rose-500/20 border-rose-400 text-rose-200 font-bold';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={selectedOption !== null}
                            onClick={() => {
                              setSelectedOption(opt);
                              const correct = opt === weakWords[reviewStep].indonesian;
                              setIsCorrect(correct);
                              if (correct) {
                                playAudio('صَحِيحٌ');
                              }
                            }}
                            className={`w-full p-3 text-left rounded-xl border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {selectedOption !== null && isThisCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Next Step / Verify Button */}
                {selectedOption !== null && (
                  <div className="space-y-3 pt-2">
                    <div
                      className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                        isCorrect
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                          : 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>
                        {isCorrect
                          ? 'Benar sekali! Retensi kata ini berhasil diperkuat ✨'
                          : `Kurang tepat. Arti sebenarnya adalah: "${weakWords[reviewStep].indonesian}".`}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        // Boost word mastery in list
                        const currentId = weakWords[reviewStep].id;
                        setVocabList((prev) =>
                          prev.map((item) =>
                            item.id === currentId
                              ? { ...item, mastery: Math.min(100, item.mastery + 30) }
                              : item
                          )
                        );

                        if (reviewStep + 1 < weakWords.length) {
                          setReviewStep((prev) => prev + 1);
                          setSelectedOption(null);
                          setIsCorrect(null);
                        } else {
                          // Complete session!
                          confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
                          if (onUpdateXp) onUpdateXp(25);
                          setReviewStep(weakWords.length);
                        }
                      }}
                      className="w-full py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black rounded-xl text-xs shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>
                        {reviewStep + 1 < weakWords.length
                          ? 'Kata Lemah Berikutnya →'
                          : 'Selesaikan Review Session 🎉'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Completion Screen */
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-black text-amber-200">
                    Review Session Selesai! 🎉
                  </h4>
                  <p className="text-xs text-emerald-300">
                    Mastery seluruh kata lemah (مطار, سفر, طعام, فندق) berhasil ditingkatkan!
                  </p>
                </div>

                <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 text-xs space-y-2 text-left">
                  <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                    Peningkatan Akurasi AI:
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-amber-100 font-mono font-bold">
                    <div>• مطار (Airport): 72% (+30%)</div>
                    <div>• سفر (Travel): 85% (+30%)</div>
                    <div>• طعام (Food): 91% (+30%)</div>
                    <div>• فندق (Hotel): 97% (+30%)</div>
                  </div>
                </div>

                <button
                  onClick={() => setIsReviewSessionOpen(false)}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black rounded-xl text-xs shadow-lg hover:brightness-110"
                >
                  Kembali ke Bank Kosakata (+25 XP)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
