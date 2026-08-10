import React, { useState } from 'react';
import { SCENARIOS } from '../../data/lessonsData';
import { Compass, ShoppingBag, Coffee, Plane, Volume2, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';

interface ConversationModuleProps {
  onStartRoleplay: (scenarioId: string) => void;
}

export const ConversationModule: React.FC<ConversationModuleProps> = ({ onStartRoleplay }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return Compass;
      case 'ShoppingBag': return ShoppingBag;
      case 'Coffee': return Coffee;
      case 'Plane': return Plane;
      default: return MessageSquare;
    }
  };

  return (
    <div className="w-full space-y-4 p-4 pb-24">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-[#0C291E] to-slate-900 border border-emerald-500/30 rounded-3xl p-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center font-serif font-bold text-amber-300 text-lg">
              م
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-amber-100 flex items-center gap-2">
              Modul Muhadatsah (Percakapan Skenario)
            </h2>
            <p className="text-xs text-amber-200/70">Roleplay Situasional Nyata dengan Avatar Penutur Asli AI</p>
          </div>
        </div>
      </div>

      {/* Scenario Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SCENARIOS.map((scen) => {
          const IconComp = getIcon(scen.iconName);

          return (
            <div
              key={scen.id}
              className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-900 border border-amber-500/30 rounded-3xl p-4 space-y-3 shadow-xl hover:border-amber-400/60 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <IconComp className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-full font-medium border border-emerald-500/30">
                  {scen.locationName}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-amber-100 group-hover:text-amber-300 transition-colors">
                  {scen.title}
                </h3>
                <p className="text-xs text-slate-300/80 leading-relaxed mt-1">
                  {scen.description}
                </p>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 space-y-1">
                <div className="text-[10px] text-amber-400 font-semibold">Peran Avatar: {scen.avatarRole}</div>
                <div className="font-serif text-sm text-amber-200 font-bold truncate dir-rtl" dir="rtl">
                  "{scen.initialArabicMessage}"
                </div>
              </div>

              <button
                onClick={() => onStartRoleplay(scen.id)}
                className="w-full py-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-600 text-slate-950 font-bold rounded-2xl text-xs shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
              >
                <span>Mulai Simulasi Percakapan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
