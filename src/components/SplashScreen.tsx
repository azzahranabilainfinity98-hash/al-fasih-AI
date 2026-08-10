import React, { useState, useEffect } from 'react';
import { Sparkles, BookOpen } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onFinish();
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#061510] via-[#092219] to-[#040C09] flex flex-col items-center justify-between p-8 text-amber-50 select-none overflow-hidden">
      {/* Background Decorative Gold Ambient Glows */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header Branding */}
      <div className="w-full flex justify-between items-center text-xs text-amber-300/60 font-mono tracking-widest pt-4">
        <span>AL-FASHIH AI</span>
        <span className="flex items-center gap-1 text-amber-400">
          <Sparkles className="w-3.5 h-3.5" /> 2026 EDITION
        </span>
      </div>

      {/* Center Content: Logo & Calligraphy */}
      <div className="flex flex-col items-center text-center space-y-6 my-auto max-w-xs">
        {/* Animated Arabic Calligraphy Frame */}
        <div className="relative group">
          {/* Rotating Subtle Gold Ring */}
          <div className="absolute -inset-3 bg-gradient-to-r from-amber-400/30 via-emerald-500/20 to-amber-500/40 rounded-full blur-md animate-spin-slow" />
          
          <div className="relative w-28 h-28 rounded-3xl bg-gradient-to-br from-emerald-950 via-[#0A2A1E] to-slate-950 border-2 border-amber-400/80 p-1 shadow-[0_0_40px_rgba(251,191,36,0.3)] flex items-center justify-center">
            <div className="w-full h-full bg-[#081F16] rounded-[22px] flex flex-col items-center justify-center border border-amber-500/30">
              <span className="font-serif text-5xl text-amber-300 font-extrabold tracking-wider filter drop-shadow-[0_2px_10px_rgba(251,191,36,0.5)] animate-pulse">
                العربية
              </span>
            </div>
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-2">
          <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 uppercase">
            ARABIC AI MASTER
          </h1>
          <p className="text-xs font-medium text-emerald-300/90 tracking-widest uppercase flex items-center justify-center gap-2">
            <span>Learn</span>
            <span className="text-amber-400">•</span>
            <span>Speak</span>
            <span className="text-amber-400">•</span>
            <span>Understand</span>
          </p>
        </div>
      </div>

      {/* Bottom Progress Bar & Loading Indicator */}
      <div className="w-full max-w-xs space-y-3 pb-6">
        <div className="flex items-center justify-between text-xs font-semibold text-amber-300/80">
          <span className="animate-pulse">Menyiapkan Native AI Tutor...</span>
          <span className="font-mono text-amber-400">{progress}%</span>
        </div>

        {/* Progress Track */}
        <div className="w-full h-2 bg-slate-950 rounded-full border border-amber-500/30 overflow-hidden p-0.5 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 rounded-full transition-all duration-75 shadow-[0_0_12px_rgba(251,191,36,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-[10px] text-center text-slate-400">
          Platform Belajar Bahasa Arab Mandiri Berbasis AI #1 Indonesia
        </p>
      </div>
    </div>
  );
};
