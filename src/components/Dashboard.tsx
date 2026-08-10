import React, { useState } from 'react';
import { UserProfile, LicenseStatus, SkillModuleType } from '../types';
import {
  BookOpen,
  PenTool,
  Volume2,
  Headphones,
  MessageSquare,
  Crown,
  Flame,
  Zap,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  Brain,
  Play,
  RotateCcw,
  Target,
  Clock,
  Mic,
  Bookmark,
  TrendingUp,
  Award,
  ArrowUpRight
} from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  license: LicenseStatus;
  onSelectSkill: (skill: SkillModuleType | 'path' | 'vocab' | 'daily' | 'personalization') => void;
  onOpenLiveTranslate: () => void;
  onOpenLicenseModal: () => void;
  onOpenAiAvatar: () => void;
  onOpenPlacementTest: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  license,
  onSelectSkill,
  onOpenLiveTranslate,
  onOpenLicenseModal,
  onOpenAiAvatar,
  onOpenPlacementTest,
}) => {
  const [activeVocabIndex, setActiveVocabIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isRecordingSpeaking, setIsRecordingSpeaking] = useState(false);
  const [speakingSuccess, setSpeakingSuccess] = useState(false);

  // Sample Daily Vocab items for review
  const dailyVocabList = [
    { ar: 'المَطْعَمُ', phonetic: 'Al-Mat\'amu', id: 'Restoran / Tempat Makan', category: 'A2 • Percakapan' },
    { ar: 'المَكْتَبَةُ', phonetic: 'Al-Maktabatu', id: 'Perpustakaan / Toko Buku', category: 'A1 • Tempat' },
    { ar: 'الحَافِلَةُ', phonetic: 'Al-Hafilatu', id: 'Bus Umum / Transportasi', category: 'A2 • Safar' },
  ];

  const currentVocab = dailyVocabList[activeVocabIndex];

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

  const handleSimulateSpeaking = () => {
    setIsRecordingSpeaking(true);
    setTimeout(() => {
      setIsRecordingSpeaking(false);
      setSpeakingSuccess(true);
      playTTS('مَرْحَبًا بِكُمْ فِي المَطْعَمِ');
    }, 1800);
  };

  // Determine user level badge text
  const levelBadgeStr = user.placementResult?.levelBadge || user.currentLevel || 'A2 Elementary';
  const levelShortCode = levelBadgeStr.split(' ')[0] || 'A2';

  return (
    <div className="w-full space-y-4 p-4 pb-28 text-amber-50">
      {/* 1. Greeting & Top Badges Header */}
      <div className="bg-gradient-to-r from-[#0C291E] via-[#091F17] to-slate-900 border border-amber-500/30 rounded-3xl p-5 shadow-2xl relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Status Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-extrabold text-amber-300 uppercase tracking-wider">
              {license.isActivated ? 'VIP Member 👑' : 'Trial Edition'}
            </span>
          </div>

          <button
            onClick={onOpenLicenseModal}
            className={`text-[10px] font-bold px-3 py-1 rounded-full border transition-all flex items-center gap-1 ${
              license.isActivated
                ? 'bg-amber-400 text-slate-950 border-amber-300 font-extrabold shadow-sm'
                : 'bg-emerald-950 text-amber-200 border-amber-500/40 hover:bg-emerald-900'
            }`}
          >
            <Crown className="w-3 h-3 text-amber-950" />
            <span>{license.isActivated ? 'VIP Aktif' : 'Upgrade VIP'}</span>
          </button>
        </div>

        {/* Greeting Title */}
        <div>
          <h2 className="text-2xl font-black text-amber-100 tracking-tight flex items-center gap-2">
            <span>Good Morning, {user.name.split(' ')[0]}</span>
            <span className="text-xl">👋</span>
          </h2>
          <p className="text-xs text-emerald-300 font-medium mt-0.5">
            Selamat datang kembali! Mari lanjutkan target pembelajaran bahasa Arab hari ini.
          </p>
        </div>

        {/* Level Progress Indicator */}
        <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-amber-500/20 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold text-amber-200 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              Arabic Level: <span className="text-amber-300 font-mono">{levelBadgeStr}</span>
            </span>
            <button
              onClick={() => onSelectSkill('path')}
              className="text-[10px] bg-amber-500/20 border border-amber-400/40 text-amber-300 hover:bg-amber-400 hover:text-slate-950 px-2 py-0.5 rounded-lg font-bold transition-all flex items-center gap-1"
            >
              <span>Path Kurikulum</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {/* ASCII & Visual Progress Bar */}
          <div className="space-y-1">
            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: '72%' }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-0.5">
              <span>{levelShortCode} ━━━━━━━━━░░</span>
              <span className="text-emerald-300">Menuju B1 (72/100 XP)</span>
            </div>
          </div>
        </div>

        {/* Streak & XP Quick Badges */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div className="bg-[#082218] border border-amber-500/20 p-2.5 rounded-2xl flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 font-bold shrink-0">
              <Flame className="w-5 h-5 fill-orange-400" />
            </div>
            <div>
              <div className="text-sm font-black text-amber-100">{user.streakDays || 12} Day Streak</div>
              <div className="text-[10px] text-emerald-300 font-medium">Latihan Konsisten 🔥</div>
            </div>
          </div>

          <div className="bg-[#082218] border border-amber-500/20 p-2.5 rounded-2xl flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold shrink-0">
              <Zap className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <div className="text-sm font-black text-amber-100">{user.xp || 1450} XP</div>
              <div className="text-[10px] text-emerald-300 font-medium">Poin Prestasi Belajar</div>
            </div>
          </div>
        </div>
      </div>

      {/* 1.2. PROGRESS SECTION (Arabic Progress & Skill Breakdown) */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0B251B] to-slate-950 border-2 border-emerald-500/40 rounded-3xl p-5 space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-500/20 text-emerald-300 rounded-xl">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </span>
            <div>
              <h3 className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <span>PROGRESS</span>
                <span className="text-[9px] bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full font-mono font-black">
                  Live Analytics
                </span>
              </h3>
              <p className="text-[11px] text-slate-300 font-medium">Progres CEFR & Penguasaan 6 Cabang Skill Bahasa Arab</p>
            </div>
          </div>
          <button
            onClick={() => onSelectSkill('personalization')}
            className="text-[11px] font-bold text-emerald-300 hover:text-white flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/30 transition-all"
          >
            <span>Detail AI</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Arabic Progress */}
          <div className="p-4 rounded-2xl bg-slate-950/90 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>Arabic Progress</span>
              </h4>
              <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/30">
                Level A2 Active
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              {/* A1 Level */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    A1 (Beginner)
                  </span>
                  <span className="font-black text-emerald-400">100%</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-300 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                  <span className="text-emerald-400 font-bold">A1</span>
                  <span className="text-emerald-400 tracking-widest font-black">██████████</span>
                  <span className="text-emerald-300 font-bold">100%</span>
                </div>
              </div>

              {/* A2 Level */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    A2 (Elementary)
                  </span>
                  <span className="font-black text-amber-300">72%</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-300 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                  <span className="text-amber-300 font-bold">A2</span>
                  <span className="text-amber-300 tracking-widest font-black">███████░░░</span>
                  <span className="text-amber-300 font-bold">72%</span>
                </div>
              </div>

              {/* B1 Level */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-teal-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-teal-500" />
                    B1 (Intermediate)
                  </span>
                  <span className="font-black text-teal-400">21%</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-300 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                  <span className="text-teal-400 font-bold">B1</span>
                  <span className="text-teal-400 tracking-widest font-black">██░░░░░░░░</span>
                  <span className="text-teal-400 font-bold">21%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Skill Progress */}
          <div className="p-4 rounded-2xl bg-slate-950/90 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>Skill</span>
              </h4>
              <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/30">
                Average 76%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {[
                { name: 'Reading', percent: 82, color: 'text-emerald-400', barBg: 'bg-emerald-400' },
                { name: 'Writing', percent: 74, color: 'text-amber-300', barBg: 'bg-amber-400' },
                { name: 'Speaking', percent: 68, color: 'text-yellow-400', barBg: 'bg-yellow-400' },
                { name: 'Listening', percent: 77, color: 'text-teal-300', barBg: 'bg-teal-400' },
                { name: 'Vocabulary', percent: 85, color: 'text-cyan-300', barBg: 'bg-cyan-400' },
                { name: 'Grammar', percent: 70, color: 'text-emerald-300', barBg: 'bg-emerald-400' },
              ].map((s, idx) => (
                <div key={idx} className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-slate-200">{s.name}</span>
                    <span className={s.color}>{s.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${s.barBg}`} style={{ width: `${s.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 1.5. AI PERSONALIZATION - RECOMMENDED NEXT LESSON BANNER */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950/80 to-slate-900 border-2 border-emerald-500/40 rounded-3xl p-5 space-y-3.5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-500/20 text-emerald-300 rounded-xl">
              <Brain className="w-4 h-4 text-emerald-400 animate-pulse" />
            </span>
            <div>
              <h3 className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <span>AI PERSONALIZATION</span>
                <span className="text-[9px] bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full font-mono font-black">
                  7 Dimensi Analisis
                </span>
              </h3>
              <p className="text-[11px] text-slate-300 font-medium">AI mempelajari kemampuan, kesalahan & makhraj Anda</p>
            </div>
          </div>
          <button
            onClick={() => onSelectSkill('personalization')}
            className="text-[11px] font-bold text-emerald-300 hover:text-white flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/30 transition-all"
          >
            <span>Buka Hub AI</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Recommended Lesson Box */}
        <div className="p-4 rounded-2xl bg-slate-950/90 border border-emerald-500/30 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/30">
              ✨ RECOMMENDED NEXT LESSON
            </span>
            <span className="text-[10px] font-mono font-bold text-slate-400">⏱️ 12 Mnt • Level A2</span>
          </div>

          <h4 className="text-base font-black text-emerald-200 font-arabic" dir="rtl">
            التَّدْرِيبُ الْمُخَصَّصُ: التَّأْنِيثُ وَحُرُوفُ الْجَرِّ
          </h4>
          <p className="text-xs font-bold text-slate-200">
            Penguasaan Ta' Ta'nits (تْ) & Huruf Jar dalam Safar
          </p>

          <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
            💡 <span className="font-bold text-amber-300">Sebab Rekomendasi:</span> AI mendeteksi catatan kesalahan pada Dhamir perempuan (ذَهَبَتْ) dan makhraj 'Ain (ع) pada kosakata Mungjung/Bandara.
          </p>

          <button
            onClick={() => onSelectSkill('personalization')}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            Mulai Pelajaran Rekomendasi AI Ini
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 1.8. SMART REVIEW - AUTOMATIC ERROR CORRECTION DRILL */}
      <div className="bg-gradient-to-br from-slate-900 via-amber-950/80 to-slate-900 border-2 border-amber-500/40 rounded-3xl p-5 space-y-3.5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-amber-500/20 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            </span>
            <div>
              <h3 className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <span>SMART REVIEW ENGINE</span>
                <span className="text-[9px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-mono font-black">
                  Deteksi Otomatis
                </span>
              </h3>
              <p className="text-[11px] text-slate-300 font-medium">Analisis AI terhadap riwayat kesalahan tersering</p>
            </div>
          </div>
          <button
            onClick={() => onSelectSkill('smart-review')}
            className="text-[11px] font-bold text-amber-300 hover:text-white flex items-center gap-1 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/30 transition-all"
          >
            <span>Buka Hub Review</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* AI Statement & Review Trigger Box */}
        <div className="p-4 rounded-2xl bg-slate-950/90 border border-amber-500/30 space-y-3">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
            <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">🤖 AI Diagnostik Mengatakan:</p>
            <p className="text-sm font-black text-amber-200 italic">
              "Anda sering salah menggunakan bentuk jamak."
            </p>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            AI telah menyiapkan sesi drill kilat untuk memperkuat pemahaman Jamak Mudzakkar Salim, Jamak Muannats Salim, dan Jamak Taksir.
          </p>

          <button
            onClick={() => onSelectSkill('smart-review')}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
          >
            <Zap className="w-4 h-4 fill-slate-950" />
            <span>Mulai 5-minute Plural Review</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Today's Practice Section (AI Automated Daily Practice) */}
      <div className="bg-gradient-to-br from-[#0B2A1E] via-[#091F17] to-slate-950 border-2 border-amber-500/40 rounded-3xl p-5 space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl">
              <Sparkles className="w-4 h-4 text-amber-400" />
            </span>
            <div>
              <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider flex items-center gap-2">
                <span>TODAY'S PRACTICE</span>
                <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-mono font-bold">
                  AI Otonom
                </span>
              </h3>
              <p className="text-[11px] text-emerald-300 font-medium">Latihan otomatis diperbarui setiap hari</p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30 flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-400" />
            Target 10–15 menit
          </span>
        </div>

        {/* Breakdown Items Requested by User */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 flex items-center justify-between">
            <span className="font-bold text-amber-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              5 Vocabulary
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-500/30">
              5/5 ✓
            </span>
          </div>

          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 flex items-center justify-between">
            <span className="font-bold text-amber-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              3 Grammar
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-500/30">
              3/3 ✓
            </span>
          </div>

          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 flex items-center justify-between">
            <span className="font-bold text-amber-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              1 Reading
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-500/30">
              1/1 ✓
            </span>
          </div>

          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 flex items-center justify-between">
            <span className="font-bold text-amber-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              1 Listening
            </span>
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/30">
              1/1
            </span>
          </div>

          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 flex items-center justify-between">
            <span className="font-bold text-amber-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              1 Speaking
            </span>
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/30">
              1/1
            </span>
          </div>

          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 flex items-center justify-between">
            <span className="font-bold text-amber-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              1 Conversation
            </span>
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/30">
              1/1
            </span>
          </div>
        </div>

        <button
          onClick={() => onSelectSkill('daily')}
          className="w-full py-3 bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider shadow-xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>MULAI LATIHAN HARI INI (10-15 MIN) →</span>
        </button>
      </div>

      {/* 3. Continue Learning Card */}
      <div className="bg-gradient-to-r from-amber-950/60 via-[#0B2A1E] to-slate-900 border-2 border-amber-400/80 rounded-3xl p-4 shadow-xl space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono font-extrabold uppercase bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full shadow-sm">
            Continue Learning
          </span>
          <span className="text-[10px] text-emerald-300 font-mono flex items-center gap-1">
            <Clock className="w-3 h-3" /> 12 min
          </span>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-extrabold text-amber-100">Restaurant (المَطْعَمُ)</h4>
            <span className="font-serif text-lg text-amber-300 font-bold">المَطْعَمُ</span>
          </div>
          <p className="text-xs text-emerald-300 font-medium">
            {levelShortCode} • Percakapan Pemesanan Makanan & Souq
          </p>
        </div>

        <button
          onClick={() => onSelectSkill('conversation')}
          className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 text-slate-950 font-black rounded-2xl text-xs shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>Lanjutkan Modul Percakapan</span>
        </button>
      </div>

      {/* 4. AI Recommendation Banner */}
      <div className="bg-gradient-to-r from-[#0E2C20] via-[#091F17] to-slate-900 border border-amber-500/30 rounded-3xl p-4 shadow-xl space-y-2">
        <div className="flex items-center justify-between">
          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
            <Brain className="w-3 h-3 text-amber-400" /> AI Smart Recommendation
          </span>
          <button
            onClick={onOpenPlacementTest}
            className="text-[10px] text-emerald-300 hover:text-amber-300 underline font-semibold"
          >
            Tes Placement →
          </button>
        </div>

        <p className="text-xs text-amber-100 leading-relaxed">
          💡 <span className="font-bold text-amber-300">Rekomendasi AI:</span> Aspek <span className="text-amber-200 underline">Speaking (41%)</span> Anda membutuhkan latihan makhraj huruf <span className="font-serif text-amber-300 text-sm font-bold">ع</span> & <span className="font-serif text-amber-300 text-sm font-bold">خ</span>. Ikuti latihan audio 10 menit sekarang!
        </p>

        <button
          onClick={() => onSelectSkill('speaking')}
          className="w-full py-2 bg-slate-900 border border-emerald-500/30 text-amber-200 hover:bg-emerald-950 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
        >
          <Mic className="w-3.5 h-3.5 text-amber-400" />
          <span>Mulai Latihan Speaking Rekomendasi AI</span>
        </button>
      </div>

      {/* 5. Vocabulary Review & Practice Section */}
      <div className="bg-gradient-to-b from-[#0D241C] to-slate-950 border border-amber-500/20 rounded-3xl p-4 space-y-3 shadow-lg">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-amber-200 uppercase tracking-wider">Vocabulary Review</h3>
          </div>
          <span className="text-[10px] text-slate-400">
            {activeVocabIndex + 1} / {dailyVocabList.length} Kata
          </span>
        </div>

        {/* Vocab Flashcard Item */}
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-amber-500/20 text-center space-y-2 relative">
          <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/30 inline-block">
            {currentVocab.category}
          </span>

          <div className="font-serif text-3xl text-amber-300 font-extrabold tracking-wide pt-1">
            {currentVocab.ar}
          </div>

          <p className="text-xs text-emerald-300 italic font-medium">"{currentVocab.phonetic}"</p>
          <p className="text-xs font-bold text-amber-100">🇮🇩 {currentVocab.id}</p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => playTTS(currentVocab.ar)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                isPlayingAudio
                  ? 'bg-amber-400 text-slate-950 animate-pulse'
                  : 'bg-emerald-900 border border-emerald-500/40 text-amber-200 hover:bg-emerald-800'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Dengarkan Audio 🔊</span>
            </button>

            <button
              onClick={() => setActiveVocabIndex((prev) => (prev + 1) % dailyVocabList.length)}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-300 rounded-xl text-xs font-semibold transition-all flex items-center gap-1"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => onSelectSkill('vocab')}
            className="w-full mt-2 py-2.5 bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-slate-900 border border-amber-400/40 text-amber-300 hover:bg-amber-400 hover:text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Buka Vocabulary System Lengkap (Arabic, English, ID, Audio, Grammar, Example) →</span>
          </button>
        </div>
      </div>

      {/* 6. Speaking Practice Box */}
      <div className="bg-gradient-to-b from-[#0B251B] to-slate-950 border border-amber-500/20 rounded-3xl p-4 space-y-3 shadow-lg">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
          <div className="flex items-center gap-2">
            <Mic className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-amber-200 uppercase tracking-wider">Speaking Practice</h3>
          </div>
          <span className="text-[10px] text-emerald-300 font-mono">Evaluator Makhraj</span>
        </div>

        <div className="bg-[#092218] p-3 rounded-2xl border border-amber-500/30 text-center space-y-1.5">
          <span className="text-[10px] text-slate-400">Ucapkan Kalimat Ini:</span>
          <div className="font-serif text-2xl text-amber-300 font-bold">مَرْحَبًا بِكُمْ فِي المَطْعَمِ</div>
          <p className="text-[11px] text-emerald-300 italic">"Marhaban bikum fil-mat'am"</p>
        </div>

        <button
          onClick={handleSimulateSpeaking}
          disabled={isRecordingSpeaking}
          className={`w-full py-3 rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg ${
            isRecordingSpeaking
              ? 'bg-red-500 text-slate-950 animate-pulse'
              : speakingSuccess
              ? 'bg-emerald-500 text-slate-950'
              : 'bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 hover:brightness-110'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>
            {isRecordingSpeaking
              ? 'Merekam & Analisis Suara...'
              : speakingSuccess
              ? 'Akurasi Makhraj 94% Perfect! ✓'
              : 'Tekan Mikrofon & Ucapkan'}
          </span>
        </button>
      </div>

      {/* 7. Core Skill Launchers Grid */}
      <div className="space-y-2 pt-2">
        <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center justify-between">
          <span>Modul Pembelajaran Fashih</span>
          <span className="text-[10px] text-slate-400 font-normal">5 Modul Utama</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {/* Reading */}
          <button
            onClick={() => onSelectSkill('reading')}
            className="bg-gradient-to-b from-[#0D241C] to-slate-900 border border-amber-500/30 rounded-3xl p-4 text-left hover:border-amber-400 transition-all group shadow-lg"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300">Qira'ah (Reading)</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Teks Harakat & Kamus</p>
          </button>

          {/* Writing */}
          <button
            onClick={() => onSelectSkill('writing')}
            className="bg-gradient-to-b from-[#0D241C] to-slate-900 border border-amber-500/30 rounded-3xl p-4 text-left hover:border-amber-400 transition-all group shadow-lg"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <PenTool className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300">Kitabah (Writing)</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Kanvas Tracing & Nahwu</p>
          </button>

          {/* Speaking */}
          <button
            onClick={() => onSelectSkill('speaking')}
            className="bg-gradient-to-b from-[#0D241C] to-slate-900 border border-amber-500/30 rounded-3xl p-4 text-left hover:border-amber-400 transition-all group shadow-lg"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <Volume2 className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300">Kalam (Speaking)</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Evaluator Makhraj Suara</p>
          </button>

          {/* Listening */}
          <button
            onClick={() => onSelectSkill('listening')}
            className="bg-gradient-to-b from-[#0D241C] to-slate-900 border border-amber-500/30 rounded-3xl p-4 text-left hover:border-amber-400 transition-all group shadow-lg"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <Headphones className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300">Istima' (Listening)</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Kuis Audio & Pemahaman</p>
          </button>

          {/* Conversation */}
          <button
            onClick={() => onSelectSkill('conversation')}
            className="bg-gradient-to-b from-[#0D241C] to-slate-900 border border-amber-500/30 rounded-3xl p-4 text-left hover:border-amber-400 transition-all group shadow-lg"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300">Muhadatsah (Scenario)</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Roleplay Skenario Makkah</p>
          </button>

          {/* Grammar (Nahwu & Shorof) */}
          <button
            onClick={() => onSelectSkill('grammar')}
            className="bg-gradient-to-b from-[#0D241C] to-slate-900 border border-amber-500/30 rounded-3xl p-4 text-left hover:border-amber-400 transition-all group shadow-lg border-amber-400/50"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md">
              <Brain className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300">Grammar (Nahwu &amp; Shorof)</h4>
            <p className="text-[10px] text-amber-300 font-semibold mt-0.5">16 Materi Tata Bahasa Complete</p>
          </button>
        </div>
      </div>

      {/* 8. Quick AI TALK Launcher */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0C291E] to-slate-950 border-2 border-amber-500/50 rounded-3xl p-4 text-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-1 max-w-md">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-extrabold bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 px-2 py-0.5 rounded-full uppercase tracking-wider">
              ✨ Core Feature
            </span>
            <span className="text-[10px] text-amber-300 font-bold uppercase font-mono">AI TALK</span>
          </div>
          <h3 className="text-base font-black text-amber-100">AI TALK - Percakapan Bebas Interaktif</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            AI memahami konteks, mengingat percakapan, menyesuaikan level, memperbaiki kesalahan, &amp; bertanya balik!
          </p>
        </div>
        <button
          onClick={onOpenAiAvatar}
          className="bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black px-4 py-3 rounded-2xl text-xs shadow-xl hover:brightness-110 transition-all shrink-0 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Mulai AI TALK Sekarang</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
