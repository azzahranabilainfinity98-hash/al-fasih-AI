export type DeviceViewMode = 'mobile' | 'tablet' | 'native';

export type UiLanguage = 'id' | 'ar';

export type SkillModuleType = 'aitalk' | 'reading' | 'writing' | 'speaking' | 'listening' | 'conversation' | 'grammar';

export type TutorPersona = 'faisal' | 'layla';

export interface LicenseStatus {
  isActivated: boolean;
  key: string;
  planName: string;
  expiryDate: string;
  isLifetime: boolean;
  activeFeatures: string[];
  ownerName?: string;
}

export type CEFRLevel =
  | 'A0 Absolute Beginner'
  | 'A1 Beginner'
  | 'A2 Elementary'
  | 'B1 Intermediate'
  | 'B2 Upper Intermediate'
  | 'C1 Advanced'
  | 'C2 Mastery';

export type LearningLevel = 'A0 Absolute Beginner' | 'A1 Beginner' | 'A2 Elementary' | 'B1 Intermediate' | 'B2 Upper Intermediate' | 'C1 Advanced' | 'C2 Mastery';

export type LearningGoal =
  | 'Umrah & Haji'
  | 'Percakapan Harian'
  | 'Studi Islam & Kitab'
  | 'Karir & Bisnis'
  | 'Akademik & Beasiswa';

export interface SkillBreakdownScore {
  reading: number; // e.g. 72
  vocabulary: number; // e.g. 65
  grammar: number; // e.g. 54
  listening: number; // e.g. 48
  speaking: number; // e.g. 41
  writing: number; // e.g. 56
}

export interface LearningPathStep {
  id: string;
  stage: string;
  title: string;
  focusSkill: string;
  description: string;
  estimatedDuration: string;
  recommendedAction: string;
}

export interface PlacementTestResult {
  completedAt: string;
  levelBadge: CEFRLevel;
  overallScore: number;
  breakdown: SkillBreakdownScore;
  personalizedPath: LearningPathStep[];
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  username: string;
  avatar: string;
  isLoggedIn: boolean;
  isEmailVerified: boolean;
  learningLevel: LearningLevel;
  learningGoal: LearningGoal;
  xp: number;
  streakDays: number;
  completedLessons: string[];
  currentLevel: string;
  dailyGoalXp: number;
  todayXp: number;
  placementResult?: PlacementTestResult;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  arabicText?: string;
  indonesianTranslation?: string;
  phoneticLatin?: string;
  avatarExpression?: 'happy' | 'talking' | 'encouraging' | 'thinking';
  suggestedReplies?: string[];
  grammarTip?: string;
  timestamp: Date;
  audioUrl?: string;
}

export interface WordBreakdown {
  ar: string;
  id: string;
  meaning?: string;
  root?: string;
  type?: 'Isim (Kata Benda)' | "Fi'il (Kata Kerja)" | 'Huruf (Kata Hubung)';
  grammar?: string;
  pronunciation?: string;
  notes?: string;
}

export type ReadingCategory =
  | 'Letters'
  | 'Words'
  | 'Sentences'
  | 'Dialogues'
  | 'Stories'
  | 'Articles'
  | 'News-style text'
  | 'Daily conversations';

export interface ReadingLesson {
  id: string;
  title: string;
  level: 'Pemula' | 'Menengah' | 'Lanjutan' | CEFRLevel;
  cefrLevel: CEFRLevel;
  category: ReadingCategory;
  fullArabic: string;
  fullHarakat: string;
  translationId: string;
  audioUrl?: string;
  words: WordBreakdown[];
  comprehensionQuestions: {
    id: string;
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }[];
}

export type WritingExerciseMode = 'copy' | 'fill-blanks' | 'translation' | 'sentence-building' | 'free-writing';

export interface FillBlankExercise {
  id: string;
  sentenceWithBlank: string;
  correctWord: string;
  options: string[];
  translation: string;
  grammarExplanation: string;
}

export interface TranslationExercise {
  id: string;
  indonesianPrompt: string;
  targetArabic: string;
  phonetic: string;
  grammarTip: string;
}

export interface SentenceBuildingExercise {
  id: string;
  indonesianTranslation: string;
  correctSequence: string[];
  scrambledWords: string[];
  grammarTip: string;
}

export interface FreeWritingPrompt {
  id: string;
  title: string;
  description: string;
  sampleKeywords: string[];
}

export interface WritingLesson {
  id: string;
  title: string;
  category: 'Huruf Hijaiyah' | 'Kata Sambung' | 'Kalimat Fusha' | 'Kaligrafi Naskhi';
  targetArabic: string;
  translation: string;
  tracingPathSvg?: string;
  grammarTip: string;
}

export interface SpeakingLesson {
  id: string;
  title: string;
  category: 'Makhraj Huruf' | 'Sapaan & Perkenalan' | 'Ibadah & Doa' | 'Ekspresi Sehari-hari';
  arabicPhrase: string;
  phonetic: string;
  indonesianMeaning: string;
  targetMakhrajChars: { char: string; name: string; position: string }[];
}

export interface ConversationScenario {
  id: string;
  title: string;
  iconName: string;
  description: string;
  locationName: string;
  avatarRole: string;
  initialArabicMessage: string;
  initialIndonesianTranslation: string;
  initialPhonetic: string;
  suggestedPhrases: { ar: string; id: string; phonetic: string }[];
}

export interface LiveTranslateResult {
  translatedText: string;
  harakatText: string;
  phonetic: string;
  grammarNote: string;
  rootWords: string[];
}
