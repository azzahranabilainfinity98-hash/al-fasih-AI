import React, { useState } from 'react';
import { Sparkles, Bot, Zap, MessageCircle, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
}

interface SlideData {
  title: string;
  subtitle: string;
  arabicPhrase: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
}

const ONBOARDING_SLIDES: SlideData[] = [
  {
    title: 'Learn Arabic with AI',
    subtitle: 'Kuasai Bahasa Arab dari Nol',
    arabicPhrase: 'تَعَلَّمِ العَرَبِيَّةَ بِسُهُولَةٍ',
    description: 'Modul membaca (Qira\'ah), menulis (Kitabah), mendengar (Istmā\'), dan bicara dengan analisis harakat & tata bahasa otomatis.',
    icon: Sparkles,
    badge: 'SLIDE 1 OF 5'
  },
  {
    title: 'Speak with Your AI Native Tutor',
    subtitle: 'Interaksi Tutor AI Beraksen Madinah & Kairo',
    arabicPhrase: 'تَكَلَّمْ مَعَ الأُسْتَاذِ الذَّكِيِّ',
    description: 'Dapatkan koreksi makhraj, tajweed, dan pelafalan huruf secara realtime langsung dari Ustadz & Ustadzah AI.',
    icon: Bot,
    badge: 'SLIDE 2 OF 5'
  },
  {
    title: 'Improve Your Arabic Every Day',
    subtitle: 'Target Harian & Adaptive Learning',
    arabicPhrase: 'تَقَدَّمْ كُلَّ يَوْمٍ بِاسْتِقَامَةٍ',
    description: 'Sistem gamifikasi XP, streak harian, dan latihan adaptif sesuai usia dan tingkat kemampuanmu (pemula hingga mahir).',
    icon: Zap,
    badge: 'SLIDE 3 OF 5'
  },
  {
    title: 'Practice Real Conversations',
    subtitle: 'Simulasi Situasi Nyata di Arab',
    arabicPhrase: 'مُحَادَثَةٌ فِي الحَيَاةِ اليَوْمِيَّةِ',
    description: 'Latihan percakapan di Makkah, Souq pasar tradisional, bandara, restoran, hingga kafe tanpa rasa canggung atau takut salah.',
    icon: MessageCircle,
    badge: 'SLIDE 4 OF 5'
  },
  {
    title: 'Your Personal Arabic Journey',
    subtitle: 'Perjalanan Fasih Bahasa Arab Anda',
    arabicPhrase: 'رِحْلَتُكَ فِي عَالَمِ العَرَبِيَّةِ',
    description: 'Pantau statistik perkembanganmu, terjemahkan teks/suara secara langsung, dan miliki Sertifikat Kelulusan VIP Al-Fashih AI!',
    icon: Compass,
    badge: 'SLIDE 5 OF 5'
  }
];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const currentSlide = ONBOARDING_SLIDES[currentSlideIndex];
  const isLastSlide = currentSlideIndex === ONBOARDING_SLIDES.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      onComplete();
    } else {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const SlideIcon = currentSlide.icon;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#081B14] via-[#0B251B] to-[#05110D] text-amber-50 flex flex-col justify-between p-6 select-none overflow-y-auto">
      {/* Top Header Controls */}
      <div className="w-full flex items-center justify-between pt-2">
        <span className="text-[10px] font-mono tracking-widest text-amber-300/80 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          {currentSlide.badge}
        </span>

        {!isLastSlide && (
          <button
            onClick={handleSkip}
            className="text-xs font-semibold text-slate-400 hover:text-amber-300 transition-colors px-2 py-1"
          >
            Lewati (Skip)
          </button>
        )}
      </div>

      {/* Slide Visual & Card Content */}
      <div className="my-auto py-6 space-y-6 max-w-sm mx-auto w-full text-center">
        {/* Animated Icon Avatar Circle */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 to-emerald-500/30 rounded-3xl blur-xl animate-pulse" />
          <div className="relative w-full h-full bg-gradient-to-br from-[#0E3526] to-slate-900 border-2 border-amber-400/60 rounded-3xl p-1 shadow-2xl flex items-center justify-center">
            <div className="w-full h-full bg-[#092218] rounded-[20px] flex items-center justify-center text-amber-300">
              <SlideIcon className="w-10 h-10 text-amber-400" />
            </div>
          </div>
        </div>

        {/* Arabic Calligraphy Header Phrase */}
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-amber-500/20 space-y-1">
          <div className="font-serif text-2xl text-amber-200 font-bold tracking-wide">
            {currentSlide.arabicPhrase}
          </div>
        </div>

        {/* Slide Title & Description */}
        <div className="space-y-2">
          <h2 className="text-xl font-black text-amber-100 tracking-tight leading-snug">
            {currentSlide.title}
          </h2>
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            {currentSlide.subtitle}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed pt-1">
            {currentSlide.description}
          </p>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {ONBOARDING_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlideIndex
                  ? 'w-7 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]'
                  : 'w-2 bg-slate-800 hover:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="w-full max-w-sm mx-auto space-y-3 pb-4">
        <button
          onClick={handleNext}
          className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 text-slate-950 font-extrabold rounded-2xl text-sm shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>{isLastSlide ? 'Start Learning (Mulai Belajar)' : 'Lanjutkan'}</span>
          {isLastSlide ? <CheckCircle2 className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>

        <p className="text-[10px] text-center text-slate-400">
          Dengan melanjutkan, Anda menyetujui Lisensi Ketentuan Belajar Al-Fashih AI.
        </p>
      </div>
    </div>
  );
};
