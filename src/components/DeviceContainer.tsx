import React, { useState, useEffect } from 'react';
import { DeviceViewMode } from '../types';
import { Smartphone, Tablet, Monitor, Info, CheckCircle, Sparkles } from 'lucide-react';

interface DeviceContainerProps {
  children: React.ReactNode;
  activeDevice: DeviceViewMode;
  onDeviceChange: (device: DeviceViewMode) => void;
}

export const DeviceContainer: React.FC<DeviceContainerProps> = ({
  children,
  activeDevice,
  onDeviceChange
}) => {
  const [isDesktopScreen, setIsDesktopScreen] = useState(false);
  const [currentTime, setCurrentTime] = useState('09:41');

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktopScreen(window.innerWidth > 1024);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);

    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => {
      window.removeEventListener('resize', checkWidth);
      clearInterval(interval);
    };
  }, []);

  // Width classes based on active device
  let containerWidthClass = 'w-full max-w-[430px] h-[880px]'; // Mobile
  if (activeDevice === 'tablet') {
    containerWidthClass = 'w-full max-w-[820px] h-[920px]'; // Tablet
  } else if (activeDevice === 'native') {
    containerWidthClass = 'w-full h-full min-h-screen max-w-full'; // Full screen native
  }

  return (
    <div className="min-h-screen bg-[#071018] text-amber-50 font-sans flex flex-col items-center justify-start overflow-x-hidden relative">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/30 via-slate-950/80 to-[#050B10] z-0" />

      {/* Desktop Mode Frame Notice Banner (Visible when on wide PC screens) */}
      {isDesktopScreen && (
        <header className="w-full bg-slate-900/90 border-b border-amber-500/20 px-4 py-2.5 backdrop-blur-md z-50 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-amber-200">Aplikasi Khusus Mobile Android, iOS & Tablet</span>
            <span className="hidden md:inline text-slate-400">| Mode Desktop Dibatasi (Terbuka dalam Simulasi Device Frame)</span>
          </div>

          {/* Device Frame Mode Selector */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => onDeviceChange('mobile')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all font-medium text-xs ${
                activeDevice === 'mobile'
                  ? 'bg-gradient-to-r from-amber-500 to-emerald-600 text-slate-950 shadow-md font-semibold'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile HP</span>
            </button>
            <button
              onClick={() => onDeviceChange('tablet')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all font-medium text-xs ${
                activeDevice === 'tablet'
                  ? 'bg-gradient-to-r from-amber-500 to-emerald-600 text-slate-950 shadow-md font-semibold'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Tablet iPad</span>
            </button>
            <button
              onClick={() => onDeviceChange('native')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all font-medium text-xs ${
                activeDevice === 'native'
                  ? 'bg-gradient-to-r from-amber-500 to-emerald-600 text-slate-950 shadow-md font-semibold'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Layar Penuh</span>
            </button>
          </div>
        </header>
      )}

      {/* Main Outer Container: Renders simulated Device Mockup on PC, or full responsive layout on Mobile/Tablet */}
      <main className="w-full flex-1 flex items-center justify-center p-0 md:p-6 z-10">
        {isDesktopScreen && activeDevice !== 'native' ? (
          /* Mobile / Tablet Simulated Mockup Container */
          <div className={`relative transition-all duration-300 ease-out bg-[#0B151F] border-[10px] border-slate-800/90 rounded-[48px] shadow-[0_25px_60px_-15px_rgba(10,47,37,0.7)] overflow-hidden flex flex-col ${containerWidthClass}`}>
            {/* Simulated Device Top Notch / Dynamic Island */}
            <div className="w-full bg-slate-950/90 px-6 py-2.5 flex items-center justify-between text-xs text-slate-300 border-b border-slate-800/50 shrink-0 select-none">
              <span className="font-semibold text-amber-100/90">{currentTime}</span>
              {/* Camera Notch */}
              <div className="w-24 h-4 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-950 border border-emerald-500/50" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-ping" />
              </div>
              <div className="flex items-center gap-2 text-[10px] text-amber-200">
                <span>5G</span>
                <span>100% 🔋</span>
              </div>
            </div>

            {/* Inner Mobile Screen Content Scroll View */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#0A121A] relative flex flex-col">
              {children}
            </div>

            {/* Device Home Indicator */}
            <div className="w-full bg-slate-950/90 py-1.5 flex justify-center items-center shrink-0 border-t border-slate-800/40">
              <div className="w-32 h-1 bg-amber-400/40 rounded-full" />
            </div>
          </div>
        ) : (
          /* Direct Native Mobile / Tablet Responsive Layout */
          <div className="w-full min-h-screen bg-[#0A121A] flex flex-col relative max-w-2xl mx-auto shadow-2xl">
            {children}
          </div>
        )}
      </main>
    </div>
  );
};
