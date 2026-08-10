import React from 'react';
import { Home, BookOpen, MessageSquare, Languages, Key, Sparkles } from 'lucide-react';
import { UiLanguage } from '../types';
import { getTranslation } from '../lib/i18n';

export type NavTab = 'beranda' | 'skills' | 'chat_avatar' | 'translate_live' | 'license_account';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  isVip: boolean;
  uiLanguage?: UiLanguage;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  isVip,
  uiLanguage = 'id'
}) => {
  const currentLang: UiLanguage = (uiLanguage === 'ar' ? 'ar' : 'id');

  const tabs = [
    { id: 'beranda', label: getTranslation(currentLang, 'beranda'), icon: Home },
    { id: 'skills', label: getTranslation(currentLang, 'skills'), icon: BookOpen },
    { id: 'chat_avatar', label: 'AI TALK', icon: Sparkles, badge: 'CORE' },
    { id: 'translate_live', label: getTranslation(currentLang, 'translate'), icon: Languages },
    { id: 'license_account', label: isVip ? 'VIP' : getTranslation(currentLang, 'account'), icon: Key, isGold: !isVip }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-2xl mx-auto bg-[#08131B]/95 backdrop-blur-xl border-t border-amber-500/20 px-2 py-2 z-40 shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id as NavTab)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all relative ${
                isActive
                  ? 'text-amber-300 font-bold scale-105'
                  : 'text-slate-400 hover:text-amber-100/80 font-normal'
              }`}
            >
              {/* Active Tab Ambient Glow */}
              {isActive && (
                <span className="absolute inset-0 bg-amber-500/10 rounded-xl border border-amber-500/30 animate-pulse" />
              )}

              {/* Badge label if present */}
              {tab.badge && (
                <span className="absolute -top-1.5 -right-1 bg-gradient-to-r from-amber-500 to-emerald-500 text-[8px] font-bold text-slate-950 px-1 rounded-full shadow-sm">
                  {tab.badge}
                </span>
              )}

              <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-amber-300 stroke-[2.5]' : 'stroke-[1.8]'}`} />
              <span className="text-[10px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
