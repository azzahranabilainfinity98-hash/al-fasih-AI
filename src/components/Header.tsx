import React from 'react';
import { LicenseStatus, UserProfile, UiLanguage } from '../types';
import { Crown, Sparkles, Flame, Zap, Key, Globe } from 'lucide-react';
import { getTranslation } from '../lib/i18n';

interface HeaderProps {
  license: LicenseStatus;
  user: UserProfile;
  uiLanguage: UiLanguage;
  onLanguageChange: (lang: UiLanguage) => void;
  onOpenLicenseModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  license,
  user,
  uiLanguage,
  onLanguageChange,
  onOpenLicenseModal
}) => {
  const toggleLanguage = () => {
    onLanguageChange(uiLanguage === 'id' ? 'ar' : 'id');
  };

  return (
    <header className="w-full bg-gradient-to-b from-[#0A1F18] via-[#091A14] to-[#0A121A] border-b border-amber-500/20 px-3 py-2.5 sticky top-0 z-40 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-700 p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-[#091F17] rounded-[10px] flex items-center justify-center font-bold text-amber-300 text-base tracking-wider">
              ف
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-bold text-sm text-amber-100 tracking-tight leading-none">
                {getTranslation(uiLanguage, 'appName')}
              </h1>
              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 font-medium">
                v2.6
              </span>
            </div>
            <p className="text-[9px] text-amber-200/70 font-medium truncate max-w-[140px] sm:max-w-none">
              {getTranslation(uiLanguage, 'tagline')}
            </p>
          </div>
        </div>

        {/* User Stats, Language Switcher & License VIP Button */}
        <div className="flex items-center gap-1.5">
          {/* UI Language Switcher Pill */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/90 border border-amber-500/30 text-amber-200 hover:border-amber-400 text-xs font-bold transition-all shadow-sm"
            title={getTranslation(uiLanguage, 'uiLanguageLabel')}
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{uiLanguage === 'id' ? '🇮🇩 ID' : '🇸🇦 AR'}</span>
          </button>

          {/* Streak Badge */}
          <div className="hidden xs:flex items-center gap-1 bg-emerald-950/50 border border-emerald-500/30 px-2 py-1 rounded-lg text-xs font-semibold text-emerald-300">
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400 animate-bounce" />
            <span>{user.streakDays} {getTranslation(uiLanguage, 'dayStreak')}</span>
          </div>

          {/* License Status Button */}
          <button
            onClick={onOpenLicenseModal}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all shadow-md ${
              license.isActivated
                ? 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 hover:brightness-110 shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                : 'bg-emerald-900/80 border border-amber-400/40 text-amber-200 hover:bg-emerald-800'
            }`}
          >
            {license.isActivated ? (
              <>
                <Crown className="w-3.5 h-3.5 fill-slate-950" />
                <span className="hidden sm:inline">{getTranslation(uiLanguage, 'vipActive')}</span>
              </>
            ) : (
              <>
                <Key className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">{getTranslation(uiLanguage, 'licenseKey')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
