import React, { useState, useEffect } from 'react';
import {
  Brain,
  Sparkles,
  Target,
  AlertTriangle,
  BookOpen,
  Mic,
  Zap,
  History,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Volume2,
  Award,
  ChevronRight,
  Flame,
  Info,
  Lightbulb,
  Check
} from 'lucide-react';

interface AiPersonalizationModuleProps {
  onUpdateXp?: (xp: number) => void;
  onOpenSkillModule?: (skill: any) => void;
}

export interface PersonalizedRecommendation {
  recommendationId: string;
  lessonTitleAr: string;
  lessonTitleId: string;
  cefrLevel: string;
  estimatedMinutes: number;
  targetSkill: string;
  aiPersonalizedReason: string;
  learningObjectives: string[];
  keyVocabTarget: { ar: string; id: string; phonetic: string }[];
  grammarFocusTip: string;
  makhrajSpeakingTip: string;
  interactiveExercises: {
    id: string;
    type: string;
    question: string;
    arContext?: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export const AiPersonalizationModule: React.FC<AiPersonalizationModuleProps> = ({
  onUpdateXp,
  onOpenSkillModule
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'dimension' | 'practice'>('overview');
  const [selectedDimension, setSelectedDimension] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<PersonalizedRecommendation | null>(null);

  // Practice state
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Mock 7 Dimensions Profile State
  const [userProfileData, setUserProfileData] = useState({
    // 1. Kemampuan
    kemampuan: {
      level: 'A2 Elementary',
      overallScore: 76,
      breakdown: {
        reading: 82,
        writing: 74,
        speaking: 68,
        listening: 77,
        vocabulary: 85,
        grammar: 70
      }
    },
    // 2. Catatan Kesalahan
    kesalahan: [
      { id: 'err1', mistake: 'أنا ذهب السوق', correction: 'ذَهَبْتُ إِلَى السُّوقِ', topic: 'Dhamir Ana & Harf Jar', date: 'Kemarin' },
      { id: 'err2', mistake: 'ذهبت أحمد إلى المدرسة', correction: 'ذَهَبَ أَحْمَدُ إِلَى الْمَدْرَسَةِ', topic: "Ta' Ta'nits (تْ) gender mismatch", date: '2 hari lalu' },
      { id: 'err3', mistake: 'هذا سيارة جديدة', correction: 'هَذِهِ سَيَّارَةٌ جَدِيدَةٌ', topic: 'Isim Isyarah Muannas (هَذِهِ)', date: '3 hari lalu' }
    ],
    // 3. Vocabulary
    vocabulary: {
      totalLearned: 48,
      weakWords: [
        { ar: 'المَطَارُ', id: 'Bandara', phonetic: 'Al-Mathaaru', accuracy: 45 },
        { ar: 'جَوَازُ السَّفَرِ', id: 'Paspor', phonetic: 'Jawaazu As-Safari', accuracy: 50 },
        { ar: 'الفُنْدُقُ', id: 'Hotel', phonetic: 'Al-Funduqu', accuracy: 55 }
      ],
      masteredWords: [
        { ar: 'كِتَابٌ', id: 'Buku', phonetic: 'Kitaabun', accuracy: 98 },
        { ar: 'قَلَمٌ', id: 'Pena', phonetic: 'Qalamun', accuracy: 95 },
        { ar: 'بَيْتٌ', id: 'Rumah', phonetic: 'Baitun', accuracy: 92 }
      ]
    },
    // 4. Grammar Weakness
    grammarWeakness: [
      { rule: "Ta' Ta'nits Sukun (تْ)", level: 'Mudah Tertukar', tip: "Subjek Perempuan (Hiya) memakai ذَهَبَتْ, Laki-laki (Huwa) memakai ذَهَبَ" },
      { rule: "Huruf Jar (إِلَى / فِي / مِنْ)", level: 'Butuh Latihan', tip: "Kata setelah Huruf Jar dibaca Kasrah (Majrur)" },
      { rule: "Mudhaf & Mudhaf Ilaih", level: 'Perlu Penguatan', tip: "Mudhaf Ilaih berharakat Kasrah & tanpa Tanwin pada Mudhaf" }
    ],
    // 5. Speaking Weakness
    speakingWeakness: [
      { letter: 'ع', name: "Makhraj 'Ain", accuracy: '52%', tip: "Tekan bagian tengah tenggorokan (Wasaat Al-Halq)" },
      { letter: 'ح', name: 'Makhraj Ha', accuracy: '60%', tip: 'Suara bersih tengah tenggorokan tanpa getaran dada' },
      { letter: 'ق', name: 'Makhraj Qaaf', accuracy: '65%', tip: 'Pangkal lidah menempel pada langit-langit lunak' }
    ],
    // 6. Learning Speed
    learningSpeed: {
      pace: 'Sedang (Moderate)',
      lessonsPerWeek: 4,
      avgSessionMinutes: 12,
      consistencyScore: 88,
      bestStudyTime: 'Malam (20:00 - 21:00 WIB)'
    },
    // 7. Lesson History
    lessonHistory: [
      { title: 'A2-L1 Percakapan Di Bandara', score: 85, date: '8 Ags 2026', type: 'Conversation' },
      { title: 'Grammar: Mengenal Fi\'il Madhi', score: 70, date: '7 Ags 2026', type: 'Grammar' },
      { title: 'Vocab: Kosakata Harian Safar', score: 90, date: '6 Ags 2026', type: 'Vocabulary' }
    ]
  });

  // Fetch AI Personalized Recommendation
  const fetchPersonalizedRecommendation = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/personalized-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kemampuan: userProfileData.kemampuan,
          kesalahan: userProfileData.kesalahan,
          vocabulary: userProfileData.vocabulary,
          grammarWeakness: userProfileData.grammarWeakness.map(g => g.rule),
          speakingWeakness: userProfileData.speakingWeakness.map(s => s.name),
          learningSpeed: userProfileData.learningSpeed.pace,
          lessonHistory: userProfileData.lessonHistory.map(l => l.title)
        })
      });
      if (res.ok) {
        const data = await res.json();
        setRecommendation(data);
      }
    } catch (err) {
      console.error('Failed to load recommendation:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPersonalizedRecommendation();
  }, []);

  const handleStartPractice = () => {
    setCurrentExerciseIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setIsCompleted(false);
    setActiveTab('practice');
  };

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitExercise = () => {
    if (selectedOption === null || !recommendation) return;
    setIsSubmitted(true);
    const currentEx = recommendation.interactiveExercises[currentExerciseIndex];
    if (selectedOption === currentEx.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextExercise = () => {
    if (!recommendation) return;
    if (currentExerciseIndex < recommendation.interactiveExercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsCompleted(true);
      if (onUpdateXp) {
        onUpdateXp(35);
      }
    }
  };

  const playAudioText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 pb-20 px-3 sm:px-4 text-slate-100">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950/60 to-slate-900 border border-emerald-500/30 p-5 sm:p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide">
              <Brain className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              ENGINE AI PERSONALIZATION
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Profil Belajar & Personalisasi AI
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              AI mempelajari <span className="text-emerald-300 font-semibold">7 dimensi unik data Anda</span> secara konstan (kemampuan, kesalahan, vocab, grammar, makhraj, ritme, & riwayat) untuk merekomendasikan pelajaran terpresisi.
            </p>
          </div>

          <button
            onClick={fetchPersonalizedRecommendation}
            disabled={isLoading}
            className="self-start md:self-center shrink-0 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            <RotateCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Menganalisis AI...' : 'Refresh AI Rekomendasi'}
          </button>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-800/80 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'overview'
                ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Recommended Next Lesson
          </button>
          <button
            onClick={() => setActiveTab('dimension')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'dimension'
                ? 'bg-emerald-400 text-slate-950 shadow-md font-black'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            7 Dimensi Analisis AI
          </button>
        </div>
      </div>

      {/* TAB 1: RECOMMENDED NEXT LESSON OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* SMART REVIEW QUICK CARD */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-500/15 via-slate-900 to-amber-950/20 border-2 border-amber-500/40 space-y-3 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-amber-500/20 text-amber-300 rounded-2xl border border-amber-400/40 shrink-0">
                  <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">SMART REVIEW AI DETEKTIF</span>
                  <p className="text-sm font-black text-amber-200">
                    AI mengatakan: <span className="underline decoration-amber-400/50">"Anda sering salah menggunakan bentuk jamak."</span>
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    AI telah membuat modul khusus 5 menit untuk langsung melatih Jamak Mudzakkar, Muannats, dan Taksir.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1 flex justify-end">
              <button
                onClick={() => onOpenSkillModule && onOpenSkillModule('smart-review')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all active:scale-95"
              >
                <Zap className="w-3.5 h-3.5 fill-slate-950" />
                <span>Mulai 5-minute Plural Review</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center animate-spin">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-200">AI Sedang Mempelajari Profil Anda...</p>
                <p className="text-xs text-slate-400">Mengkalkulasi 7 dimensi kemampuan & kelemahan saat ini</p>
              </div>
            </div>
          ) : recommendation ? (
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-amber-950/30 to-slate-900 border-2 border-amber-500/40 p-5 sm:p-7 shadow-2xl space-y-6">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Title Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black tracking-wide mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    RECOMMENDED NEXT LESSON
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-amber-100 font-arabic tracking-wide" dir="rtl">
                    {recommendation.lessonTitleAr}
                  </h2>
                  <h3 className="text-sm sm:text-base font-bold text-slate-200 mt-1">
                    {recommendation.lessonTitleId}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700">
                    ⏱️ {recommendation.estimatedMinutes} Mnt
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/30 font-bold">
                    🎯 {recommendation.targetSkill}
                  </span>
                </div>
              </div>

              {/* Why AI Recommended Box */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4 text-amber-300 shrink-0" />
                  Mengapa AI Merekomendasikan Pelajaran Ini?
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  {recommendation.aiPersonalizedReason}
                </p>
              </div>

              {/* Objectives & Key Vocab Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Objectives */}
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                    <Target className="w-4 h-4 text-emerald-400" />
                    Target Hasil Belajar AI
                  </h4>
                  <ul className="space-y-2">
                    {recommendation.learningObjectives.map((obj, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Vocab */}
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-3">
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    Target Kosakata Kunci
                  </h4>
                  <div className="space-y-2">
                    {recommendation.keyVocabTarget.map((v, i) => (
                      <div key={i} className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-black text-cyan-200 font-arabic">{v.ar}</p>
                          <p className="text-[10px] text-slate-400">{v.phonetic} • {v.id}</p>
                        </div>
                        <button
                          onClick={() => playAudioText(v.ar)}
                          className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-all"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tips Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs space-y-1">
                  <span className="font-bold text-indigo-300 block">📖 Tips Tata Bahasa (Grammar Focus):</span>
                  <p className="text-slate-300 leading-relaxed">{recommendation.grammarFocusTip}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs space-y-1">
                  <span className="font-bold text-rose-300 block">🎙️ Tips Pelafalan (Makhraj Speaking):</span>
                  <p className="text-slate-300 leading-relaxed">{recommendation.makhrajSpeakingTip}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={handleStartPractice}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black text-sm sm:text-base flex items-center justify-center gap-3 shadow-xl shadow-amber-500/25 active:scale-98 transition-all"
                >
                  <Sparkles className="w-5 h-5 text-slate-950 fill-slate-950" />
                  Mulai Pelajaran Rekomendasi AI Sekarang
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* TAB 2: THE 7 DIMENSIONS INTERACTIVE DASHBOARD */}
      {activeTab === 'dimension' && (
        <div className="space-y-6">
          {/* Dimension Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: 1, name: '1. Kemampuan', icon: Target, color: 'text-emerald-400' },
              { id: 2, name: '2. Kesalahan', icon: AlertTriangle, color: 'text-amber-400' },
              { id: 3, name: '3. Vocabulary', icon: BookOpen, color: 'text-cyan-400' },
              { id: 4, name: '4. Grammar', icon: Brain, color: 'text-indigo-400' },
              { id: 5, name: '5. Speaking', icon: Mic, color: 'text-rose-400' },
              { id: 6, name: '6. Kecepatan', icon: Zap, color: 'text-yellow-400' },
              { id: 7, name: '7. Riwayat', icon: History, color: 'text-teal-400' }
            ].map(dim => {
              const IconComp = dim.icon;
              return (
                <button
                  key={dim.id}
                  onClick={() => setSelectedDimension(dim.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 border ${
                    selectedDimension === dim.id
                      ? 'bg-slate-800 text-white border-emerald-500/50 shadow-md ring-2 ring-emerald-500/20'
                      : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-800/50'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${dim.color}`} />
                  {dim.name}
                </button>
              );
            })}
          </div>

          {/* DIMENSION 1: KEMAMPUAN */}
          {selectedDimension === 1 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-emerald-400" />
                    Dimensi 1: Level Kemampuan Belajar
                  </h3>
                  <p className="text-xs text-slate-400">Peta penguasaan 6 cabang keahlian Bahasa Arab</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs">
                  {userProfileData.kemampuan.level}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(userProfileData.kemampuan.breakdown).map(([skillKey, scoreVal]) => {
                  const val = Number(scoreVal) || 0;
                  return (
                    <div key={skillKey} className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="capitalize text-slate-300">{skillKey}</span>
                        <span className={val < 60 ? 'text-amber-400' : 'text-emerald-400'}>
                          {val}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            val < 60 ? 'bg-amber-400' : 'bg-emerald-400'
                          }`}
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* DIMENSION 2: KESALAHAN LOG */}
          {selectedDimension === 2 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  Dimensi 2: Log Catatan Kesalahan (Error Tracking)
                </h3>
                <p className="text-xs text-slate-400">AI merekam kesalahan saat kuis & latihan untuk pencegahan berulang</p>
              </div>

              <div className="space-y-3">
                {userProfileData.kesalahan.map(err => (
                  <div key={err.id} className="p-4 rounded-2xl bg-slate-800/80 border border-amber-500/20 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {err.topic}
                      </span>
                      <span className="text-slate-400 text-[10px]">{err.date}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span className="font-arabic font-bold text-rose-200">{err.mistake}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="font-arabic font-bold text-emerald-200">{err.correction}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DIMENSION 3: VOCABULARY */}
          {selectedDimension === 3 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-cyan-400" />
                    Dimensi 3: Status Masteri Vocabulary
                  </h3>
                  <p className="text-xs text-slate-400">Total {userProfileData.vocabulary.totalLearned} kata terdaftar dalam ingatan memori</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  ⚠️ Kata Yang Masih Lemah (Perlu Ditingkatkan)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {userProfileData.vocabulary.weakWords.map((w, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-1">
                      <p className="text-lg font-black text-amber-200 font-arabic">{w.ar}</p>
                      <p className="text-xs font-bold text-slate-200">{w.id}</p>
                      <p className="text-[10px] text-amber-400 font-semibold">Akurasi Ingatan: {w.accuracy}%</p>
                    </div>
                  ))}
                </div>

                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pt-2">
                  ✨ Kata Yang Sangat Dikuasai (Mastered)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {userProfileData.vocabulary.masteredWords.map((w, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
                      <p className="text-lg font-black text-emerald-200 font-arabic">{w.ar}</p>
                      <p className="text-xs font-bold text-slate-200">{w.id}</p>
                      <p className="text-[10px] text-emerald-400 font-semibold">Akurasi Ingatan: {w.accuracy}%</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DIMENSION 4: GRAMMAR WEAKNESS */}
          {selectedDimension === 4 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Brain className="w-5 h-5 text-indigo-400" />
                  Dimensi 4: Titik Kelemahan Grammar (Nahwu & Shorof)
                </h3>
                <p className="text-xs text-slate-400">Aturan tatabahasa spesifik yang membutuhkan porsi fokus ekstra</p>
              </div>

              <div className="space-y-3">
                {userProfileData.grammarWeakness.map((g, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-800/80 border border-indigo-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-200 text-sm">{g.rule}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                        {g.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                      💡 <span className="font-semibold text-amber-300">Tips AI:</span> {g.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DIMENSION 5: SPEAKING WEAKNESS */}
          {selectedDimension === 5 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Mic className="w-5 h-5 text-rose-400" />
                  Dimensi 5: Kelemahan Pelafalan Makhraj Huruf
                </h3>
                <p className="text-xs text-slate-400">Deteksi akurasi audio artikulasi dari fitur AI Speech Evaluator</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {userProfileData.speakingWeakness.map((s, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2 text-center">
                    <div className="w-12 h-12 mx-auto rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-xl font-black text-rose-200 font-arabic">
                      {s.letter}
                    </div>
                    <p className="font-bold text-xs text-slate-200">{s.name}</p>
                    <p className="text-[10px] text-rose-300 font-bold">Akurasi: {s.accuracy}</p>
                    <p className="text-[10px] text-slate-300 italic">{s.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DIMENSION 6: LEARNING SPEED */}
          {selectedDimension === 6 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Dimensi 6: Kecepatan & Ritme Belajar (Pacing)
                </h3>
                <p className="text-xs text-slate-400">AI menyesuaikan durasi & tingkat kesulitan modul sesuai daya serap Anda</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
                  <p className="text-[10px] text-slate-400">Ritme Saat Ini</p>
                  <p className="text-xs font-black text-yellow-400 mt-1">{userProfileData.learningSpeed.pace}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
                  <p className="text-[10px] text-slate-400">Target Mingguan</p>
                  <p className="text-xs font-black text-emerald-400 mt-1">{userProfileData.learningSpeed.lessonsPerWeek} Modul / Mgg</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
                  <p className="text-[10px] text-slate-400">Rata-rata Sesi</p>
                  <p className="text-xs font-black text-cyan-400 mt-1">{userProfileData.learningSpeed.avgSessionMinutes} Menit</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
                  <p className="text-[10px] text-slate-400">Jam Paling Fokus</p>
                  <p className="text-xs font-black text-amber-300 mt-1">{userProfileData.learningSpeed.bestStudyTime}</p>
                </div>
              </div>
            </div>
          )}

          {/* DIMENSION 7: LESSON HISTORY */}
          {selectedDimension === 7 && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <History className="w-5 h-5 text-teal-400" />
                  Dimensi 7: Riwayat Pelajaran (Lesson History)
                </h3>
                <p className="text-xs text-slate-400">Jejak modul yang telah diselesaikan beserta skor akhir</p>
              </div>

              <div className="space-y-3">
                {userProfileData.lessonHistory.map((h, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-200">{h.title}</p>
                      <p className="text-[10px] text-slate-400">{h.type} • {h.date}</p>
                    </div>
                    <span className="px-3 py-1 rounded-xl bg-teal-500/20 text-teal-300 font-black text-xs">
                      Skor: {h.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ADAPTIVE PRACTICE EXERCISES MODE */}
      {activeTab === 'practice' && recommendation && (
        <div className="space-y-6">
          {!isCompleted ? (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/40 space-y-6 shadow-2xl">
              {/* Progress Header */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('overview')}
                  className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1"
                >
                  ← Kembali ke Ringkasan
                </button>
                <span className="text-xs font-black text-amber-400">
                  Soal {currentExerciseIndex + 1} dari {recommendation.interactiveExercises.length}
                </span>
              </div>

              {/* Question Card */}
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                <h3 className="text-sm font-bold text-slate-200">
                  {recommendation.interactiveExercises[currentExerciseIndex].question}
                </h3>
                {recommendation.interactiveExercises[currentExerciseIndex].arContext && (
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <p className="text-xl font-black text-amber-200 font-arabic" dir="rtl">
                      {recommendation.interactiveExercises[currentExerciseIndex].arContext}
                    </p>
                  </div>
                )}
              </div>

              {/* Options List */}
              <div className="space-y-2.5">
                {recommendation.interactiveExercises[currentExerciseIndex].options.map((opt, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const isCorrect = optIdx === recommendation.interactiveExercises[currentExerciseIndex].correctIndex;

                  let optionStyle = 'bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-800';
                  if (isSubmitted) {
                    if (isCorrect) {
                      optionStyle = 'bg-emerald-500/20 text-emerald-200 border-emerald-500/50 font-bold';
                    } else if (isSelected) {
                      optionStyle = 'bg-rose-500/20 text-rose-200 border-rose-500/50 font-bold';
                    }
                  } else if (isSelected) {
                    optionStyle = 'bg-amber-500/20 text-amber-200 border-amber-500/50 font-bold';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      disabled={isSubmitted}
                      className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-arabic transition-all flex items-center justify-between ${optionStyle}`}
                    >
                      <span>{opt}</span>
                      {isSubmitted && isCorrect && <Check className="w-4 h-4 text-emerald-400" />}
                      {isSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box on Submission */}
              {isSubmitted && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                  <span className="font-bold text-amber-300 block">💡 Penjelasan AI:</span>
                  <p className="text-slate-200 leading-relaxed">
                    {recommendation.interactiveExercises[currentExerciseIndex].explanation}
                  </p>
                </div>
              )}

              {/* Submit / Next Button */}
              <div className="pt-2">
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmitExercise}
                    disabled={selectedOption === null}
                    className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm disabled:opacity-50 transition-all"
                  >
                    Periksa Jawaban
                  </button>
                ) : (
                  <button
                    onClick={handleNextExercise}
                    className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all flex items-center justify-center gap-2"
                  >
                    {currentExerciseIndex < recommendation.interactiveExercises.length - 1 ? 'Lanjut Soal Berikutnya →' : 'Selesaikan Pelajaran 🎉'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Completed Modal */
            <div className="p-8 rounded-3xl bg-slate-900 border border-emerald-500/40 text-center space-y-5 shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-3xl">
                🏆
              </div>
              <div>
                <h3 className="text-2xl font-black text-white">Selamat! Latihan AI Selesai</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Anda berhasil menyelesaikan modul rekomendasi khusus untuk menutup titik kelemahan Anda.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800 inline-block px-8 space-y-1">
                <p className="text-xs text-slate-400">Skor Latihan</p>
                <p className="text-2xl font-black text-amber-400">
                  {score} / {recommendation.interactiveExercises.length}
                </p>
                <p className="text-[10px] text-emerald-400 font-bold">+35 XP Hadiah Belajar</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('overview')}
                  className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm"
                >
                  Kembali ke Dashboard AI Personalization
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
