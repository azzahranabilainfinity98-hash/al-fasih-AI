import React, { useState } from 'react';
import { UserProfile, CEFRLevel } from '../types';
import { LessonEngineView, LessonEngineData } from './LessonEngineView';
import {
  Brain,
  CheckCircle2,
  Lock,
  Play,
  Sparkles,
  Award,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Target,
  Zap,
  Volume2,
  RotateCcw,
  Star,
  Layers,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LearningPathViewProps {
  user: UserProfile;
  onUpdateUserProgress?: (completedLessonId: string, earnedXp: number) => void;
  onOpenSkillModule?: (skillType: 'reading' | 'writing' | 'speaking' | 'conversation') => void;
}

export interface LessonItem {
  id: string;
  number: string;
  title: string;
  titleAr: string;
  duration: string;
  xpReward: number;
  arabicPhrase: string;
  phonetic: string;
  meaning: string;
  practiceQuestions: {
    question: string;
    arabicText?: string;
    options: string[];
    correctIndex: number;
  }[];
}

export interface UnitItem {
  id: string;
  unitNumber: string;
  title: string;
  titleAr: string;
  description: string;
  lessons: LessonItem[];
  practiceTitle: string;
  assessmentTitle: string;
  masteryBadge: string;
}

export interface LevelPathData {
  levelCode: CEFRLevel;
  title: string;
  description: string;
  colorTheme: string;
  units: UnitItem[];
}

const ALL_CURRICULUM_LEVELS: LevelPathData[] = [
  {
    levelCode: 'A0 Absolute Beginner',
    title: 'A0 Absolute Beginner (Fondasi Alif Ba Ta)',
    description: 'Pengenalan makhraj 28 huruf hijaiyah, harakat fathah, kasrah, dammah & sukun.',
    colorTheme: 'from-[#0C291E] to-slate-900',
    units: [
      {
        id: 'a0-u1',
        unitNumber: 'Unit 01',
        title: 'Pengenalan Huruf & Makhraj',
        titleAr: 'حُرُوفُ الهِجَاءِ',
        description: 'Mengenal bentuk huruf tunggal & bunyi makhraj dasar.',
        lessons: [
          {
            id: 'a0-u1-l1',
            number: 'Lesson 01',
            title: 'Huruf Alif, Ba, Ta, Tsa',
            titleAr: 'أ ب ت ث',
            duration: '5 min',
            xpReward: 20,
            arabicPhrase: 'أَبَتَثَ',
            phonetic: 'A-Ba-Ta-Tsa',
            meaning: 'Empat huruf hijaiyah pertama',
            practiceQuestions: [
              {
                question: "Manakah huruf yang memiliki 2 titik di atas?",
                options: ['ت (Ta)', 'ب (Ba)', 'ث (Tsa)', 'أ (Alif)'],
                correctIndex: 0
              }
            ]
          },
          {
            id: 'a0-u1-l2',
            number: 'Lesson 02',
            title: 'Harakat Fathah, Kasrah, Dammah',
            titleAr: 'الحَرَكَاتُ الثَّلَاث',
            duration: '7 min',
            xpReward: 25,
            arabicPhrase: 'بَ - بِ - بُ',
            phonetic: 'Ba - Bi - Bu',
            meaning: 'Tanda baca vokal pendek (a - i - u)',
            practiceQuestions: [
              {
                question: "Harakat yang berada di atas huruf dan berbunyi 'A' disebut?",
                options: ['Fathah (-َ)', 'Kasrah (-ِ)', 'Dammah (-ُ)', 'Sukun (-ْ)'],
                correctIndex: 0
              }
            ]
          }
        ],
        practiceTitle: 'Latihan Sambung Huruf (Mubtadi)',
        assessmentTitle: 'Ujian Akhir Unit 01 - Huruf & Harakat',
        masteryBadge: 'Master Hijaiyah A0'
      }
    ]
  },
  {
    levelCode: 'A1 Beginner',
    title: 'A1 Beginner (Percakapan Dasar Fusha)',
    description: 'Menguasai sapaan, perkenalan, kosa kata keluarga, makanan, & percakapan harian.',
    colorTheme: 'from-[#0D2E20] to-slate-900',
    units: [
      {
        id: 'a1-u1',
        unitNumber: 'Unit 01',
        title: 'Greetings & Perkenalan',
        titleAr: 'التَّحِيَّات وَالتَّعَارُف',
        description: 'Cara menyapa, berpamitan, menanyakan nama & asal daerah dalam Fusha.',
        lessons: [
          {
            id: 'a1-u1-l1',
            number: 'Lesson 01',
            title: 'Hello & Goodbye',
            titleAr: 'المَرْحَبًا وَالوَدَاع',
            duration: '8 min',
            xpReward: 30,
            arabicPhrase: 'السَّلَامُ عَلَيْكُمْ وَمَرْحَبًا',
            phonetic: 'As-salamu \'alaykum wa marhaban',
            meaning: 'Salam sejahtera dan selamat datang',
            practiceQuestions: [
              {
                question: "Apa jawaban yang tepat ketika disapa 'مَرْحَبًا' (Marhaban)?",
                options: ['مَرْحَبًا بِكَ (Marhaban bika)', 'شُكْرًا (Syukran)', 'مَعَ السَّلَامَةِ (Ma\'as salamah)', 'عَفْوًا (Afwan)'],
                correctIndex: 0
              }
            ]
          },
          {
            id: 'a1-u1-l2',
            number: 'Lesson 02',
            title: 'Introducing Yourself',
            titleAr: 'التَّعْرِيفُ بِالنَّفْس',
            duration: '10 min',
            xpReward: 35,
            arabicPhrase: 'إِسْمِي أَحْمَدُ وَأَنَا طَالِبٌ',
            phonetic: 'Ismi Ahmad wa ana thalibun',
            meaning: 'Nama saya Ahmad dan saya seorang pelajar',
            practiceQuestions: [
              {
                question: "Apa arti dari kalimat 'إِسْمِي' (Ismi)?",
                options: ['Nama saya', 'Saya berasal dari', 'Senang bertemu denganmu', 'Umur saya'],
                correctIndex: 0
              }
            ]
          },
          {
            id: 'a1-u1-l3',
            number: 'Lesson 03',
            title: 'Asking Names',
            titleAr: 'السُّؤَالُ عَنِ الأَسْمَاء',
            duration: '10 min',
            xpReward: 35,
            arabicPhrase: 'مَا إِسْمُكَ يا أَنِي؟',
            phonetic: 'Ma ismuka ya akhi?',
            meaning: 'Siapa namamu wahai saudaraku?',
            practiceQuestions: [
              {
                question: "Kata 'مَا إِسْمُكِ؟' (Ma ismuki?) ditanyakan kepada:",
                options: ['Laki-laki', 'Perempuan', 'Banyak orang', 'Anak kecil saja'],
                correctIndex: 1
              }
            ]
          },
          {
            id: 'a1-u1-l4',
            number: 'Lesson 04',
            title: 'Where Are You From?',
            titleAr: 'مِنْ أَيْنَ أَنْتَ؟',
            duration: '12 min',
            xpReward: 40,
            arabicPhrase: 'أَنَا مِنْ إِندُونِيسِيَا',
            phonetic: 'Ana min Indunisiya',
            meaning: 'Saya berasal dari Indonesia',
            practiceQuestions: [
              {
                question: "Manakah kata tanya yang berarti 'Dari mana'?",
                options: ['مِنْ أَيْنَ (Min ayna)', 'مَاذَا (Madza)', 'كَيْفَ (Kaifa)', 'مَتَى (Mata)'],
                correctIndex: 0
              }
            ]
          },
          {
            id: 'a1-u1-l5',
            number: 'Lesson 05',
            title: 'Basic Conversation',
            titleAr: 'مُحَادَثَةٌ بَسِيطَةٌ',
            duration: '15 min',
            xpReward: 50,
            arabicPhrase: 'أَهْلًا وَسَهْلًا، تَشَرَّفْنَا بِكُم',
            phonetic: 'Ahlan wa sahlan, tasyarrafna bikum',
            meaning: 'Selamat datang, kami merasa terhormat berkenalan dengan Anda',
            practiceQuestions: [
              {
                question: "Ungkapan 'تَشَرَّفْنَا' (Tasyarrafna) digunakan untuk menyatakan:",
                options: ['Senang berkenalan / merasa terhormat', 'Minta maaf', 'Mengucapkan selamat tinggal', 'Menanyakan kabar'],
                correctIndex: 0
              }
            ]
          }
        ],
        practiceTitle: 'Practice: Dynamic Roleplay Greetings',
        assessmentTitle: 'Assessment: Evaluation Unit 01 (Min Score 80%)',
        masteryBadge: 'Mastery: A1 Greetings & Perkenalan'
      },
      {
        id: 'a1-u2',
        unitNumber: 'Unit 02',
        title: 'Family & Daily Life',
        titleAr: 'الأُسْرَة وَالحَيَاة اليَوْمِيَّة',
        description: 'Mufradat anggota keluarga, profesi, dan rumah.',
        lessons: [
          {
            id: 'a1-u2-l1',
            number: 'Lesson 01',
            title: 'Family Members',
            titleAr: 'أَفْرَادُ الأُسْرَة',
            duration: '10 min',
            xpReward: 35,
            arabicPhrase: 'هَذَا أَبِي وَهَذِهِ أُمِّي',
            phonetic: 'Hadtza abi wa haddzihi ummi',
            meaning: 'Ini ayahku dan ini ibuku',
            practiceQuestions: [
              {
                question: "Manakah kata yang berarti 'Ibu saya'?",
                options: ['أُمِّي (Ummi)', 'أَبِي (Abi)', 'أَخِي (Akhi)', 'أُخْتِي (Ukhti)'],
                correctIndex: 0
              }
            ]
          }
        ],
        practiceTitle: 'Practice: Interactive Family Tree',
        assessmentTitle: 'Assessment: Unit 02 Final Test',
        masteryBadge: 'Mastery: A1 Family & Daily Life'
      }
    ]
  },
  {
    levelCode: 'A2 Elementary',
    title: 'A2 Elementary (Kosa Kata Tempat & Pasar)',
    description: 'Pemesanan makanan di restoran, belanja di Souq Makkah, & arah jalan.',
    colorTheme: 'from-[#0F3525] to-slate-900',
    units: [
      {
        id: 'a2-u1',
        unitNumber: 'Unit 01',
        title: 'In the Restaurant',
        titleAr: 'فِي المَطْعَم',
        description: 'Memesan menu makanan Fusha, menanyakan harga, & membayar kasir.',
        lessons: [
          {
            id: 'a2-u1-l1',
            number: 'Lesson 01',
            title: 'Ordering Food & Drinks',
            titleAr: 'طَلَبُ الطَّعَام وَالشَّرَاب',
            duration: '12 min',
            xpReward: 40,
            arabicPhrase: 'أُرِيدُ أَرُزًّا وَقَهْوَةً مِنْ فَضْلِك',
            phonetic: 'Uridu aruzzan wa qahwatan min fadhlik',
            meaning: 'Saya ingin nasi dan kopi, tolong',
            practiceQuestions: [
              {
                question: "Apa arti dari kata 'أُرِيدُ' (Uridu)?",
                options: ['Saya ingin / memesan', 'Saya minum', 'Saya makan', 'Saya bayar'],
                correctIndex: 0
              }
            ]
          }
        ],
        practiceTitle: 'Practice: Cafe Roleplay Simulator',
        assessmentTitle: 'Assessment: Unit 01 Restaurant Test',
        masteryBadge: 'Mastery: A2 Restaurant Expert'
      }
    ]
  },
  {
    levelCode: 'B1 Intermediate',
    title: 'B1 Intermediate (Kaidah Nahwu & Kitabah)',
    description: 'Penerapan Isim Majrur, Fi\'il Mudhari\', & bacaan teks tanpa harakat.',
    colorTheme: 'from-[#113C2B] to-slate-900',
    units: [
      {
        id: 'b1-u1',
        unitNumber: 'Unit 01',
        title: 'Nahwu Gundul & Kaidah I\'rab',
        titleAr: 'النَّحْو وَالإِعْرَاب',
        description: 'Struktur Fi\'il, Fa\'il, Maf\'ul Bih & Harakat Majrur.',
        lessons: [
          {
            id: 'b1-u1-l1',
            number: 'Lesson 01',
            title: 'Fi\'il Mudhari\' & Harakat',
            titleAr: 'الفِعْلُ المُضَارِع',
            duration: '15 min',
            xpReward: 50,
            arabicPhrase: 'يَكْتُبُ الطَّالِبُ الدَّرْسَ',
            phonetic: 'Yaktubut thalibud darsa',
            meaning: 'Siswa itu sedang menulis pelajaran',
            practiceQuestions: [
              {
                question: "Dalam kalimat di atas, manakah kata yang bertindak sebagai Fa'il (Subjek)?",
                options: ['الطَّالِبُ (Al-Thalibu)', 'يَكْتُبُ (Yaktubu)', 'الدَّرْسَ (Al-Darsa)', 'Semua salah'],
                correctIndex: 0
              }
            ]
          }
        ],
        practiceTitle: 'Practice: Dynamic Sentence Analysis',
        assessmentTitle: 'Assessment: B1 Nahwu Evaluation',
        masteryBadge: 'Mastery: B1 Grammar Practitioner'
      }
    ]
  }
];

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  user,
  onUpdateUserProgress,
  onOpenSkillModule
}) => {
  const [selectedLevelCode, setSelectedLevelCode] = useState<CEFRLevel>(
    user.placementResult?.levelBadge || user.learningLevel || 'A1 Beginner'
  );

  const [activeLessonModal, setActiveLessonModal] = useState<LessonItem | null>(null);
  const [activeQuizQuestionIdx, setActiveQuizQuestionIdx] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(
    user.completedLessons || ['a1-u1-l1']
  );

  const currentLevelData =
    ALL_CURRICULUM_LEVELS.find((lvl) => lvl.levelCode === selectedLevelCode) || ALL_CURRICULUM_LEVELS[1];

  const handleOpenLesson = (lesson: LessonItem) => {
    setActiveLessonModal(lesson);
    setActiveQuizQuestionIdx(0);
    setSelectedQuizOption(null);
    setQuizScore(null);
  };

  const handleSelectQuizOption = (optIdx: number) => {
    setSelectedQuizOption(optIdx);
  };

  const handleSubmitQuiz = () => {
    if (!activeLessonModal || selectedQuizOption === null) return;
    const currentQ = activeLessonModal.practiceQuestions[activeQuizQuestionIdx];
    const isCorrect = selectedQuizOption === currentQ.correctIndex;

    if (isCorrect) {
      setQuizScore(100);
      if (!completedLessonIds.includes(activeLessonModal.id)) {
        const nextCompleted = [...completedLessonIds, activeLessonModal.id];
        setCompletedLessonIds(nextCompleted);
        if (onUpdateUserProgress) {
          onUpdateUserProgress(activeLessonModal.id, activeLessonModal.xpReward);
        }
      }
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } else {
      setQuizScore(40);
    }
  };

  const playTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-SA';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-5 text-amber-50 pb-28">
      {/* 1. Header & Level Selection Pills */}
      <div className="bg-gradient-to-r from-[#0C291E] via-[#091F17] to-slate-900 border border-amber-500/30 rounded-3xl p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-emerald-600 p-0.5 flex items-center justify-center">
              <Layers className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h2 className="text-sm font-black text-amber-100 uppercase tracking-wide">
                AL-FASHIH LEARNING PATH
              </h2>
              <p className="text-[10px] text-emerald-300 font-medium">
                Peta Kurikulum Terstruktur: Level → Unit → Lesson → Practice → Assessment → Mastery
              </p>
            </div>
          </div>

          <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-full shadow-sm">
            CEFR Standard
          </span>
        </div>

        {/* Level Selector Slider Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {ALL_CURRICULUM_LEVELS.map((lvl) => {
            const isSelected = lvl.levelCode === selectedLevelCode;
            const shortName = lvl.levelCode.split(' ')[0] + ' ' + lvl.levelCode.split(' ')[1];
            return (
              <button
                key={lvl.levelCode}
                onClick={() => setSelectedLevelCode(lvl.levelCode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md font-extrabold scale-105'
                    : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:text-amber-200'
                }`}
              >
                <span>{shortName}</span>
                {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Current Level Description Banner */}
        <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-amber-500/20 space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-amber-200">{currentLevelData.title}</h3>
            <span className="text-[10px] text-emerald-400 font-mono">
              {completedLessonIds.length} Lesson Selesai
            </span>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">{currentLevelData.description}</p>
        </div>
      </div>

      {/* 2. Structured Hierarchical Process Breadcrumb Visualizer */}
      <div className="bg-[#081F17] border border-amber-500/20 rounded-2xl p-3 space-y-2">
        <div className="text-[10px] font-bold text-amber-300 uppercase tracking-widest text-center">
          ALUR PEMBELAJARAN TERSISTEMATIS
        </div>
        <div className="flex items-center justify-between text-[11px] font-extrabold text-amber-100 overflow-x-auto px-1">
          <span className="bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40 text-amber-300 shrink-0">Level</span>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30 text-emerald-300 shrink-0">Unit</span>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40 text-amber-300 shrink-0">Lesson</span>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30 text-emerald-300 shrink-0">Practice</span>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40 text-amber-300 shrink-0">Assessment</span>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="bg-emerald-400 text-slate-950 px-2 py-0.5 rounded font-black shrink-0">Mastery</span>
        </div>
      </div>

      {/* 3. UNITS & LESSONS ROADMAP TREE */}
      <div className="space-y-6">
        {currentLevelData.units.map((unit, unitIdx) => (
          <div
            key={unit.id}
            className="bg-gradient-to-b from-[#0C291E] to-slate-950 border border-amber-500/30 rounded-3xl p-4 space-y-4 shadow-xl"
          >
            {/* Unit Title Header */}
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                    {unit.unitNumber}
                  </span>
                  <span className="font-serif text-lg font-bold text-amber-300">{unit.titleAr}</span>
                </div>
                <h3 className="text-sm font-extrabold text-amber-100">{unit.title}</h3>
                <p className="text-[11px] text-slate-300">{unit.description}</p>
              </div>
            </div>

            {/* Step 1: LESSONS LIST */}
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Tahap 1: Material Lessons</span>
              </div>

              <div className="space-y-2">
                {unit.lessons.map((lesson) => {
                  const isCompleted = completedLessonIds.includes(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      onClick={() => handleOpenLesson(lesson)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isCompleted
                          ? 'bg-emerald-950/40 border-emerald-500/40 hover:bg-emerald-900/50'
                          : 'bg-slate-950/80 border-amber-500/20 hover:border-amber-400/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                            isCompleted
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Play className="w-4 h-4 fill-amber-300" />}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-amber-400 font-bold">
                              {lesson.number}
                            </span>
                            <span className="font-serif text-xs text-amber-200 font-bold">
                              {lesson.titleAr}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-amber-100">{lesson.title}</h4>
                          <span className="text-[10px] text-emerald-300 font-medium">
                            {lesson.duration} • +{lesson.xpReward} XP
                          </span>
                        </div>
                      </div>

                      <button className="bg-slate-900 border border-slate-800 text-amber-300 px-2.5 py-1.5 rounded-xl text-[10px] font-bold hover:bg-amber-400 hover:text-slate-950 transition-all shrink-0">
                        {isCompleted ? 'Ulangi' : 'Mulai'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: PRACTICE STAGE */}
            <div className="bg-[#081F17] border border-amber-500/20 rounded-2xl p-3 flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                  Tahap 2: Practice
                </span>
                <h4 className="text-xs font-bold text-amber-100">{unit.practiceTitle}</h4>
                <p className="text-[10px] text-slate-300">Latihan percakapan & pengucapan audio bersama AI.</p>
              </div>

              <button
                onClick={() => onOpenSkillModule && onOpenSkillModule('conversation')}
                className="bg-amber-500/20 border border-amber-400/40 text-amber-300 font-bold px-3 py-1.5 rounded-xl text-xs hover:bg-amber-400 hover:text-slate-950 transition-all shrink-0"
              >
                Latihan →
              </button>
            </div>

            {/* Step 3: ASSESSMENT STAGE */}
            <div className="bg-[#092218] border border-emerald-500/30 rounded-2xl p-3 flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">
                  Tahap 3: Assessment
                </span>
                <h4 className="text-xs font-bold text-amber-100">{unit.assessmentTitle}</h4>
                <p className="text-[10px] text-slate-300">Ujian evaluasi kelulusan unit (Minimal Score 80%).</p>
              </div>

              <button
                onClick={() => onOpenSkillModule && onOpenSkillModule('reading')}
                className="bg-emerald-500 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs hover:brightness-110 transition-all shrink-0"
              >
                Ujian Unit
              </button>
            </div>

            {/* Step 4: MASTERY BADGE UNLOCKED */}
            <div className="bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-emerald-500/20 border border-amber-400/40 rounded-2xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-amber-300 font-bold uppercase block">
                    Tahap 4: Mastery Status
                  </span>
                  <div className="text-xs font-black text-amber-100">{unit.masteryBadge}</div>
                </div>
              </div>

              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/30">
                Lulus Badge ✓
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. LESSON ENGINE COMPREHENSIVE 10-STEP MODAL */}
      {activeLessonModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-2 sm:p-4 flex items-center justify-center overflow-y-auto">
          <div className="w-full my-auto">
            <LessonEngineView
              user={user}
              lessonData={{
                lessonId: activeLessonModal.id,
                lessonTitle: `${activeLessonModal.number}: ${activeLessonModal.title}`,
                lessonTitleAr: activeLessonModal.titleAr,
                levelCode: selectedLevelCode,
                unitTitle: currentLevelData.units[0]?.title || 'Unit 01',
                xpReward: activeLessonModal.xpReward,
                introduction: {
                  objective: `Menguasai kosa kata & struktur "${activeLessonModal.title}" secara fasih sesuai kaidah Fusha.`,
                  overview: `Dalam pelajaran ini, Anda mempelajari frasa "${activeLessonModal.arabicPhrase}" (${activeLessonModal.meaning}) beserta latihan 10 tahap.`,
                  keyTakeaway: `Pengucapan makhraj yang benar pada "${activeLessonModal.phonetic}" membantu pemahaman native speaker.`
                },
                vocabulary: [
                  {
                    ar: activeLessonModal.arabicPhrase,
                    phonetic: activeLessonModal.phonetic,
                    id: activeLessonModal.meaning,
                    category: 'Mufradat Utama',
                    example: `${activeLessonModal.arabicPhrase} يَا أَخِي`
                  },
                  {
                    ar: 'مَرْحَبًا',
                    phonetic: 'Marhaban',
                    id: 'Halo / Selamat datang',
                    category: 'Sapaan Fusha',
                    example: 'مَرْحَبًا بِكُمْ'
                  }
                ],
                explanation: {
                  grammarTitle: `Kaidah Penggunaan ${activeLessonModal.title}`,
                  ruleDetail: `Ungkapan "${activeLessonModal.arabicPhrase}" digunakan dalam situasi formal maupun sehari-hari.`,
                  tips: 'Tekankan Harakat panjang (Madd) 2 harakat secara tepat.'
                },
                examples: [
                  {
                    ar: activeLessonModal.arabicPhrase,
                    phonetic: activeLessonModal.phonetic,
                    id: activeLessonModal.meaning,
                    breakdown: [
                      { wordAr: activeLessonModal.arabicPhrase.split(' ')[0] || 'الكلمة', wordId: 'Kata 1' },
                      { wordAr: activeLessonModal.arabicPhrase.split(' ')[1] || 'الأولى', wordId: 'Kata 2' }
                    ]
                  }
                ],
                listening: {
                  audioTextAr: activeLessonModal.arabicPhrase,
                  phonetic: activeLessonModal.phonetic,
                  question: `Apa arti frasa "${activeLessonModal.arabicPhrase}" yang didengar?`,
                  options: [
                    activeLessonModal.meaning,
                    'Sampai jumpa esok hari',
                    'Terima kasih banyak',
                    'Berapa harganya'
                  ],
                  correctIndex: 0
                },
                speaking: {
                  targetAr: activeLessonModal.arabicPhrase,
                  phonetic: activeLessonModal.phonetic,
                  id: activeLessonModal.meaning,
                  makhrajTip: 'Perhatikan artikulasi huruf Alif & Ha pada awal frasa.'
                },
                reading: {
                  passageAr: `${activeLessonModal.arabicPhrase}. هَذَا دَرْسٌ مُفِيدٌ جِدًّا.`,
                  passagePhonetic: `${activeLessonModal.phonetic}. Hadza darsun mufidun jiddan.`,
                  translationId: `${activeLessonModal.meaning}. Ini adalah pelajaran yang sangat bermanfaat.`,
                  comprehensionQuestion: 'Bagaimana sifat pelajaran tersebut menurut bacaan di atas?',
                  options: ['Sangat bermanfaat (مُفِيدٌ جِدًّا)', 'Sangat sulit', 'Membosankan', 'Terlalu singkat'],
                  correctIndex: 0
                },
                writing: {
                  prompt: 'Susun kembali kata-kata acak berikut menjadi kalimat yang benar:',
                  targetSentenceAr: activeLessonModal.arabicPhrase,
                  scrambledWords: activeLessonModal.arabicPhrase.split(' ').reverse()
                },
                quiz: activeLessonModal.practiceQuestions.map((q) => ({
                  question: q.question,
                  options: q.options,
                  correctIndex: q.correctIndex
                }))
              }}
              onCompleteLesson={(lessonId, earnedXp) => {
                if (!completedLessonIds.includes(lessonId)) {
                  const nextCompleted = [...completedLessonIds, lessonId];
                  setCompletedLessonIds(nextCompleted);
                  if (onUpdateUserProgress) {
                    onUpdateUserProgress(lessonId, earnedXp);
                  }
                }
                setActiveLessonModal(null);
              }}
              onClose={() => setActiveLessonModal(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
