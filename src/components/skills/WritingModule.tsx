import React, { useState, useRef, useEffect } from 'react';
import {
  WRITING_LESSONS,
  FILL_BLANK_EXERCISES,
  TRANSLATION_EXERCISES,
  SENTENCE_BUILDING_EXERCISES,
  FREE_WRITING_PROMPTS
} from '../../data/lessonsData';
import { WritingExerciseMode } from '../../types';
import {
  PenTool,
  Sparkles,
  Eraser,
  CheckCircle2,
  Keyboard,
  FileText,
  Layers,
  HelpCircle,
  RotateCcw,
  Languages,
  Check,
  XCircle,
  Zap,
  Send,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Reusable AI Writing Correction Card Component
const AiCorrectionCard: React.FC<{ result: any }> = ({ result }) => {
  if (!result) return null;

  const originalText = result.original || result.writtenArabicText || "أنا ذهب السوق أمس";
  const correctedText = result.corrected || result.correctedArabic || "ذَهَبْتُ إِلَى السُّوقِ أَمْسِ.";
  const wrongPart = result.wrongPart || "أنا ذهب";
  const rightPart = result.rightPart || "ذَهَبْتُ";
  const explanation = result.explanation || "Karena subjeknya \"saya\", kata kerja harus menggunakan bentuk orang pertama (fi'il maadhi dhamir Ana = ذَهَبْتُ). Serta penambahan huruf jar 'إِلَى' sebelum kata 'السوق'.";

  return (
    <div className="bg-slate-950 border-2 border-amber-500/40 rounded-3xl p-5 space-y-4 animate-fadeIn shadow-2xl">
      <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-xl text-slate-950 font-black shadow-md">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-black text-amber-100 uppercase tracking-wide flex items-center gap-2">
              AI WRITING CORRECTION
            </h3>
            <p className="text-[11px] text-slate-300">Analisis koreksi penulisan & penjelasan tata bahasa dalam Bahasa Indonesia</p>
          </div>
        </div>
        <span className="text-xs font-black font-mono px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full">
          Nilai: {result.score || 85}/100
        </span>
      </div>

      {/* Original vs Corrected Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-right" dir="rtl">
        {/* Original */}
        <div className="bg-rose-950/40 border border-rose-500/30 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] font-mono font-bold text-rose-400 uppercase block text-left" dir="ltr">
            Original (Tulisan Asli)
          </span>
          <p className="font-serif text-2xl text-rose-200 font-bold">{originalText}</p>
        </div>

        {/* Corrected */}
        <div className="bg-emerald-950/40 border border-emerald-500/30 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase block text-left" dir="ltr">
            Corrected (Koreksi AI)
          </span>
          <p className="font-serif text-2xl text-emerald-300 font-bold">{correctedText}</p>
        </div>
      </div>

      {/* Explanation Box */}
      <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
        <div className="flex items-center gap-2 text-amber-300 font-bold">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>Explanation (Penjelasan Kesalahan):</span>
        </div>

        {/* Comparison ❌ and ✅ */}
        <div className="grid grid-cols-2 gap-3 my-1 font-serif text-xl font-bold text-center" dir="rtl">
          <div className="bg-rose-950/80 p-2.5 rounded-xl border border-rose-500/40 text-rose-300 flex items-center justify-center gap-2">
            <span className="text-xs text-rose-400 font-sans font-bold">❌</span>
            <span>{wrongPart}</span>
          </div>
          <div className="bg-emerald-950/80 p-2.5 rounded-xl border border-emerald-500/40 text-emerald-300 flex items-center justify-center gap-2">
            <span className="text-xs text-emerald-400 font-sans font-bold">✅</span>
            <span>{rightPart}</span>
          </div>
        </div>

        <p className="text-slate-200 leading-relaxed text-xs pt-1">
          {explanation}
        </p>

        {result.grammarBreakdown && (
          <p className="text-[11px] text-amber-200/80 bg-amber-950/40 p-2.5 rounded-xl border border-amber-500/20">
            💡 <strong>I'rab & Struktur:</strong> {result.grammarBreakdown}
          </p>
        )}
      </div>
    </div>
  );
};

export const WritingModule: React.FC = () => {
  // Main Mode Switcher: copy, fill-blanks, translation, sentence-building, free-writing
  const [activeMode, setActiveMode] = useState<WritingExerciseMode>('copy');

  // Shared Virtual Harakat Keyboard Keys
  const harakatKeys = ['َ', 'ُ', 'ِ', 'ً', 'ٌ', 'ٍ', 'ْ', 'ّ'];

  // ==========================================
  // 1. COPY WRITING STATE (Menyalin Teks Arab)
  // ==========================================
  const [selectedCopyIndex, setSelectedCopyIndex] = useState(0);
  const [copyTypedText, setCopyTypedText] = useState('');
  const [copyEvalResult, setCopyEvalResult] = useState<any>(null);
  const [isCopyEvaluating, setIsCopyEvaluating] = useState(false);

  // Canvas Drawing State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const currentCopyLesson = WRITING_LESSONS[selectedCopyIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#FBBF24'; // Amber Gold ink
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [selectedCopyIndex, activeMode]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleCopyKeyboardClick = (char: string) => {
    setCopyTypedText(prev => prev + char);
  };

  const handleEvaluateCopy = async () => {
    const textToCheck = copyTypedText || currentCopyLesson.targetArabic;
    setIsCopyEvaluating(true);

    try {
      const res = await fetch('/api/writing-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          writtenArabicText: textToCheck,
          promptInstruction: `Menyalin teks Arab: ${currentCopyLesson.title}`
        })
      });

      const data = await res.json();
      setCopyEvalResult(data);

      if (data.isCorrect || data.score >= 80) {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsCopyEvaluating(false);
    }
  };

  // ==========================================
  // 2. FILL BLANKS STATE (Mengisi Kata)
  // ==========================================
  const [selectedFillIndex, setSelectedFillIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [fillSubmitted, setFillSubmitted] = useState(false);

  const currentFillExercise = FILL_BLANK_EXERCISES[selectedFillIndex];

  const handleSelectFillOption = (opt: string) => {
    if (fillSubmitted) return;
    setSelectedOption(opt);
  };

  const handleCheckFillBlank = () => {
    if (!selectedOption) return;
    setFillSubmitted(true);

    if (selectedOption === currentFillExercise.correctWord) {
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleResetFillBlank = () => {
    setSelectedOption(null);
    setFillSubmitted(false);
  };

  // ==========================================
  // 3. TRANSLATION STATE (Indonesia -> Arabic)
  // ==========================================
  const [selectedTransIndex, setSelectedTransIndex] = useState(0);
  const [transInputText, setTransInputText] = useState('');
  const [transResult, setTransResult] = useState<any>(null);
  const [isTransEvaluating, setIsTransEvaluating] = useState(false);

  const currentTransExercise = TRANSLATION_EXERCISES[selectedTransIndex];

  const handleTransKeyboardClick = (char: string) => {
    setTransInputText(prev => prev + char);
  };

  const handleEvaluateTranslation = async () => {
    if (!transInputText.trim()) return;
    setIsTransEvaluating(true);

    try {
      const res = await fetch('/api/writing-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          writtenArabicText: transInputText,
          promptInstruction: `Terjemahkan dari Indonesia ke Arab: "${currentTransExercise.indonesianPrompt}". Jawaban referensi: ${currentTransExercise.targetArabic}`
        })
      });

      const data = await res.json();
      setTransResult(data);

      if (data.isCorrect || data.score >= 80) {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsTransEvaluating(false);
    }
  };

  // ==========================================
  // 4. SENTENCE BUILDING STATE (Menyusun Kata)
  // ==========================================
  const [selectedSentenceIndex, setSelectedSentenceIndex] = useState(0);
  const currentSentenceExercise = SENTENCE_BUILDING_EXERCISES[selectedSentenceIndex];

  const [assembledWords, setAssembledWords] = useState<string[]>([]);
  const [availableBank, setAvailableBank] = useState<string[]>(currentSentenceExercise.scrambledWords);
  const [sentenceSubmitted, setSentenceSubmitted] = useState(false);
  const [isSentenceCorrect, setIsSentenceCorrect] = useState<boolean | null>(null);

  // Sync bank when changing sentence exercise index
  useEffect(() => {
    setAssembledWords([]);
    setAvailableBank(currentSentenceExercise.scrambledWords);
    setSentenceSubmitted(false);
    setIsSentenceCorrect(null);
  }, [selectedSentenceIndex]);

  const handleAddWordToAssembly = (word: string, indexInBank: number) => {
    if (sentenceSubmitted) return;
    setAssembledWords(prev => [...prev, word]);
    setAvailableBank(prev => prev.filter((_, idx) => idx !== indexInBank));
  };

  const handleRemoveWordFromAssembly = (word: string, indexInAssembly: number) => {
    if (sentenceSubmitted) return;
    setAssembledWords(prev => prev.filter((_, idx) => idx !== indexInAssembly));
    setAvailableBank(prev => [...prev, word]);
  };

  const handleCheckSentenceAssembly = () => {
    if (assembledWords.length === 0) return;
    setSentenceSubmitted(true);

    const userSentenceStr = assembledWords.join(' ').replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '');
    const correctSentenceStr = currentSentenceExercise.correctSequence.join(' ').replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '');

    const correct = userSentenceStr === correctSentenceStr;
    setIsSentenceCorrect(correct);

    if (correct) {
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleResetSentenceAssembly = () => {
    setAssembledWords([]);
    setAvailableBank(currentSentenceExercise.scrambledWords);
    setSentenceSubmitted(false);
    setIsSentenceCorrect(null);
  };

  // ==========================================
  // 5. FREE WRITING STATE (Menulis Bebas)
  // ==========================================
  const [selectedFreeIndex, setSelectedFreeIndex] = useState(0);
  const [freeWritingText, setFreeWritingText] = useState('');
  const [freeResult, setFreeResult] = useState<any>(null);
  const [isFreeEvaluating, setIsFreeEvaluating] = useState(false);

  const currentFreePrompt = FREE_WRITING_PROMPTS[selectedFreeIndex];

  const handleFreeKeyboardClick = (char: string) => {
    setFreeWritingText(prev => prev + char);
  };

  const handleAppendKeyword = (kw: string) => {
    setFreeWritingText(prev => (prev ? `${prev} ${kw}` : kw));
  };

  const handleEvaluateFreeWriting = async () => {
    if (!freeWritingText.trim()) return;
    setIsFreeEvaluating(true);

    try {
      const res = await fetch('/api/writing-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          writtenArabicText: freeWritingText,
          promptInstruction: `Menulis Bebas Bahasa Arab. Topik: ${currentFreePrompt.title} - ${currentFreePrompt.description}`
        })
      });

      const data = await res.json();
      setFreeResult(data);

      confetti({ particleCount: 75, spread: 75, origin: { y: 0.6 } });
    } catch (e) {
      console.error(e);
    } finally {
      setIsFreeEvaluating(false);
    }
  };

  return (
    <div className="w-full space-y-5 p-4 pb-28">
      {/* Top Banner & Module Header */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0B251C] to-slate-950 border border-emerald-500/30 rounded-3xl p-4 shadow-2xl space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-300 to-emerald-500 p-0.5 shadow-lg flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center font-serif font-black text-amber-300 text-xl">
              ك
            </div>
          </div>
          <div>
            <h2 className="text-base font-extrabold text-amber-100 flex items-center gap-2">
              Modul Kitabah (Writing Skills)
              <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full uppercase">
                5 Modal Latihan Interaktif
              </span>
            </h2>
            <p className="text-xs text-amber-200/70">
              Menyalin, mengisi kata, penerjemahan, menyusun kalimat, & menulis bebas dengan AI Writing Coach.
            </p>
          </div>
        </div>

        {/* EXERCISE MODE TABS */}
        <div className="grid grid-cols-5 gap-1.5 pt-1">
          <button
            onClick={() => setActiveMode('copy')}
            className={`py-2 px-1 rounded-2xl text-[11px] font-bold transition-all flex flex-col items-center justify-center gap-1 border ${
              activeMode === 'copy'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg scale-[1.02]'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-amber-200'
            }`}
          >
            <PenTool className="w-4 h-4 shrink-0" />
            <span className="leading-tight text-center">Copy Writing</span>
          </button>

          <button
            onClick={() => setActiveMode('fill-blanks')}
            className={`py-2 px-1 rounded-2xl text-[11px] font-bold transition-all flex flex-col items-center justify-center gap-1 border ${
              activeMode === 'fill-blanks'
                ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-lg scale-[1.02]'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-emerald-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span className="leading-tight text-center">Fill Blanks</span>
          </button>

          <button
            onClick={() => setActiveMode('translation')}
            className={`py-2 px-1 rounded-2xl text-[11px] font-bold transition-all flex flex-col items-center justify-center gap-1 border ${
              activeMode === 'translation'
                ? 'bg-blue-400 text-slate-950 border-blue-300 shadow-lg scale-[1.02]'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-blue-200'
            }`}
          >
            <Languages className="w-4 h-4 shrink-0" />
            <span className="leading-tight text-center">Translation</span>
          </button>

          <button
            onClick={() => setActiveMode('sentence-building')}
            className={`py-2 px-1 rounded-2xl text-[11px] font-bold transition-all flex flex-col items-center justify-center gap-1 border ${
              activeMode === 'sentence-building'
                ? 'bg-purple-400 text-slate-950 border-purple-300 shadow-lg scale-[1.02]'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-purple-200'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span className="leading-tight text-center">Sentence Build</span>
          </button>

          <button
            onClick={() => setActiveMode('free-writing')}
            className={`py-2 px-1 rounded-2xl text-[11px] font-bold transition-all flex flex-col items-center justify-center gap-1 border ${
              activeMode === 'free-writing'
                ? 'bg-rose-400 text-slate-950 border-rose-300 shadow-lg scale-[1.02]'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-rose-200'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="leading-tight text-center">Free Writing</span>
          </button>
        </div>
      </div>

      {/* =======================================================
          MODE 1: COPY WRITING (Menyalin Teks Arab)
      ======================================================= */}
      {activeMode === 'copy' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Lesson selector */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {WRITING_LESSONS.map((les, idx) => (
              <button
                key={les.id}
                onClick={() => {
                  setSelectedCopyIndex(idx);
                  setCopyTypedText('');
                  setCopyEvalResult(null);
                  clearCanvas();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedCopyIndex === idx
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-200'
                }`}
              >
                {les.title}
              </button>
            ))}
          </div>

          {/* Target Lesson Display */}
          <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-900 border border-amber-500/30 rounded-3xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
              <span className="text-xs font-bold text-amber-300">
                1. Target Menyalin Teks ({currentCopyLesson.category})
              </span>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-emerald-500/20 text-center space-y-1">
              <div className="font-serif text-3xl text-amber-200 font-bold tracking-widest">
                {currentCopyLesson.targetArabic}
              </div>
              <p className="text-xs text-slate-300 italic">"{currentCopyLesson.translation}"</p>
            </div>

            <div className="text-xs text-amber-200/80 bg-amber-950/30 p-3 rounded-xl border border-amber-500/20">
              💡 <strong>Tips Penulisan & Nahwu:</strong> {currentCopyLesson.grammarTip}
            </div>
          </div>

          {/* Interactive Tracing Canvas */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-amber-200 flex items-center gap-2">
                <PenTool className="w-4 h-4 text-amber-400" />
                Kanvas Coretan Stylus / Jari
              </h3>
              <button
                onClick={clearCanvas}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-red-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Hapus Kanvas</span>
              </button>
            </div>

            <div className="relative w-full h-44 bg-slate-950 rounded-2xl border-2 border-dashed border-amber-500/30 overflow-hidden flex items-center justify-center touch-none">
              <div className="absolute inset-0 flex items-center justify-center font-serif text-4xl text-slate-800/60 pointer-events-none font-bold select-none">
                {currentCopyLesson.targetArabic}
              </div>

              <canvas
                ref={canvasRef}
                width={380}
                height={170}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-full cursor-crosshair z-10"
              />
            </div>
          </div>

          {/* Typing Copy Verification Input */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 space-y-3 shadow-lg">
            <h3 className="text-xs font-bold text-amber-200 flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-amber-400" />
              Ketik / Salin Teks Arab di Bawah Ini
            </h3>

            <input
              type="text"
              value={copyTypedText}
              onChange={(e) => setCopyTypedText(e.target.value)}
              placeholder="Salin teks Arab di atas..."
              className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl px-4 py-3 text-xl font-serif text-amber-200 text-right dir-rtl focus:outline-none focus:border-amber-400"
              dir="rtl"
            />

            {/* Quick Harakat Key Buttons */}
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 block">Tombol Cepat Harakat:</span>
              <div className="grid grid-cols-8 gap-1">
                {harakatKeys.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => handleCopyKeyboardClick(h)}
                    className="py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 rounded-xl font-serif text-lg font-bold"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleEvaluateCopy}
              disabled={isCopyEvaluating}
              className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-600 text-slate-950 font-black rounded-2xl shadow-md hover:brightness-110 disabled:opacity-50 transition-all text-sm flex items-center justify-center gap-2"
            >
              {isCopyEvaluating ? <span className="animate-spin text-lg">⏳</span> : <Sparkles className="w-4 h-4" />}
              <span>{isCopyEvaluating ? 'Memeriksa AI...' : 'Evaluasi Ketelitian Salinan AI'}</span>
            </button>
          </div>

          {/* Copy Evaluation Result Card */}
          {copyEvalResult && <AiCorrectionCard result={copyEvalResult} />}
        </div>
      )}

      {/* =======================================================
          MODE 2: FILL BLANKS (Mengisi Kata)
      ======================================================= */}
      {activeMode === 'fill-blanks' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Exercise selector */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {FILL_BLANK_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                onClick={() => {
                  setSelectedFillIndex(idx);
                  handleResetFillBlank();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedFillIndex === idx
                    ? 'bg-emerald-400 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-200'
                }`}
              >
                Soal #{idx + 1}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-b from-[#0B2319] to-slate-950 border border-emerald-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
              <span className="text-xs font-extrabold text-emerald-300 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-400" />
                Latihan Mengisi Kata Yang Rumpang (Fill Blanks)
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {selectedFillIndex + 1} / {FILL_BLANK_EXERCISES.length}
              </span>
            </div>

            {/* Question sentence */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/20 text-center space-y-2">
              <div className="font-serif text-3xl text-amber-200 font-bold tracking-wide dir-rtl" dir="rtl">
                {currentFillExercise.sentenceWithBlank}
              </div>
              <p className="text-xs text-slate-300 italic">
                Artinya: "{currentFillExercise.translation}"
              </p>
            </div>

            {/* Options grid */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-200 block">Pilih Kata Yang Tepat:</span>
              <div className="grid grid-cols-2 gap-2.5">
                {currentFillExercise.options.map((opt, idx) => {
                  const isSelected = selectedOption === opt;
                  const isCorrect = opt === currentFillExercise.correctWord;

                  let btnStyle = 'bg-slate-900 border-slate-800 text-amber-100 hover:border-emerald-500/50';
                  if (fillSubmitted) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-950 border-2 border-emerald-400 text-emerald-200 shadow-lg';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-950 border-2 border-rose-500 text-rose-300';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-emerald-900/60 border-2 border-emerald-400 text-emerald-100';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectFillOption(opt)}
                      className={`p-3.5 rounded-2xl font-serif text-2xl font-bold text-center transition-all flex items-center justify-center gap-2 ${btnStyle}`}
                      dir="rtl"
                    >
                      <span>{opt}</span>
                      {fillSubmitted && isCorrect && <Check className="w-5 h-5 text-emerald-400 shrink-0" />}
                      {fillSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit & Reset Action Button */}
            {!fillSubmitted ? (
              <button
                onClick={handleCheckFillBlank}
                disabled={!selectedOption}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 text-slate-950 font-black rounded-2xl shadow-md disabled:opacity-40 transition-all text-sm flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Periksa Jawaban</span>
              </button>
            ) : (
              <div className="space-y-3">
                <div className={`p-4 rounded-2xl border text-xs space-y-1 ${
                  selectedOption === currentFillExercise.correctWord
                    ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                    : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
                }`}>
                  <div className="font-bold text-sm flex items-center gap-2">
                    {selectedOption === currentFillExercise.correctWord ? '🎉 Jawaban Anda Tepat!' : '❌ Jawaban Belum Tepat'}
                  </div>
                  <p>💡 <strong>Penjelasan Nahwu/Shorof:</strong> {currentFillExercise.grammarExplanation}</p>
                </div>

                <button
                  onClick={handleResetFillBlank}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-200 text-xs font-bold rounded-xl flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Coba Lagi Soal Ini</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =======================================================
          MODE 3: TRANSLATION (Indonesia -> Arabic)
      ======================================================= */}
      {activeMode === 'translation' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Exercise selector */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {TRANSLATION_EXERCISES.map((tr, idx) => (
              <button
                key={tr.id}
                onClick={() => {
                  setSelectedTransIndex(idx);
                  setTransInputText('');
                  setTransResult(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedTransIndex === idx
                    ? 'bg-blue-400 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-blue-200'
                }`}
              >
                Soal #{idx + 1}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-b from-[#0B1E29] to-slate-950 border border-blue-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-blue-500/20 pb-2">
              <span className="text-xs font-extrabold text-blue-300 flex items-center gap-2">
                <Languages className="w-4 h-4 text-blue-400" />
                Latihan Penerjemahan (Indonesia → Bahasa Arab)
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {selectedTransIndex + 1} / {TRANSLATION_EXERCISES.length}
              </span>
            </div>

            {/* Prompt Box */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-blue-500/20 space-y-1">
              <span className="text-[10px] text-blue-300 font-mono uppercase block font-bold">Kalimat Bahasa Indonesia:</span>
              <p className="text-base font-extrabold text-amber-100">"{currentTransExercise.indonesianPrompt}"</p>
            </div>

            {/* Input Box */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-blue-200 block">Ketik Terjemahan Bahasa Arab:</span>
              <input
                type="text"
                value={transInputText}
                onChange={(e) => setTransInputText(e.target.value)}
                placeholder="أُكْتُبْ هُنَا..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-xl font-serif text-amber-200 text-right dir-rtl focus:outline-none focus:border-blue-400"
                dir="rtl"
              />

              {/* Harakat keys */}
              <div className="grid grid-cols-8 gap-1 pt-1">
                {harakatKeys.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => handleTransKeyboardClick(h)}
                    className="py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 rounded-xl font-serif text-lg font-bold"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleEvaluateTranslation}
              disabled={isTransEvaluating || !transInputText.trim()}
              className="w-full py-3 bg-gradient-to-r from-blue-500 via-blue-400 to-emerald-500 text-slate-950 font-black rounded-2xl shadow-md disabled:opacity-40 transition-all text-sm flex items-center justify-center gap-2"
            >
              {isTransEvaluating ? <span className="animate-spin text-lg">⏳</span> : <Sparkles className="w-4 h-4" />}
              <span>{isTransEvaluating ? 'Memeriksa AI...' : 'Evaluasi Terjemahan AI'}</span>
            </button>

            {/* Result Box */}
            {transResult && <AiCorrectionCard result={transResult} />}
          </div>
        </div>
      )}

      {/* =======================================================
          MODE 4: SENTENCE BUILDING (Menyusun Kata)
      ======================================================= */}
      {activeMode === 'sentence-building' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Exercise selector */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {SENTENCE_BUILDING_EXERCISES.map((sb, idx) => (
              <button
                key={sb.id}
                onClick={() => setSelectedSentenceIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedSentenceIndex === idx
                    ? 'bg-purple-400 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-purple-200'
                }`}
              >
                Soal #{idx + 1}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-b from-[#1C0D26] to-slate-950 border border-purple-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-2">
              <span className="text-xs font-extrabold text-purple-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                Latihan Menyusun Kata Menjadi Kalimat Utuh
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {selectedSentenceIndex + 1} / {SENTENCE_BUILDING_EXERCISES.length}
              </span>
            </div>

            {/* Target meaning prompt */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-purple-500/20 space-y-1">
              <span className="text-[10px] text-purple-300 font-mono uppercase block font-bold">Terjemahan Target:</span>
              <p className="text-base font-extrabold text-amber-100">"{currentSentenceExercise.indonesianTranslation}"</p>
            </div>

            {/* Assembled sentence workspace */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-purple-200 block">Susunan Kalimat Anda (Ketuk untuk melepas):</span>
              <div className="min-h-16 bg-slate-950/90 border-2 border-dashed border-purple-500/40 rounded-2xl p-3 flex flex-wrap items-center justify-end gap-2 dir-rtl" dir="rtl">
                {assembledWords.length === 0 ? (
                  <span className="text-xs text-slate-500 font-mono w-full text-center py-2">
                    (Pilih kata-kata di bawah untuk menyusun kalimat)
                  </span>
                ) : (
                  assembledWords.map((word, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleRemoveWordFromAssembly(word, idx)}
                      className="px-3.5 py-2 bg-purple-900/80 hover:bg-purple-800 border border-purple-400 text-amber-200 font-serif text-xl font-bold rounded-xl shadow-md transition-all flex items-center gap-1"
                    >
                      <span>{word}</span>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Bank of Available Scrambled Words */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-300 block">Bank Kata Acak (Ketuk untuk menyusun):</span>
              <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-slate-950/60 rounded-2xl border border-slate-800">
                {availableBank.map((word, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAddWordToAssembly(word, idx)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-purple-400 text-amber-200 font-serif text-xl font-bold rounded-xl shadow transition-all active:scale-95"
                    dir="rtl"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleResetSentenceAssembly}
                className="px-4 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold rounded-2xl text-xs flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4 text-amber-400" />
                <span>Reset</span>
              </button>

              <button
                onClick={handleCheckSentenceAssembly}
                disabled={assembledWords.length === 0}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 via-purple-400 to-amber-400 text-slate-950 font-black rounded-2xl shadow-md disabled:opacity-40 transition-all text-sm flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Periksa Susunan Kalimat</span>
              </button>
            </div>

            {/* Result display */}
            {sentenceSubmitted && (
              <div className={`p-4 rounded-2xl border text-xs space-y-2 animate-fadeIn ${
                isSentenceCorrect
                  ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
              }`}>
                <div className="font-bold text-sm flex items-center gap-2">
                  {isSentenceCorrect ? '🎉 Susunan Kalimat Sempurna!' : '❌ Susunan Belum Tepat'}
                </div>
                <p>💡 <strong>Aturan Tata Bahasa:</strong> {currentSentenceExercise.grammarTip}</p>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block mb-0.5">Susunan Yang Benar:</span>
                  <span className="font-serif text-xl text-amber-200 font-bold">{currentSentenceExercise.correctSequence.join(' ')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =======================================================
          MODE 5: FREE WRITING (Menulis Bebas)
      ======================================================= */}
      {activeMode === 'free-writing' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Prompt selector */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {FREE_WRITING_PROMPTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedFreeIndex(idx);
                  setFreeWritingText('');
                  setFreeResult(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedFreeIndex === idx
                    ? 'bg-rose-400 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-rose-200'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-b from-[#260D17] to-slate-950 border border-rose-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
              <span className="text-xs font-extrabold text-rose-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-400" />
                Latihan Menulis Bebas (Free Writing & Essay)
              </span>
            </div>

            {/* Prompt details */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-rose-500/20 space-y-2">
              <h4 className="text-sm font-extrabold text-amber-100">{currentFreePrompt.title}</h4>
              <p className="text-xs text-slate-300">{currentFreePrompt.description}</p>

              {/* Sample keyword chips */}
              <div className="pt-1">
                <span className="text-[10px] font-mono text-slate-400 block mb-1">Inspirasi Kosakata (Ketuk untuk menyisipkan):</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentFreePrompt.sampleKeywords.map((kw, i) => (
                    <button
                      key={i}
                      onClick={() => handleAppendKeyword(kw)}
                      className="px-2.5 py-1 bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-amber-200 rounded-lg text-xs font-serif font-bold transition-all"
                    >
                      + {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Textarea Editor */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-200">Editor Karangan Bahasa Arab:</span>
                <button
                  onClick={() => {
                    setFreeWritingText('أنا ذهب السوق أمس');
                  }}
                  className="text-[10px] font-bold text-amber-300 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 px-2.5 py-1 rounded-lg transition-all flex items-center gap-1"
                >
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span>Coba Contoh Soal: "أنا ذهب السوق أمس"</span>
                </button>
              </div>

              <textarea
                rows={4}
                value={freeWritingText}
                onChange={(e) => setFreeWritingText(e.target.value)}
                placeholder="أُكْتُبْ فِقْرَتَكَ هُنَا..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xl font-serif text-amber-200 text-right dir-rtl focus:outline-none focus:border-rose-400 leading-relaxed"
                dir="rtl"
              />

              {/* Harakat keys */}
              <div className="grid grid-cols-8 gap-1 pt-1">
                {harakatKeys.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => handleFreeKeyboardClick(h)}
                    className="py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 rounded-xl font-serif text-lg font-bold"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleEvaluateFreeWriting}
              disabled={isFreeEvaluating || !freeWritingText.trim()}
              className="w-full py-3 bg-gradient-to-r from-rose-500 via-rose-400 to-amber-400 text-slate-950 font-black rounded-2xl shadow-md disabled:opacity-40 transition-all text-sm flex items-center justify-center gap-2"
            >
              {isFreeEvaluating ? <span className="animate-spin text-lg">⏳</span> : <Sparkles className="w-4 h-4" />}
              <span>{isFreeEvaluating ? 'AI Coach Menganalisis Karangan...' : 'Analisis Karangan Bebas AI'}</span>
            </button>

            {/* Free Writing AI Report */}
            {freeResult && <AiCorrectionCard result={freeResult} />}
          </div>
        </div>
      )}
    </div>
  );
};
