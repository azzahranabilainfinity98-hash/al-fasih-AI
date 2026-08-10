import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Mic, Volume2, HelpCircle, CheckCircle2, AlertCircle, RefreshCw, ThumbsUp, Brain } from 'lucide-react';

export type AvatarState = 
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'happy'
  | 'confused'
  | 'encouraging'
  | 'correcting';

export interface AiAvatarFaceProps {
  gender?: 'Female' | 'Male';
  tutorName?: string;
  arabicName?: string;
  avatarState?: AvatarState;
  onStateChange?: (newState: AvatarState) => void;
  interactiveControls?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const AiAvatarFace: React.FC<AiAvatarFaceProps> = ({
  gender = 'Female',
  tutorName = 'Sara',
  arabicName = 'أُسْتَاذَة سَارَة',
  avatarState = 'idle',
  onStateChange,
  interactiveControls = true,
  size = 'lg'
}) => {
  const [internalState, setInternalState] = useState<AvatarState>(avatarState);
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthFrame, setMouthFrame] = useState(0); // 0 = closed, 1 = slight open, 2 = wide, 3 = o-shape
  const [headTilt, setHeadTilt] = useState(0);

  // Sync prop state if controlled externally
  useEffect(() => {
    setInternalState(avatarState);
  }, [avatarState]);

  const currentState = internalState;

  // Eye Blinking Effect Loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3500 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Lip Sync Animation Loop when Speaking
  useEffect(() => {
    if (currentState === 'speaking') {
      const mouthInterval = setInterval(() => {
        setMouthFrame(prev => (prev + 1) % 4);
      }, 120);
      return () => clearInterval(mouthInterval);
    } else {
      setMouthFrame(0);
    }
  }, [currentState]);

  // Head tilt for confused or thinking
  useEffect(() => {
    if (currentState === 'confused') {
      setHeadTilt(-8);
    } else if (currentState === 'thinking') {
      setHeadTilt(6);
    } else if (currentState === 'encouraging') {
      setHeadTilt(3);
    } else {
      setHeadTilt(0);
    }
  }, [currentState]);

  const handleSetState = (st: AvatarState) => {
    setInternalState(st);
    if (onStateChange) {
      onStateChange(st);
    }
  };

  // Size calculations
  const dimensions = size === 'sm' ? 'w-24 h-24' : size === 'md' ? 'w-36 h-36' : size === 'lg' ? 'w-52 h-52' : 'w-64 h-64';

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      {/* Container with State Aura / Glow */}
      <div className="relative group">
        {/* Background Ambient Glow Based on State */}
        <div
          className={`absolute -inset-3 rounded-full blur-2xl transition-all duration-500 opacity-70 ${
            currentState === 'listening'
              ? 'bg-emerald-500/50 animate-pulse'
              : currentState === 'speaking'
              ? 'bg-amber-400/50 animate-pulse'
              : currentState === 'thinking'
              ? 'bg-cyan-500/50 animate-ping'
              : currentState === 'happy'
              ? 'bg-pink-500/50'
              : currentState === 'encouraging'
              ? 'bg-yellow-400/60'
              : currentState === 'confused'
              ? 'bg-purple-500/40'
              : currentState === 'correcting'
              ? 'bg-rose-500/40'
              : 'bg-emerald-900/30'
          }`}
        />

