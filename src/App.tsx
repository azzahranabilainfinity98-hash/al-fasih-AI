/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DeviceContainer } from './components/DeviceContainer';
import { Header } from './components/Header';
import { BottomNav, NavTab } from './components/BottomNav';
import { LicenseModal } from './components/LicenseModal';
import { Dashboard } from './components/Dashboard';
import { AvatarTutor } from './components/AvatarTutor';
import { LiveTranslateTool } from './components/LiveTranslateTool';
import { ReadingModule } from './components/skills/ReadingModule';
import { WritingModule } from './components/skills/WritingModule';
import { SpeakingModule } from './components/skills/SpeakingModule';
import { ListeningModule } from './components/skills/ListeningModule';
import { ConversationModule } from './components/skills/ConversationModule';
import { AiTalkModule } from './components/skills/AiTalkModule';
import { GrammarModule } from './components/skills/GrammarModule';
import { AccountAuthView } from './components/AccountAuthView';
import { PlacementTestView } from './components/PlacementTestView';
import { LearningPathView } from './components/LearningPathView';
import { VocabularySystemView } from './components/VocabularySystemView';
import { DailyPracticeModule } from './components/skills/DailyPracticeModule';
import { AiPersonalizationModule } from './components/skills/AiPersonalizationModule';
import { SmartReviewModule } from './components/skills/SmartReviewModule';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingFlow } from './components/OnboardingFlow';

import { DeviceViewMode, SkillModuleType, LicenseStatus, UserProfile, UiLanguage, PlacementTestResult } from './types';
import { getStoredLicense, saveLicense } from './lib/license';

