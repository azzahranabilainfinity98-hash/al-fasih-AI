import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Repeat,
  Sparkles,
  Zap,
  Mic,
  User,
  UserCheck,
  Gauge,
  Palmtree,
  BookOpen,
  Copy,
  Check,
  Radio,
  Sliders
} from 'lucide-react';
import { AiAvatarFace, AvatarState } from './AiAvatarFace';

export type TtsGender = 'female' | 'male';
export type TtsSpeed = 'slow' | 'normal';
export type TtsStyleMode = 'native' | 'standard';

export interface TtsSettings {
  gender: TtsGender;
  speed: TtsSpeed;
  mode: TtsStyleMode;
}

const SAMPLE_TEXTS = [
  {
    category: '💬 Percakapan Harian',
    text: 'أَهْلًا وَسَهْلًا! كَيْفَ حَالُكَ الْيَوْمَ يَا صَدِيقِي؟ أَنَا سَعِيدٌ جِدًّا بِقِلَائِكَ.',
    desc: 'Salam & tanya kabar harian'
  },
  {
    category: '📜 Ayat & Doa Belajar',
    text: 'رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا، وَاجْعَلْنِي مِنَ الصَّالِحِينَ.',
    desc: 'Doa memohon ilmu & kefahaman'
  },
  {
    category: '🕋 Umrah & Safar',
    text: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الحَمْدَ وَالنِّعْمَةَ لَكَ وَالمُلْكَ.',
    desc: 'Lafadz Talbiyah Umrah & Haji'
  },
  {
    category: '🔤 Makhraj & Huruf Hijaiyah',
    text: 'عَ - حَ - خَ - قَ - صَ - ضَ - طَ - ظَ - تَدْرِيبُ نُطْقِ الحُرُوفِ المَخَارِجِ.',
    desc: 'Latihan makhraj tenggorokan & lidah'
  }
];

