import React, { useState } from 'react';
import { LicenseStatus } from '../types';
import { activateLicenseKey, generateDemoLicenseKey } from '../lib/license';
import { Key, Crown, CheckCircle2, ShieldCheck, Copy, Sparkles, X, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLicense: LicenseStatus;
  onLicenseUpdated: (newLicense: LicenseStatus) => void;
}

export const LicenseModal: React.FC<LicenseModalProps> = ({
  isOpen,
  onClose,
  currentLicense,
  onLicenseUpdated
}) => {
  const [inputKey, setInputKey] = useState('');
  const [ownerName, setOwnerName] = useState('Pembelajar Arab');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!inputKey.trim()) {
      setErrorMsg('Silakan masukkan Kode Lisensi terlebih dahulu.');
      return;
    }

    const res = activateLicenseKey(inputKey, ownerName);
    if (res.success && res.license) {
      setSuccessMsg(res.message);
      onLicenseUpdated(res.license);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleGenerateDemo = () => {
    const demoKey = generateDemoLicenseKey();
    setInputKey(demoKey);
    setErrorMsg('');
    setSuccessMsg(`Kode Demo Dihasilkan: ${demoKey}. Klik 'Aktifkan Lisensi VIP' untuk menguji!`);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-lg bg-gradient-to-b from-[#0D241C] via-[#0A1A14] to-[#07120D] border border-amber-500/30 rounded-3xl p-6 shadow-[0_0_50px_rgba(212,175,55,0.25)] relative text-amber-50">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 text-slate-400 hover:text-amber-300 transition-all border border-slate-700/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center">
            <div className="w-full h-full bg-[#081B14] rounded-[14px] flex items-center justify-center">
              <Crown className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-amber-100 flex items-center gap-2">
              Aktivasi Lisensi VIP Al-Fashih
            </h2>
            <p className="text-xs text-amber-200/70">Akses Penuh Seluruh Modul Kursus & Smart AI Live Translate</p>
          </div>
        </div>

        {/* Active License Info or Activation Form */}
        {currentLicense.isActivated ? (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-amber-950/40 via-emerald-950/50 to-slate-900/60 border border-amber-500/40 rounded-2xl p-4 relative overflow-hidden">
              <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3" />
                VIP UNLOCKED
              </div>

              <div className="text-xs text-amber-300/80 mb-1 font-medium">Pemilik Lisensi:</div>
              <div className="text-lg font-bold text-amber-100 mb-3">{currentLicense.ownerName || 'Pembelajar Terdaftar'}</div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-950/50 p-2 rounded-xl border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Kode Lisensi:</div>
                  <div className="font-mono text-amber-300 font-bold truncate">{currentLicense.key}</div>
                </div>
                <div className="bg-slate-950/50 p-2 rounded-xl border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Masa Aktif:</div>
                  <div className="font-semibold text-emerald-300">{currentLicense.expiryDate}</div>
                </div>
              </div>
            </div>

            {/* Unlocked Features List */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Fitur VIP Terbuka:</h3>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {currentLicense.activeFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 bg-slate-900/50 p-2 rounded-xl border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-600 text-slate-950 font-bold rounded-2xl shadow-lg hover:brightness-110 transition-all text-sm"
            >
              Mulai Belajar Sekarang 🚀
            </button>
          </div>
        ) : (
          /* License Input Form */
          <form onSubmit={handleActivate} className="space-y-4">
            <div className="bg-amber-950/30 border border-amber-500/20 rounded-2xl p-3 text-xs text-amber-200/90 leading-relaxed">
              💡 Masukkan Kode Lisensi resmi Anda yang telah dibeli untuk membuka seluruh fitur Smart AI Native Tutor, Live Translate Preview, dan Evaluator Makhraj.
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-200 mb-1">
                Nama Pemilik Lisensi
              </label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-3 py-2.5 text-sm text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-200 mb-1 flex items-center justify-between">
                <span>Kode Lisensi VIP (License Key)</span>
                <span className="text-[10px] text-amber-400">Format: ALFA-VIP-xxxx</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="Contoh: ALFA-VIP-2026-9999"
                  className="w-full bg-slate-900/90 border border-amber-500/40 rounded-xl px-3 py-2.5 text-sm font-mono text-amber-300 placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
                <Key className="w-4 h-4 text-amber-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-xl text-xs text-red-200">
                ⚠️ {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-xs text-emerald-200">
                ✅ {successMsg}
              </div>
            )}

            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-bold rounded-2xl shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:brightness-110 transition-all text-sm flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Aktifkan Lisensi VIP</span>
              </button>

              {/* Demo License Key Generator Button */}
              <button
                type="button"
                onClick={handleGenerateDemo}
                className="w-full py-2.5 bg-slate-900/80 hover:bg-slate-800 border border-amber-500/30 text-amber-300 text-xs font-semibold rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <Gift className="w-3.5 h-3.5 text-amber-400" />
                <span>Buat & Coba Kode Lisensi Demo Gratis</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
