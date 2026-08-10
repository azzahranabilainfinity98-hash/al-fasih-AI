import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  AlertTriangle,
  Brain,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  ArrowRight,
  Zap,
  Lightbulb,
  Check,
  BookOpen,
  HelpCircle,
  TrendingUp,
  Layers
} from 'lucide-react';

interface SmartReviewModuleProps {
  onUpdateXp?: (xp: number) => void;
  onOpenSkillModule?: (skill: any) => void;
  initialTopic?: string;
}

export interface SmartReviewData {
  reviewId: string;
  topicKey: string;
  aiFeedbackMsg: string;
  reviewTitle: string;
  reviewSubtitle: string;
  estimatedMinutes: number;
  targetXP: number;
  insights: string[];
  drills: {
    id: string;
    type: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export const SmartReviewModule: React.FC<SmartReviewModuleProps> = ({
  onUpdateXp,
  onOpenSkillModule,
  initialTopic = 'plural'
}) => {
  const [activeTopic, setActiveTopic] = useState<string>(initialTopic);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [reviewData, setReviewData] = useState<SmartReviewData | null>(null);

  // Drill Execution State
  const [isSessionActive, setIsSessionActive] = useState<boolean>(false);
  const [currentDrillIndex, setCurrentDrillIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(300); // 5 minutes timer countdown

  const fetchSmartReview = async (topic: string) => {
    setIsLoading(true);
    setIsSessionActive(false);
    setIsCompleted(false);
    try {
      const res = await fetch('/api/smart-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      });
      if (res.ok) {
        const data = await res.json();
        setReviewData(data);
      }
    } catch (err) {
      console.error('Failed to fetch smart review:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSmartReview(activeTopic);
  }, [activeTopic]);

  // 5-minute timer countdown when drill is active
  useEffect(() => {
    let interval: any = null;
    if (isSessionActive && !isCompleted && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isSessionActive && !isCompleted) {
      setIsCompleted(true);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, isCompleted, timerSeconds]);

  const handleStart5MinReview = () => {
    setIsSessionActive(true);
    setCurrentDrillIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setIsCompleted(false);
    setTimerSeconds(300); // reset 5 mins
  };

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitDrill = () => {
    if (selectedOption === null || !reviewData) return;
    setIsSubmitted(true);
    const currentDrill = reviewData.drills[currentDrillIndex];
    if (selectedOption === currentDrill.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextDrill = () => {
    if (!reviewData) return;
    if (currentDrillIndex < reviewData.drills.length - 1) {
      setCurrentDrillIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsCompleted(true);
      if (onUpdateXp) {
        onUpdateXp(reviewData.targetXP || 25);
      }
    }
  };

  const playAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 pb-20 px-3 sm:px-4 text-slate-100">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-amber-950/60 to-slate-900 border-2 border-amber-500/40 p-5 sm:p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black tracking-wide">
              <Brain className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              SMART REVIEW AI ENGINE
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Smart Review 5 Menit
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sistem AI secara otomatis mendeteksi pola kesalahan tersering Anda dan memformulasi sesi drillkilat 5 menit untuk penguatan permanen.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchSmartReview(activeTopic)}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition-all disabled:opacity-50"
            >
              <RotateCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Memuat Review...' : 'Refresh AI Feedback'}
            </button>
          </div>
        </div>

        {/* Topic Switcher Pills */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-800 overflow-x-auto scrollbar-none">
          {[
            { key: 'plural', label: '👥 Plural / Jamak Review' },
            { key: 'gender', label: '⚧️ Gender Mismatch' },
            { key: 'harfjar', label: '📍 Huruf Jar & Majrur' },
            { key: 'dhamir', label: '👤 Dhamir Fi\'il Madhi' }
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTopic(t.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all border ${
                activeTopic === t.key
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md font-black'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center animate-spin">
            <Brain className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-200">AI Menyiapkan Materi Smart Review...</p>
            <p className="text-xs text-slate-400">Mengkalkulasi pola kesalahan & pertanyaan drill</p>
          </div>
        </div>
      ) : reviewData ? (
        <div className="space-y-6">
          {/* AI FEEDBACK ALERT CARD */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-500/15 via-slate-900 to-amber-950/20 border-2 border-amber-500/40 space-y-3 relative overflow-hidden shadow-xl">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-amber-500/20 rounded-2xl border border-amber-400/40 text-amber-300 shrink-0">
                <AlertTriangle className="w-6 h-6 text-amber-400" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-400 uppercase tracking-wider">AI DIAGNOSTIK DETECTION</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">Otomatis Ditentukan</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                  AI Mengatakan: <span className="text-amber-300">"{reviewData.aiFeedbackMsg}"</span>
                </h3>
                <p className="text-xs text-slate-300">
                  Berdasarkan riwayat kuis & latihan terakhir, AI merekomendasikan review kilat 5 menit untuk langsung menguasai topik ini.
                </p>
              </div>
            </div>

            {!isSessionActive && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleStart5MinReview}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-amber-500/20 active:scale-95 transition-all"
                >
                  <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                  Mulai 5-Minute Plural Review Sekarang
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* INSIGHTS SUMMARY (When not in drill session) */}
          {!isSessionActive && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
              <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Ringkasan Poin Kunci Smart Review
              </h3>
              <div className="space-y-2.5">
                {reviewData.insights.map((ins, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-bold flex items-center justify-center shrink-0 text-xs">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed font-medium">{ins}</span>
                  </div>
                ))}
              </div>

              {/* Sample Quick Pronunciation Examples for Plurals */}
              {activeTopic === 'plural' && (
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Contoh Pelafalan Jamak:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { ar: 'مُسْلِمُونَ', id: 'Muslim Laki-laki (Jamak Mudzakkar)', type: 'Mudzakkar' },
                      { ar: 'مُسْلِمَاتٌ', id: 'Muslim Perempuan (Jamak Muannats)', type: 'Muannats' },
                      { ar: 'كُتُبٌ', id: 'Buku-buku (Jamak Taksir)', type: 'Taksir' }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-between">
                        <div>
                          <p className="text-base font-black text-amber-200 font-arabic">{item.ar}</p>
                          <p className="text-[10px] text-slate-400">{item.id}</p>
                        </div>
                        <button
                          onClick={() => playAudio(item.ar)}
                          className="p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 transition-all"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ACTIVE 5-MINUTE DRILL SESSION */}
          {isSessionActive && (
            <div className="space-y-6">
              {!isCompleted ? (
                <div className="p-6 rounded-3xl bg-slate-900 border-2 border-amber-500/40 space-y-6 shadow-2xl relative">
                  {/* Top Header Timer & Progress */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <button
                      onClick={() => setIsSessionActive(false)}
                      className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      ← Keluar Review
                    </button>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Sisa Waktu: {formatTimer(timerSeconds)}</span>
                      </div>

                      <span className="text-xs font-black text-slate-300">
                        Soal {currentDrillIndex + 1} / {reviewData.drills.length}
                      </span>
                    </div>
                  </div>

                  {/* Question Box */}
                  <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
                    <div className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                      🎯 SMART DRILL PLURAL
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                      {reviewData.drills[currentDrillIndex].question}
                    </h3>
                  </div>

                  {/* Options List */}
                  <div className="space-y-2.5">
                    {reviewData.drills[currentDrillIndex].options.map((opt, optIdx) => {
                      const isSelected = selectedOption === optIdx;
                      const isCorrect = optIdx === reviewData.drills[currentDrillIndex].correctIndex;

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

                  {/* Explanation Box */}
                  {isSubmitted && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                      <span className="font-bold text-amber-300 block">💡 Penjelasan AI:</span>
                      <p className="text-slate-200 leading-relaxed">
                        {reviewData.drills[currentDrillIndex].explanation}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-2">
                    {!isSubmitted ? (
                      <button
                        onClick={handleSubmitDrill}
                        disabled={selectedOption === null}
                        className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm disabled:opacity-50 transition-all shadow-lg shadow-amber-500/20"
                      >
                        Periksa Jawaban
                      </button>
                    ) : (
                      <button
                        onClick={handleNextDrill}
                        className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                      >
                        {currentDrillIndex < reviewData.drills.length - 1 ? 'Lanjut Drill Berikutnya →' : 'Selesaikan Review 5 Menit 🎉'}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Completion Summary Screen */
                <div className="p-8 rounded-3xl bg-slate-900 border-2 border-emerald-500/40 text-center space-y-5 shadow-2xl">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-3xl">
                    🔥
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">Smart Review Selesai!</h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Anda berhasil menguji & memperbaiki kelemahan bentuk jamak dalam waktu 5 menit.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-800 inline-block px-8 space-y-1">
                    <p className="text-xs text-slate-400">Skor Review</p>
                    <p className="text-2xl font-black text-amber-400">
                      {score} / {reviewData.drills.length}
                    </p>
                    <p className="text-[10px] text-emerald-400 font-bold">+{reviewData.targetXP} XP Berhasil Ditambahkan</p>
                  </div>

                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={() => setIsSessionActive(false)}
                      className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm"
                    >
                      Selesai & Kembali
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