export const TextToSpeechStudio: React.FC = () => {
  const [inputText, setInputText] = useState<string>(SAMPLE_TEXTS[0].text);
  const [gender, setGender] = useState<TtsGender>('female');
  const [speed, setSpeed] = useState<TtsSpeed>('normal');
  const [styleMode, setStyleMode] = useState<TtsStyleMode>('native');

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [phoneticLatin, setPhoneticLatin] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [replayCount, setReplayCount] = useState<number>(0);

  const [avatarState, setAvatarState] = useState<AvatarState>('idle');

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Synchronize TTS Audio Synthesis
  const handlePlayAudio = () => {
    if (!inputText.trim()) return;

    if (!('speechSynthesis' in window)) {
      alert('Browser Anda tidak mendukung Speech Synthesis API.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(inputText);
    utterance.lang = 'ar-SA';

    // 1. Calculate Speed Rate
    // Slow = 0.65x, Normal = 1.0x (Native Mode slightly adds cadence pitch)
    let rate = speed === 'slow' ? 0.65 : 1.0;
    if (styleMode === 'native' && speed === 'normal') {
      rate = 1.05;
    }
    utterance.rate = rate;

    // 2. Calculate Pitch according to Gender
    // Female = 1.25 (Ustadzah Layla soft high pitch), Male = 0.85 (Ustadz Faisal warm deep pitch)
    utterance.pitch = gender === 'female' ? 1.25 : 0.85;

    // Try to find Arabic Voice
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find(
      (v) => v.lang.includes('ar') || v.name.toLowerCase().includes('arabic')
    );
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setAvatarState('speaking');
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setAvatarState('happy');
      setReplayCount((prev) => prev + 1);

      if (isLooping) {
        setTimeout(() => {
          handlePlayAudio();
        }, 600);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setAvatarState('idle');
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleStopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setAvatarState('idle');
  };

  const handleReplayAudio = () => {
    handleStopAudio();
    setTimeout(() => {
      handlePlayAudio();
    }, 150);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(inputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Fetch Latin Transliteration from backend when input changes
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!inputText.trim()) {
        setPhoneticLatin('');
        return;
      }
      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: inputText,
            gender,
            speed,
            mode: styleMode
          })
        });
        const data = await res.json();
        if (data.phoneticLatin) {
          setPhoneticLatin(data.phoneticLatin);
        }
      } catch (e) {
        // ignore
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [inputText, gender, speed, styleMode]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 sm:p-6 bg-slate-950/90 border border-amber-500/30 rounded-3xl text-slate-100 shadow-2xl">
      {/* HEADER BANNER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-amber-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 shadow-md">
              <Volume2 className="w-5 h-5 fill-slate-950" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200 tracking-tight">
              TEXT-TO-SPEECH (AI Suara Bahasa Arab)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Generator Suara Arab Berharakat dengan Pilihan Suara Female/Male, Kecepatan Makhraj, dan Dialek Native Speaker.
          </p>
        </div>

        {/* ACTIVE SPEECH MODE DISPLAY BADGE */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full text-xs font-black bg-amber-400/20 text-amber-200 border border-amber-400/50 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            {gender === 'female' ? 'Ustadzah Layla (Female)' : 'Ustadz Faisal (Male)'} • {speed.toUpperCase()} • {styleMode.toUpperCase()}
          </span>
        </div>
      </div>

      {/* MODE SELECTION GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. GENDER / SUARA MODE */}
        <div className="bg-slate-900/90 border border-amber-500/20 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-amber-300">
            <span className="flex items-center gap-1.5 font-mono uppercase tracking-wider">
              <User className="w-4 h-4 text-amber-400" />
              Pilihan Gender Suara:
            </span>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
              Voice Character
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setGender('female')}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                gender === 'female'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 border-amber-300 shadow-md font-extrabold scale-[1.02]'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/40'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Female (Layla)</span>
            </button>

            <button
              onClick={() => setGender('male')}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                gender === 'male'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 border-emerald-300 shadow-md font-extrabold scale-[1.02]'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-emerald-400/40'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Male (Faisal)</span>
            </button>
          </div>
        </div>

        {/* 2. SPEED / KECEPATAN MODE */}
        <div className="bg-slate-900/90 border border-amber-500/20 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-amber-300">
            <span className="flex items-center gap-1.5 font-mono uppercase tracking-wider">
              <Gauge className="w-4 h-4 text-amber-400" />
              Kecepatan Suara:
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
              Makhraj Rate
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setSpeed('slow')}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                speed === 'slow'
                  ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-md font-extrabold scale-[1.02]'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-400/40'
              }`}
            >
              <Gauge className="w-4 h-4" />
              <span>Slow (0.65x)</span>
            </button>

            <button
              onClick={() => setSpeed('normal')}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                speed === 'normal'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md font-extrabold scale-[1.02]'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/40'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Normal (1.0x)</span>
            </button>
          </div>
        </div>

        {/* 3. STYLE / NATIVE DIALECT MODE */}
        <div className="bg-slate-900/90 border border-amber-500/20 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-amber-300">
            <span className="flex items-center gap-1.5 font-mono uppercase tracking-wider">
              <Palmtree className="w-4 h-4 text-amber-400" />
              Gaya Pengucapan:
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
              Intonation Accent
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setStyleMode('native')}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                styleMode === 'native'
                  ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 text-slate-950 border-emerald-300 shadow-md font-extrabold scale-[1.02]'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-emerald-400/40'
              }`}
            >
              <Palmtree className="w-4 h-4" />
              <span>Native Speaker</span>
            </button>

            <button
              onClick={() => setStyleMode('standard')}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                styleMode === 'standard'
                  ? 'bg-slate-300 text-slate-950 border-white shadow-md font-extrabold scale-[1.02]'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-500'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>Standard Fusha</span>
            </button>
          </div>
        </div>
      </div>

      {/* QUICK SAMPLE BUTTONS */}
      <div className="space-y-2">
        <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Contoh Kalimat Arab Berharakat Lengkap:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SAMPLE_TEXTS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => setInputText(sample.text)}
              className="p-2.5 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-400/40 rounded-xl text-left transition-all space-y-1 group"
            >
              <div className="text-[11px] font-bold text-amber-300 truncate">{sample.category}</div>
              <p className="text-[10px] text-slate-400 line-clamp-1">{sample.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* TEXTINPUT AREA & VISUALIZER STAGE */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* TEXTAREA & INPUT (LEFT) */}
        <div className="md:col-span-8 bg-slate-900/90 border border-slate-800 p-4 rounded-3xl space-y-3 shadow-xl">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-bold text-amber-300 font-mono">Teks Bahasa Arab (Berharakat):</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyText}
                className="hover:text-amber-300 flex items-center gap-1 font-mono text-[10px]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Tersalin' : 'Salin Teks'}</span>
              </button>
              <span>{inputText.length} karakter</span>
            </div>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            dir="rtl"
            rows={4}
            placeholder="أُكْتُبْ هُنَا النَّصَّ العَرَبِيَّ..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-amber-100 font-serif text-xl sm:text-2xl leading-relaxed focus:outline-none focus:border-amber-400/80 dir-rtl transition-all"
          />

          {/* LATIN TRANSLITERATION DISPLAY */}
          {phoneticLatin && (
            <div className="p-2.5 bg-slate-950/60 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 font-mono italic">
              " {phoneticLatin} "
            </div>
          )}
        </div>

        {/* AI AVATAR & SOUND WAVE PLAYER (RIGHT) */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-5 bg-gradient-to-b from-slate-900 via-[#0C291E] to-slate-950 border border-amber-500/20 rounded-3xl space-y-4 shadow-xl">
          <AiAvatarFace
            gender={gender === 'female' ? 'Female' : 'Male'}
            tutorName={gender === 'female' ? 'Ustadzah Layla' : 'Ustadz Faisal'}
            arabicName={gender === 'female' ? 'أُسْتَاذَة لَيْلَى' : 'أُسْتَاذ فَيْصَل'}
            avatarState={avatarState}
            interactiveControls={false}
            size="lg"
          />

          {/* ANIMATED SOUND WAVE VISUALIZER */}
          <div className="w-full text-center space-y-2">
            <div className="flex items-center justify-center gap-1 h-8">
              {[40, 75, 90, 60, 100, 45, 80, 65, 95, 50].map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all duration-150 ${
                    isPlaying
                      ? 'bg-gradient-to-t from-emerald-400 to-amber-300 animate-pulse'
                      : 'bg-slate-800'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.max(12, Math.round(h * Math.random()))}px` : '8px'
                  }}
                />
              ))}
            </div>

            <span className="text-[10px] font-mono font-extrabold uppercase text-amber-300 block">
              {isPlaying
                ? `🔊 Playing Arabic Voice (${gender.toUpperCase()} • ${speed.toUpperCase()})`
                : 'Ready to Synthesize Speech'}
            </span>
          </div>

          {/* PLAY / REPLAY CONTROLS */}
          <div className="w-full space-y-2">
            {!isPlaying ? (
              <button
                onClick={handlePlayAudio}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-xl flex items-center justify-center gap-2 border border-amber-300 active:scale-95"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Putar Suara (Play Audio)</span>
              </button>
            ) : (
              <button
                onClick={handleStopAudio}
                className="w-full py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 border border-rose-400 active:scale-95"
              >
                <Pause className="w-4 h-4 fill-white" />
                <span>Hentikan (Stop)</span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-2">
              {/* REPLAY AUDIO BUTTON */}
              <button
                onClick={handleReplayAudio}
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 font-bold text-xs uppercase transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay ({replayCount})</span>
              </button>

              {/* LOOP REPEAT TOGGLE */}
              <button
                onClick={() => setIsLooping(!isLooping)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold uppercase transition-all flex items-center justify-center gap-1.5 active:scale-95 ${
                  isLooping
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 font-black'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
                <span>{isLooping ? 'Loop: ON' : 'Loop: OFF'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
