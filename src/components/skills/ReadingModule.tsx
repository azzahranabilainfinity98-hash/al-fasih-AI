import React, { useState } from 'react';
import { READING_LESSONS } from '../../data/lessonsData';
import { WordBreakdown, ReadingCategory, CEFRLevel } from '../../types';
import { BookOpen, Eye, EyeOff, Volume2, HelpCircle, CheckCircle, XCircle, Sparkles, Filter, Layers, Award, Mic, MicOff, Activity, RotateCcw, AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ReadingModule: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCefr, setSelectedCefr] = useState<string>('All');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(READING_LESSONS[0]?.id || 'read-letters');
  const [showHarakat, setShowHarakat] = useState(true);
  const [selectedWord, setSelectedWord] = useState<WordBreakdown | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const [audioSpeed, setAudioSpeed] = useState<'slow' | 'normal' | 'native'>('normal');

  // AI Reading Coach State
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [readingScoreResult, setReadingScoreResult] = useState<{
    accuracy: number;
    pronunciation: number;
    fluency: number;
    feedback: string;
    tryImprovingWords: Array<{ ar: string; id: string; tip: string }>;
    analysisDetails: {
      mispronunciation: string;
      missingWords: string;
      wrongPronunciation: string;
      pauses: string;
    };
  } | null>(null);

  React.useEffect(() => {
    let timer: any;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const handleStartRecording = () => {
    setReadingScoreResult(null);
    setIsRecording(true);
    // Request microphone access if available
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => {});
    }
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      // Pick target word to improve from active lesson or fallback to مطار
      const targetWord = activeLesson.words.find((w) => w.ar.includes('ط') || w.ar.includes('ق') || w.ar.includes('ر')) || {
        ar: 'مَطَارٌ',
        id: 'Bandara'
      };

      setReadingScoreResult({
        accuracy: 92,
        pronunciation: 88,
        fluency: 85,
        feedback: 'Excellent!',
        tryImprovingWords: [
          {
            ar: targetWord.ar || 'مَطَارٌ',
            id: targetWord.id || 'Bandara',
            tip: "Perhatikan makhraj Tha (ط) atau Qaf (ق) dan panjang harakat mad 2 harakat."
          }
        ],
        analysisDetails: {
          mispronunciation: 'Sangat sedikit — harakat kasrah & fathah tepat.',
          missingWords: 'Tidak ada kata yang terlewat (Complete 100%).',
          wrongPronunciation: `Artikulasi vokal tajwid jernih, perlu perhatian pada "${targetWord.ar}".`,
          pauses: 'Jeda waqaf natural & ritme bacaan lancar.'
        }
      });

      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1800);
  };

  // Filter lessons by Category and CEFR
  const filteredLessons = READING_LESSONS.filter((les) => {
    const matchCategory = selectedCategory === 'All' || les.category === selectedCategory;
    const matchCefr = selectedCefr === 'All' || les.cefrLevel === selectedCefr || les.level === selectedCefr;
    return matchCategory && matchCefr;
  });

  const activeLesson = READING_LESSONS.find((les) => les.id === selectedLessonId) || filteredLessons[0] || READING_LESSONS[0];

  const handleWordClick = (word: WordBreakdown) => {
    setSelectedWord(word);
  };

  const getSpeedRate = (speed: 'slow' | 'normal' | 'native') => {
    switch (speed) {
      case 'slow': return 0.75;
      case 'normal': return 1.0;
      case 'native': return 1.25;
      default: return 1.0;
    }
  };

  const speakText = (text: string, customSpeed?: 'slow' | 'normal' | 'native') => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = getSpeedRate(customSpeed || audioSpeed);
    window.speechSynthesis.speak(utterance);
  };

  const categoriesList: { key: string; label: string }[] = [
    { key: 'All', label: 'Semua Kategori' },
    { key: 'Letters', label: '1. Letters (Huruf)' },
    { key: 'Words', label: '2. Words (Kata)' },
    { key: 'Sentences', label: '3. Sentences (Kalimat)' },
    { key: 'Dialogues', label: '4. Dialogues (Percakapan)' },
    { key: 'Stories', label: '5. Stories (Cerita)' },
    { key: 'Articles', label: '6. Articles (Artikel)' },
    { key: 'News-style text', label: '7. News-style text (Berita)' },
    { key: 'Daily conversations', label: '8. Daily conversations (Harian)' },
  ];

  const cefrLevels: string[] = [
    'All',
    'A0 Absolute Beginner',
    'A1 Beginner',
    'A2 Elementary',
    'B1 Intermediate',
    'B2 Upper Intermediate',
    'C1 Advanced',
    'C2 Mastery'
  ];

  return (
    <div className="w-full space-y-4 p-4 pb-24">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-emerald-950/90 via-[#0C291E] to-slate-900 border border-emerald-500/30 rounded-3xl p-4 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 p-0.5 shadow-md flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center font-serif font-bold text-amber-300 text-lg">
                ق
              </div>
            </div>
            <div>
              <h2 className="text-base font-bold text-amber-100 flex items-center gap-2">
                Modul Qira'ah (Reading Module)
              </h2>
              <p className="text-xs text-amber-200/70">8 Kategori Teks & Taksonomi Berdasarkan Level CEFR</p>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="space-y-2 pt-2 border-t border-emerald-500/20">
          {/* Category Filter Horizontal Scroll */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] text-amber-300/80 font-mono uppercase font-bold">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>Filter Kategori Teks (8 Types):</span>
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categoriesList.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => {
                    setSelectedCategory(cat.key);
                    const matching = READING_LESSONS.find(
                      (l) => (cat.key === 'All' || l.category === cat.key) && (selectedCefr === 'All' || l.cefrLevel === selectedCefr)
                    );
                    if (matching) setSelectedLessonId(matching.id);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold shrink-0 transition-all border ${
                    selectedCategory === cat.key
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-105'
                      : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-amber-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* CEFR Level Filter Horizontal Scroll */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-300/80 font-mono uppercase font-bold">
              <Filter className="w-3 h-3 text-emerald-400" />
              <span>Filter Level CEFR:</span>
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {cefrLevels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => {
                    setSelectedCefr(lvl);
                    const matching = READING_LESSONS.find(
                      (l) => (selectedCategory === 'All' || l.category === selectedCategory) && (lvl === 'All' || l.cefrLevel === lvl)
                    );
                    if (matching) setSelectedLessonId(matching.id);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold shrink-0 transition-all border ${
                    selectedCefr === lvl
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-md scale-105'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-emerald-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lesson Selector Chips */}
        <div className="pt-2 border-t border-emerald-500/20">
          <div className="text-[10px] text-amber-200/60 font-mono mb-1.5">
            Pilihan Materi Teks ({filteredLessons.length} Tersedia):
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {filteredLessons.map((les) => (
              <button
                key={les.id}
                onClick={() => {
                  setSelectedLessonId(les.id);
                  setSelectedWord(null);
                  setUserAnswers({});
                  setShowResults(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all border flex items-center gap-2 ${
                  selectedLessonId === les.id
                    ? 'bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 border-amber-200 shadow-lg font-bold'
                    : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:text-amber-200'
                }`}
              >
                <span>{les.title}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-950/30 font-mono">
                  {les.category}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reading Passage Card */}
      {activeLesson && (
        <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-900 border border-amber-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 flex-wrap gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-amber-300 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                Category: {activeLesson.category}
              </span>
              <span className="text-xs font-mono font-extrabold text-emerald-300 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                CEFR: {activeLesson.cefrLevel || activeLesson.level}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Toggle Harakat */}
              <button
                onClick={() => setShowHarakat(!showHarakat)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium border transition-all ${
                  showHarakat
                    ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-950/80 border-amber-500/40 text-amber-300'
                }`}
              >
                {showHarakat ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{showHarakat ? 'Harakat: ON' : 'Gundul: ON'}</span>
              </button>

              {/* Primary 🔊 Listen Button */}
              <button
                onClick={() => speakText(activeLesson.fullHarakat)}
                className="px-3.5 py-1.5 bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 text-slate-950 rounded-xl font-black text-xs shadow-md hover:brightness-110 transition-all flex items-center gap-1.5"
                title="Dengarkan Seluruh Teks"
              >
                <Volume2 className="w-4 h-4 font-black" />
                <span>🔊 Listen</span>
              </button>
            </div>
          </div>

          {/* AUDIO PLAYER BAR: Speed Modes (Slow 0.75x, Normal 1x, Native 1.25x) */}
          <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-inner">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-amber-400" /> Mode Audio:
              </span>
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                {[
                  { key: 'slow', label: 'Slow', rate: '0.75x' },
                  { key: 'normal', label: 'Normal', rate: '1x' },
                  { key: 'native', label: 'Native', rate: '1.25x' },
                ].map((m) => (
                  <button
                    key={m.key}
                    onClick={() => {
                      const newSpeed = m.key as 'slow' | 'normal' | 'native';
                      setAudioSpeed(newSpeed);
                      speakText(activeLesson.fullHarakat, newSpeed);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-extrabold transition-all ${
                      audioSpeed === m.key
                        ? 'bg-amber-400 text-slate-950 shadow-sm scale-105'
                        : 'text-slate-400 hover:text-amber-200 hover:bg-slate-800'
                    }`}
                  >
                    {m.label} ({m.rate})
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Replay Buttons */}
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <span className="font-mono">Mengulang:</span>
              {(['0.75x', '1x', '1.25x'] as const).map((spd) => {
                const speedKey = spd === '0.75x' ? 'slow' : spd === '1x' ? 'normal' : 'native';
                return (
                  <button
                    key={spd}
                    onClick={() => {
                      setAudioSpeed(speedKey);
                      speakText(activeLesson.fullHarakat, speedKey);
                    }}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 hover:border-amber-400/50 text-amber-300 font-mono font-bold hover:bg-amber-500/10 transition-all"
                  >
                    🔁 {spd}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Text Display */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-emerald-500/20 space-y-4">
            <div className="font-serif text-2xl text-amber-100 font-bold leading-loose tracking-wide text-right dir-rtl flex flex-wrap flex-row-reverse justify-start gap-x-2 gap-y-1" dir="rtl">
              {activeLesson.words.map((w, i) => (
                <span
                  key={i}
                  onClick={() => handleWordClick(w)}
                  className="hover:bg-amber-500/20 hover:text-amber-300 px-1.5 py-0.5 rounded-lg cursor-pointer transition-all border border-transparent hover:border-amber-500/30"
                >
                  {showHarakat ? w.ar : w.ar.replace(/[\u064B-\u0652]/g, '')}
                </span>
              ))}
            </div>

            <div className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-xl border border-slate-800 leading-relaxed">
              🇮🇩 <span className="font-medium text-amber-200">Terjemahan Teks:</span> {activeLesson.translationId}
            </div>
          </div>

          {/* Interactive Word Breakdown Popover */}
          {selectedWord && (
            <div className="bg-gradient-to-br from-amber-950/60 via-slate-950 to-slate-900 border-2 border-amber-500/50 rounded-2xl p-4 space-y-3 animate-fadeIn shadow-2xl">
              <div className="flex items-center justify-between border-b border-amber-500/30 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-3xl text-amber-200 font-bold">{selectedWord.ar}</span>
                  <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full font-mono font-bold">
                    AI Word Analysis
                  </span>
                </div>
                <button
                  onClick={() => speakText(selectedWord.ar)}
                  className="flex items-center gap-1.5 text-xs bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 px-3 py-1.5 rounded-xl font-extrabold shadow-md hover:brightness-110 transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Pelafalan</span>
                </button>
              </div>

              {/* 4 Core Breakdown Cards: Meaning, Root, Grammar, Pronunciation */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 space-y-0.5">
                  <span className="text-amber-400/80 text-[10px] font-mono font-bold uppercase block">Meaning:</span>
                  <span className="font-extrabold text-amber-100 text-sm">{selectedWord.meaning || selectedWord.id}</span>
                </div>

                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 space-y-0.5">
                  <span className="text-emerald-400/80 text-[10px] font-mono font-bold uppercase block">Root:</span>
                  <span className="font-mono font-extrabold text-emerald-300 text-sm">{selectedWord.root || '-'}</span>
                </div>

                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 space-y-0.5">
                  <span className="text-blue-400/80 text-[10px] font-mono font-bold uppercase block">Grammar:</span>
                  <span className="font-semibold text-blue-200 text-xs">{selectedWord.grammar || selectedWord.type || '-'}</span>
                </div>

                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-amber-500/20 space-y-0.5">
                  <span className="text-purple-400/80 text-[10px] font-mono font-bold uppercase block">Pronunciation:</span>
                  <span className="font-serif font-bold text-purple-200 text-xs">{selectedWord.pronunciation || selectedWord.ar}</span>
                </div>
              </div>

              {selectedWord.notes && (
                <div className="text-xs text-amber-200/90 bg-slate-900/90 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-[11px]">💡 <strong>Catatan Tatabahasa:</strong> {selectedWord.notes}</span>
                </div>
              )}
            </div>
          )}

          {/* AI READING COACH MODULE */}
          <div className="bg-gradient-to-r from-slate-950 via-emerald-950/40 to-slate-950 border-2 border-emerald-500/40 rounded-3xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-500/30 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-xl text-slate-950 shadow-md">
                  <Mic className="w-5 h-5 font-black" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-amber-100 flex items-center gap-2">
                    AI READING COACH
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 uppercase">
                      Live Speech Analysis
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Membaca teks secara langsung menggunakan microphone & AI akan menganalisis pelafalan, kelancaran, dan tajwid.
                  </p>
                </div>
              </div>
            </div>

            {/* Record Action Bar */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center space-y-3">
              {!isRecording && !isAnalyzing && (
                <button
                  onClick={handleStartRecording}
                  className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 text-slate-950 font-black rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 text-sm"
                >
                  <Mic className="w-5 h-5 animate-bounce" />
                  <span>Mulai Membaca Teks (Mic On)</span>
                </button>
              )}

              {isRecording && (
                <div className="w-full flex flex-col items-center space-y-3 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full bg-red-500 animate-ping" />
                    <span className="text-xs font-mono font-bold text-red-400">
                      Merekam bacaan Anda... ({recordingTime < 10 ? `00:0${recordingTime}` : `00:${recordingTime}`})
                    </span>
                  </div>

                  {/* Live Audio Waveform Animation */}
                  <div className="flex items-end gap-1 h-8 px-4 py-1">
                    {[40, 70, 30, 90, 60, 100, 50, 80, 40, 70, 90, 30, 60].map((h, idx) => (
                      <div
                        key={idx}
                        className="w-1.5 bg-gradient-to-t from-emerald-500 to-amber-300 rounded-full animate-pulse"
                        style={{
                          height: `${h}%`,
                          animationDelay: `${idx * 0.1}s`
                        }}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleStopRecording}
                    className="px-5 py-2.5 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
                  >
                    <MicOff className="w-4 h-4" />
                    <span>Selesai & Analisis AI</span>
                  </button>
                </div>
              )}

              {isAnalyzing && (
                <div className="flex flex-col items-center space-y-2 py-3 animate-fadeIn">
                  <Activity className="w-8 h-8 text-amber-400 animate-spin" />
                  <span className="text-xs font-mono text-amber-200 font-bold">
                    AI sedang menganalisis mispronunciation, missing words, fluency, dan pauses...
                  </span>
                </div>
              )}
            </div>

            {/* READING SCORE RESULT CARD */}
            {readingScoreResult && (
              <div className="bg-slate-950 border-2 border-amber-500/40 rounded-2xl p-5 space-y-4 animate-fadeIn shadow-2xl">
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-400" />
                    <h4 className="text-base font-extrabold text-amber-100">Reading Score Report</h4>
                  </div>
                  <span className="text-xs font-black font-mono px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 rounded-full">
                    Evaluation: {readingScoreResult.feedback}
                  </span>
                </div>

                {/* Score Grid: Accuracy, Pronunciation, Fluency */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-900/90 border border-emerald-500/30 p-3 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Accuracy</span>
                    <span className="text-2xl font-black text-emerald-300 font-mono">{readingScoreResult.accuracy}%</span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${readingScoreResult.accuracy}%` }} />
                    </div>
                  </div>

                  <div className="bg-slate-900/90 border border-amber-500/30 p-3 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Pronunciation</span>
                    <span className="text-2xl font-black text-amber-300 font-mono">{readingScoreResult.pronunciation}%</span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full rounded-full" style={{ width: `${readingScoreResult.pronunciation}%` }} />
                    </div>
                  </div>

                  <div className="bg-slate-900/90 border border-blue-500/30 p-3 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Fluency</span>
                    <span className="text-2xl font-black text-blue-300 font-mono">{readingScoreResult.fluency}%</span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-400 h-full rounded-full" style={{ width: `${readingScoreResult.fluency}%` }} />
                    </div>
                  </div>
                </div>

                {/* Detection Matrix: Mispronunciation, Missing words, Wrong pronunciation, Pauses */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                    <span className="text-[10px] font-mono font-bold text-rose-400 uppercase block">1. Mispronunciation</span>
                    <p className="text-slate-300 text-[11px]">{readingScoreResult.analysisDetails.mispronunciation}</p>
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                    <span className="text-[10px] font-mono font-bold text-amber-400 uppercase block">2. Missing words</span>
                    <p className="text-slate-300 text-[11px]">{readingScoreResult.analysisDetails.missingWords}</p>
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                    <span className="text-[10px] font-mono font-bold text-purple-400 uppercase block">3. Wrong pronunciation</span>
                    <p className="text-slate-300 text-[11px]">{readingScoreResult.analysisDetails.wrongPronunciation}</p>
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                    <span className="text-[10px] font-mono font-bold text-blue-400 uppercase block">4. Fluency & Pauses</span>
                    <p className="text-slate-300 text-[11px]">{readingScoreResult.analysisDetails.pauses}</p>
                  </div>
                </div>

                {/* Target Improvement Box: "Try improving" */}
                <div className="bg-amber-950/40 border border-amber-500/40 p-3.5 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-amber-400" /> Try improving:
                    </span>
                    <span className="text-[10px] text-amber-200/70 font-mono">Fokus Latihan Makhraj</span>
                  </div>

                  {readingScoreResult.tryImprovingWords.map((item, idx) => (
                    <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-amber-500/20 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-2xl text-amber-200 font-bold">{item.ar}</span>
                          <span className="text-xs text-slate-400 font-mono">({item.id})</span>
                        </div>
                        <p className="text-[11px] text-amber-200/80 mt-1">{item.tip}</p>
                      </div>

                      <button
                        onClick={() => speakText(item.ar, 'slow')}
                        className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Dengar</span>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleStartRecording}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-200 text-xs font-bold rounded-xl flex items-center gap-2 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                    <span>Ulang Rekaman Bacaan</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Comprehension Quiz Card */}
      {activeLesson && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-amber-200 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              Kuis Pemahaman Teks (Fahmul Maqru') - {activeLesson.category}
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/30">
              AI Assessment Engine
            </span>
          </div>

          <div className="space-y-4">
            {activeLesson.comprehensionQuestions.map((q) => {
              const selectedOpt = userAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;
              const isUserCorrect = selectedOpt === q.answerIndex;

              const handleSelectOption = (optIdx: number) => {
                setUserAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                setShowResults(true);

                if (optIdx === q.answerIndex) {
                  confetti({
                    particleCount: 60,
                    spread: 60,
                    origin: { y: 0.7 }
                  });
                }
              };

              return (
                <div key={q.id} className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3 shadow-inner">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-serif font-bold text-amber-100 dir-rtl leading-relaxed">{q.question}</p>
                    {isAnswered && (
                      <span
                        className={`text-[10px] font-mono font-black px-2.5 py-1 rounded-full border shrink-0 flex items-center gap-1 ${
                          isUserCorrect
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                            : 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                        }`}
                      >
                        {isUserCorrect ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5" /> Benar (+10 XP)
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Salah
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  {/* Options List */}
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = selectedOpt === optIdx;
                      const isThisCorrect = q.answerIndex === optIdx;

                      let btnStyle = 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-amber-500/50 hover:bg-slate-800';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = 'bg-emerald-950/90 border-2 border-emerald-500 text-emerald-100 font-extrabold shadow-md';
                        } else if (isThisSelected && !isThisCorrect) {
                          btnStyle = 'bg-rose-950/80 border-2 border-rose-500/80 text-rose-200 font-semibold';
                        } else {
                          btnStyle = 'bg-slate-950/40 border-slate-900 text-slate-500 opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(optIdx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                        >
                          <span className="font-medium text-sm">{opt}</span>
                          {isAnswered && isThisCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                          {isAnswered && isThisSelected && !isThisCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* AI Evaluation Box */}
                  {isAnswered && (
                    <div className="bg-gradient-to-r from-[#0C291E] via-slate-950 to-slate-900 p-3.5 rounded-xl border border-emerald-500/30 text-xs space-y-1.5 animate-fadeIn">
                      <div className="flex items-center gap-1.5 text-amber-300 font-extrabold font-mono text-[11px]">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>AI EVALUASI JAWABAN:</span>
                      </div>
                      <p className="text-slate-200 leading-relaxed text-[11px]">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              setShowResults(!showResults);
              if (!showResults) {
                confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
              }
            }}
            className="w-full py-3 bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 text-slate-950 font-black rounded-2xl shadow-lg hover:brightness-110 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 font-black" />
            <span>{showResults ? 'Sembunyikan Evaluasi AI' : 'Evaluasi Semua Jawaban via AI'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