        {/* Outer Ring Avatar Frame */}
        <div
          className={`relative ${dimensions} rounded-full p-1.5 transition-all duration-300 shadow-2xl border-4 ${
            currentState === 'listening'
              ? 'border-emerald-400 bg-emerald-950/80 shadow-emerald-500/30 scale-105'
              : currentState === 'speaking'
              ? 'border-amber-400 bg-amber-950/80 shadow-amber-500/30 scale-105'
              : currentState === 'thinking'
              ? 'border-cyan-400 bg-cyan-950/80 shadow-cyan-500/30'
              : currentState === 'happy'
              ? 'border-pink-400 bg-pink-950/80 shadow-pink-500/30'
              : currentState === 'encouraging'
              ? 'border-yellow-300 bg-yellow-950/80 shadow-yellow-500/40 scale-105'
              : currentState === 'confused'
              ? 'border-purple-400 bg-purple-950/80 shadow-purple-500/30'
              : currentState === 'correcting'
              ? 'border-rose-400 bg-rose-950/80 shadow-rose-500/30'
              : 'border-amber-500/40 bg-slate-950'
          }`}
        >
          {/* Avatar Face Canvas Container */}
          <div
            className="w-full h-full rounded-full bg-gradient-to-b from-slate-900 via-[#0B1E19] to-slate-950 overflow-hidden relative flex items-center justify-center transition-transform duration-300"
            style={{ transform: `rotate(${headTilt}deg)` }}
          >
            {/* Listening Sound Waves Aura */}
            {currentState === 'listening' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-full rounded-full border-2 border-emerald-400/40 animate-ping opacity-75" />
                <div className="absolute w-3/4 h-3/4 rounded-full border-2 border-emerald-300/60 animate-ping opacity-50" style={{ animationDelay: '0.3s' }} />
              </div>
            )}

            {/* Speaking Audio Equalizer Bars */}
            {currentState === 'speaking' && (
              <div className="absolute bottom-2 inset-x-0 flex items-center justify-center gap-1 z-20 pointer-events-none">
                <span className="w-1 bg-amber-400 rounded-full animate-bounce h-3" style={{ animationDuration: '0.3s' }} />
                <span className="w-1 bg-amber-300 rounded-full animate-bounce h-5" style={{ animationDuration: '0.4s' }} />
                <span className="w-1 bg-yellow-400 rounded-full animate-bounce h-2" style={{ animationDuration: '0.25s' }} />
                <span className="w-1 bg-amber-400 rounded-full animate-bounce h-6" style={{ animationDuration: '0.5s' }} />
                <span className="w-1 bg-amber-300 rounded-full animate-bounce h-3" style={{ animationDuration: '0.35s' }} />
              </div>
            )}

            {/* Thinking Sparkles / Bubbles */}
            {currentState === 'thinking' && (
              <div className="absolute top-2 right-3 z-20 flex gap-1 animate-bounce">
                <span className="w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
                <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs">✨</span>
              </div>
            )}

            {/* Confused Question Icon */}
            {currentState === 'confused' && (
              <div className="absolute top-2 left-3 z-20 bg-purple-500 text-slate-950 font-black text-xs px-1.5 py-0.5 rounded-full animate-bounce">
                ?
              </div>
            )}

            {/* Encouraging Star Banner */}
            {currentState === 'encouraging' && (
              <div className="absolute top-1 inset-x-0 z-20 flex justify-center">
                <span className="bg-yellow-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md animate-pulse">
                  أَحْسَنْتَ! ⭐
                </span>
              </div>
            )}

            {/* SVG Vector Face Canvas */}
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full select-none"
            >
              <defs>
                <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f7d0b3" />
                  <stop offset="100%" stopColor="#e3a880" />
                </linearGradient>
                <linearGradient id="hijabGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0f392b" />
                  <stop offset="100%" stopColor="#051c14" />
                </linearGradient>
                <linearGradient id="maleShirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>

              {/* Head Base Skin */}
              <ellipse cx="100" cy="105" rx="42" ry="48" fill="url(#skinGrad)" />

              {/* Ears */}
              <ellipse cx="56" cy="108" rx="7" ry="10" fill="#e3a880" />
              <ellipse cx="144" cy="108" rx="7" ry="10" fill="#e3a880" />

              {/* Gender Attire: Hijab for Female, Keffiyeh / Hair for Male */}
              {gender === 'Female' ? (
                <>
                  {/* Outer Hijab Frame */}
                  <path
                    d="M 52 110 C 52 60, 148 60, 148 110 C 148 160, 138 185, 100 185 C 62 185, 52 160, 52 110 Z"
                    fill="url(#hijabGrad)"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  {/* Inner Face Hole */}
                  <ellipse cx="100" cy="106" rx="36" ry="42" fill="url(#skinGrad)" />
                  {/* Hijab Cap Band */}
                  <path d="M 66 82 Q 100 70 134 82 L 138 90 Q 100 78 62 90 Z" fill="#d97706" />
                </>
              ) : (
                <>
                  {/* Male Shoulders / Thobe */}
                  <path d="M 40 185 Q 100 160 160 185 L 170 200 L 30 200 Z" fill="url(#maleShirtGrad)" stroke="#334155" />
                  {/* Male Hair / Keffiyeh Shemagh Cap */}
                  <path d="M 56 95 Q 100 50 144 95 Q 100 68 56 95 Z" fill="#1e293b" />
                  {/* Neat Beard */}
                  <path d="M 64 118 Q 100 160 136 118 Q 100 152 64 118 Z" fill="#0f172a" opacity="0.8" />
                </>
              )}

              {/* EYEBROWS */}
              {currentState === 'confused' ? (
                <>
                  {/* Left Eyebrow Raised Up */}
                  <path d="M 72 82 Q 85 72 96 82" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  {/* Right Eyebrow Slanted Down */}
                  <path d="M 104 88 Q 115 92 128 86" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                </>
              ) : currentState === 'thinking' ? (
                <>
                  <path d="M 72 82 Q 85 80 96 86" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <path d="M 104 80 Q 115 76 128 80" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                </>
              ) : (
                <>
                  {/* Normal Friendly Eyebrows */}
                  <path d="M 72 84 Q 85 78 96 84" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <path d="M 104 84 Q 115 78 128 84" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                </>
              )}

              {/* EYES */}
              {isBlinking ? (
                <>
                  {/* Closed Blinking Eyes Lines */}
                  <path d="M 74 96 Q 84 100 94 96" stroke="#451a03" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <path d="M 106 96 Q 116 100 126 96" stroke="#451a03" strokeWidth="3" fill="none" strokeLinecap="round" />
                </>
              ) : currentState === 'happy' ? (
                <>
                  {/* Happy Crescent Curved Eyes (^ ^) */}
                  <path d="M 74 98 Q 84 88 94 98" stroke="#0f172a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  <path d="M 106 98 Q 116 88 126 98" stroke="#0f172a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                </>
              ) : (
                <>
                  {/* Left Eye Pupil */}
                  <ellipse cx="84" cy="96" rx="7" ry="8" fill="#0f172a" />
                  {/* Right Eye Pupil */}
                  <ellipse cx="116" cy="96" rx="7" ry="8" fill="#0f172a" />

                  {/* Eye Highlights (Glint) */}
                  {currentState === 'thinking' ? (
                    <>
                      {/* Looking up right */}
                      <circle cx="86" cy="93" r="2.5" fill="#ffffff" />
                      <circle cx="118" cy="93" r="2.5" fill="#ffffff" />
                    </>
                  ) : (
                    <>
                      <circle cx="82" cy="94" r="2.5" fill="#ffffff" />
                      <circle cx="114" cy="94" r="2.5" fill="#ffffff" />
                    </>
                  )}
                </>
              )}

              {/* NOSE */}
              <path d="M 100 98 Q 97 112 102 113" stroke="#c07848" strokeWidth="2.5" strokeLinecap="round" fill="none" />

              {/* CHEEK BLUSH */}
              {(currentState === 'happy' || currentState === 'encouraging') && (
                <>
                  <ellipse cx="72" cy="108" rx="7" ry="4" fill="#f43f5e" opacity="0.35" />
                  <ellipse cx="128" cy="108" rx="7" ry="4" fill="#f43f5e" opacity="0.35" />
                </>
              )}

              {/* MOUTH & LIP SYNC ANIMATION */}
              {currentState === 'speaking' ? (
                <>
                  {/* Dynamic Lip Sync Frames */}
                  {mouthFrame === 0 && (
                    <ellipse cx="100" cy="128" rx="8" ry="4" fill="#881337" stroke="#450a0a" strokeWidth="1.5" />
                  )}
                  {mouthFrame === 1 && (
                    <ellipse cx="100" cy="129" rx="12" ry="7" fill="#881337" stroke="#450a0a" strokeWidth="1.5" />
                  )}
                  {mouthFrame === 2 && (
                    <ellipse cx="100" cy="130" rx="10" ry="11" fill="#881337" stroke="#450a0a" strokeWidth="1.5" />
                  )}
                  {mouthFrame === 3 && (
                    <path d="M 88 126 Q 100 138 112 126 Z" fill="#881337" stroke="#450a0a" strokeWidth="1.5" />
                  )}
                </>
              ) : currentState === 'happy' || currentState === 'encouraging' ? (
                /* Wide Smiling Mouth */
                <path d="M 86 124 Q 100 142 114 124 Z" fill="#881337" stroke="#450a0a" strokeWidth="2" />
              ) : currentState === 'confused' ? (
                /* Small O-mouth / Wavy line */
                <path d="M 90 128 Q 100 124 110 128" stroke="#450a0a" strokeWidth="3" strokeLinecap="round" fill="none" />
              ) : currentState === 'correcting' ? (
                /* Thoughtful mouth line */
                <path d="M 92 128 Q 100 131 108 128" stroke="#450a0a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              ) : (
                /* Calm Idle Smile Line */
                <path d="M 88 126 Q 100 133 112 126" stroke="#450a0a" strokeWidth="3" strokeLinecap="round" fill="none" />
              )}
            </svg>
          </div>

          {/* Badge indicator on bottom right of Avatar */}
          <div className="absolute -bottom-1 -right-1 z-30">
            {currentState === 'listening' && (
              <span className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg border-2 border-slate-900 animate-bounce">
                <Mic className="w-4 h-4" />
              </span>
            )}
            {currentState === 'speaking' && (
              <span className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg border-2 border-slate-900 animate-pulse">
                <Volume2 className="w-4 h-4" />
              </span>
            )}
            {currentState === 'thinking' && (
              <span className="w-8 h-8 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg border-2 border-slate-900 animate-spin">
                <Brain className="w-4 h-4" />
              </span>
            )}
            {currentState === 'happy' && (
              <span className="w-8 h-8 rounded-full bg-pink-400 text-slate-950 flex items-center justify-center shadow-lg border-2 border-slate-900">
                ✨
              </span>
            )}
            {currentState === 'encouraging' && (
              <span className="w-8 h-8 rounded-full bg-yellow-400 text-slate-950 flex items-center justify-center shadow-lg border-2 border-slate-900">
                <ThumbsUp className="w-4 h-4" />
              </span>
            )}
            {currentState === 'confused' && (
              <span className="w-8 h-8 rounded-full bg-purple-500 text-slate-950 flex items-center justify-center shadow-lg border-2 border-slate-900">
                <HelpCircle className="w-4 h-4" />
              </span>
            )}
            {currentState === 'correcting' && (
              <span className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg border-2 border-slate-900">
                <AlertCircle className="w-4 h-4" />
              </span>
            )}
            {currentState === 'idle' && (
              <span className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900" />
            )}
          </div>
        </div>
      </div>

      {/* Tutor Name & Current Animated State Tag */}
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center gap-2">
          <h3 className="text-base font-extrabold text-amber-100">
            {tutorName}
          </h3>
          <span className="text-xs font-serif text-amber-300">
            ({arabicName})
          </span>
        </div>

        <div className="flex items-center justify-center gap-1.5">
          <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border shadow-sm ${
            currentState === 'listening'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
              : currentState === 'speaking'
              ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
              : currentState === 'thinking'
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40'
              : currentState === 'happy'
              ? 'bg-pink-500/20 text-pink-300 border-pink-400/40'
              : currentState === 'encouraging'
              ? 'bg-yellow-400/20 text-yellow-300 border-yellow-400/40'
              : currentState === 'confused'
              ? 'bg-purple-500/20 text-purple-300 border-purple-400/40'
              : currentState === 'correcting'
              ? 'bg-rose-500/20 text-rose-300 border-rose-400/40'
              : 'bg-slate-800 text-slate-300 border-slate-700'
          }`}>
            State: {currentState.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Interactive Manual State Switcher Pills (for user preview / testing) */}
      {interactiveControls && (
        <div className="bg-slate-900/90 border border-amber-500/20 p-2 rounded-2xl max-w-md w-full shadow-lg">
          <div className="text-[10px] font-mono text-amber-300/80 mb-1.5 font-bold uppercase tracking-wider text-center">
            🎮 Manual Avatar States Test Controls:
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 text-[10px]">
            {(['idle', 'listening', 'thinking', 'speaking', 'happy', 'confused', 'encouraging', 'correcting'] as AvatarState[]).map((st) => (
              <button
                key={st}
                onClick={() => handleSetState(st)}
                className={`py-1 px-1 rounded-xl font-bold uppercase tracking-tight transition-all text-center border ${
                  currentState === st
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md font-black scale-105'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-amber-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