export default function App() {
  const [deviceView, setDeviceView] = useState<DeviceViewMode>('mobile');
  const [uiLanguage, setUiLanguage] = useState<UiLanguage>('id');
  const [activeTab, setActiveTab] = useState<NavTab>('beranda');
  const [activeSkill, setActiveSkill] = useState<SkillModuleType | 'path' | 'vocab' | 'daily' | 'personalization' | 'smart-review'>('personalization');
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [isPlacementTestOpen, setIsPlacementTestOpen] = useState(false);

  // App Startup Stages: 'splash' -> 'onboarding' -> 'app'
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [license, setLicense] = useState<LicenseStatus>(getStoredLicense());
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('alfashih_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {
      name: 'Ahmad Fauzi',
      username: 'ahmadfauzi',
      email: 'ahmad.fauzi@alfashih.id',
      avatar: '👳‍♂️',
      isLoggedIn: true,
      isEmailVerified: true,
      learningLevel: 'B1 Intermediate',
      learningGoal: 'Umrah & Haji',
      xp: 1450,
      streakDays: 7,
      completedLessons: ['read-1', 'spk-1'],
      currentLevel: 'B1 Intermediate',
      dailyGoalXp: 100,
      todayXp: 85
    };
  });

  const handleUserProfileUpdated = (updatedUser: UserProfile) => {
    setUserProfile(updatedUser);
    try {
      localStorage.setItem('alfashih_user_profile', JSON.stringify(updatedUser));
    } catch (e) {
      console.error('Failed to save user profile', e);
    }
  };

  // Check stored onboarding preference
  const handleSplashFinished = () => {
    setShowSplash(false);
    const hasSeenOnboarding = localStorage.getItem('alfashih_onboarding_completed');
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    }
  };

  const handleOnboardingCompleted = () => {
    localStorage.setItem('alfashih_onboarding_completed', 'true');
    setShowOnboarding(false);
  };

  const handlePlacementTestCompleted = (result: PlacementTestResult) => {
    const updatedUser: UserProfile = {
      ...userProfile,
      placementResult: result,
      currentLevel: result.levelBadge,
    };
    handleUserProfileUpdated(updatedUser);
  };

  const handleLicenseUpdated = (newLicense: LicenseStatus) => {
    setLicense(newLicense);
    saveLicense(newLicense);
  };

  const handleUpdateUserProgress = (completedLessonId: string, earnedXp: number) => {
    setUserProfile((prev) => {
      const updatedLessons = prev.completedLessons.includes(completedLessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, completedLessonId];
      const updatedXp = prev.xp + earnedXp;
      const updatedTodayXp = prev.todayXp + earnedXp;
      const updated = {
        ...prev,
        completedLessons: updatedLessons,
        xp: updatedXp,
        todayXp: updatedTodayXp,
      };
      try {
        localStorage.setItem('alfashih_user_profile', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed saving user profile', e);
      }
      return updated;
    });
  };

  const handleSelectSkillModule = (skill: SkillModuleType | 'path' | 'vocab' | 'daily' | 'personalization' | 'smart-review') => {
    setActiveSkill(skill);
    setActiveTab('skills');
  };

  const handleStartRoleplayScenario = (scenarioId: string) => {
    setActiveTab('chat_avatar');
  };

  return (
    <DeviceContainer activeDevice={deviceView} onDeviceChange={setDeviceView}>
      {/* 1. Premium Splash Screen */}
      {showSplash && <SplashScreen onFinish={handleSplashFinished} />}

      {/* 2. Onboarding Flow (5 Slides) */}
      {!showSplash && showOnboarding && (
        <OnboardingFlow onComplete={handleOnboardingCompleted} />
      )}

      {/* 3. Main Application Interface */}
      {!showSplash && !showOnboarding && (
        <>
          {/* App Mobile Header */}
          <Header
            license={license}
            user={userProfile}
            uiLanguage={uiLanguage}
            onLanguageChange={setUiLanguage}
            onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
          />

          {/* Main Tab Content Area */}
          <main className="flex-1 w-full bg-[#0A121A] text-amber-50">
            {activeTab === 'beranda' && (
              <Dashboard
                user={userProfile}
                license={license}
                onSelectSkill={handleSelectSkillModule}
                onOpenLiveTranslate={() => setActiveTab('translate_live')}
                onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
                onOpenAiAvatar={() => setActiveTab('chat_avatar')}
                onOpenPlacementTest={() => setIsPlacementTestOpen(true)}
              />
            )}

            {activeTab === 'skills' && (
              <div className="w-full space-y-2">
                {/* 8 Skill/Path Header Selector Pills */}
                <div className="bg-slate-900/90 border-b border-amber-500/20 px-2 py-2 flex items-center gap-1.5 overflow-x-auto text-xs font-semibold sticky top-[61px] z-30 backdrop-blur-md scrollbar-none">
                  <button
                    onClick={() => setActiveSkill('personalization')}
                    className={`px-3 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'personalization'
                        ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 text-slate-950 font-black border-emerald-300 shadow-md'
                        : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                    }`}
                  >
                    🧠 AI Personalization
                  </button>
                  <button
                    onClick={() => setActiveSkill('smart-review')}
                    className={`px-3 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'smart-review'
                        ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
                    }`}
                  >
                    🔥 Smart Review
                  </button>
                  <button
                    onClick={() => setActiveSkill('daily')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'daily'
                        ? 'bg-amber-400 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
                    }`}
                  >
                    🎯 Daily Practice
                  </button>
                  <button
                    onClick={() => setActiveSkill('aitalk')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'aitalk'
                        ? 'bg-amber-400 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-emerald-950/80 text-amber-300 border-emerald-500/40 hover:bg-emerald-900'
                    }`}
                  >
                    ✨ AI TALK
                  </button>
                  <button
                    onClick={() => setActiveSkill('path')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'path'
                        ? 'bg-amber-400 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    🗺️ Path
                  </button>
                  <button
                    onClick={() => setActiveSkill('vocab')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'vocab'
                        ? 'bg-amber-400 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    📚 Vocab
                  </button>
                  <button
                    onClick={() => setActiveSkill('grammar')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'grammar'
                        ? 'bg-amber-400 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-emerald-950/80 text-amber-300 border-emerald-500/40 hover:bg-emerald-900'
                    }`}
                  >
                    📖 Grammar
                  </button>
                  <button
                    onClick={() => setActiveSkill('reading')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'reading'
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    1. Reading
                  </button>
                  <button
                    onClick={() => setActiveSkill('writing')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'writing'
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    2. Writing
                  </button>
                  <button
                    onClick={() => setActiveSkill('speaking')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'speaking'
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    3. Speaking
                  </button>
                  <button
                    onClick={() => setActiveSkill('listening')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'listening'
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    4. Listening
                  </button>
                  <button
                    onClick={() => setActiveSkill('conversation')}
                    className={`px-2.5 py-1.5 rounded-xl transition-all shrink-0 border ${
                      activeSkill === 'conversation'
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    5. Scenario
                  </button>
                </div>

                {/* Render Selected Skill Submodule */}
                {activeSkill === 'personalization' && (
                  <AiPersonalizationModule
                    onUpdateXp={(earned) => handleUpdateUserProgress('ai-personalization', earned)}
                    onOpenSkillModule={handleSelectSkillModule}
                  />
                )}
                {activeSkill === 'smart-review' && (
                  <SmartReviewModule
                    onUpdateXp={(earned) => handleUpdateUserProgress('smart-review', earned)}
                    onOpenSkillModule={handleSelectSkillModule}
                  />
                )}
                {activeSkill === 'daily' && (
                  <DailyPracticeModule
                    onUpdateXp={(earned) => handleUpdateUserProgress('daily-practice', earned)}
                    onOpenSkillModule={handleSelectSkillModule}
                  />
                )}
                {activeSkill === 'aitalk' && <AiTalkModule />}
                {activeSkill === 'path' && (
                  <LearningPathView
                    user={userProfile}
                    onUpdateUserProgress={handleUpdateUserProgress}
                    onOpenSkillModule={handleSelectSkillModule}
                  />
                )}
                {activeSkill === 'vocab' && (
                  <VocabularySystemView
                    user={userProfile}
                    onUpdateXp={(earned) => handleUpdateUserProgress('vocab-practice', earned)}
                  />
                )}
                {activeSkill === 'grammar' && <GrammarModule />}
                {activeSkill === 'reading' && <ReadingModule />}
                {activeSkill === 'writing' && <WritingModule />}
                {activeSkill === 'speaking' && <SpeakingModule />}
                {activeSkill === 'listening' && <ListeningModule />}
                {activeSkill === 'conversation' && (
                  <ConversationModule onStartRoleplay={handleStartRoleplayScenario} />
                )}
              </div>
            )}

            {activeTab === 'chat_avatar' && <AiTalkModule />}

            {activeTab === 'translate_live' && <LiveTranslateTool />}

            {activeTab === 'license_account' && (
              <AccountAuthView
                user={userProfile}
                license={license}
                onUserUpdated={handleUserProfileUpdated}
                onLicenseUpdated={handleLicenseUpdated}
                onOpenPlacementTest={() => setIsPlacementTestOpen(true)}
              />
            )}
          </main>

          {/* License Key Activation Modal */}
          <LicenseModal
            isOpen={isLicenseModalOpen}
            onClose={() => setIsLicenseModalOpen(false)}
            currentLicense={license}
            onLicenseUpdated={handleLicenseUpdated}
          />

          {/* AI Placement Test Modal Overlay */}
          {isPlacementTestOpen && (
            <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto">
              <div className="w-full max-w-lg my-auto animate-scale-up">
                <PlacementTestView
                  user={userProfile}
                  onCompleteTest={handlePlacementTestCompleted}
                  onClose={() => setIsPlacementTestOpen(false)}
                />
              </div>
            </div>
          )}

          {/* Bottom Sticky Navigation */}
          <BottomNav
            activeTab={activeTab}
            onTabChange={setActiveTab}
            isVip={license.isActivated}
            uiLanguage={uiLanguage}
          />
        </>
      )}
    </DeviceContainer>
  );
}

