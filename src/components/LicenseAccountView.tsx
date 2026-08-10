import React, { useState } from 'react';
import { UserProfile, LicenseStatus } from '../types';
import { Key, Crown, ShieldCheck, Award, Zap, Flame, Sparkles, Check, Copy, Gift, HelpCircle } from 'lucide-react';
import { activateLicenseKey, generateDemoLicenseKey } from '../lib/license';
import confetti from 'canvas-confetti';

interface LicenseAccountViewProps {
  user: UserProfile;
  license: LicenseStatus;
  onLicenseUpdated: (newLicense: LicenseStatus) => void;
}

export const LicenseAccountView: React.FC<LicenseAccountViewProps> = ({
  user,
  license,
  onLicenseUpdated
}) => {
  const [inputKey, setInputKey] = useState('');
  const [ownerName, setOwnerName] = useState(user.name);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputKey.trim()) return;

    const res = activateLicenseKey(inputKey, ownerName);
    if (res.success && res.license) {
      setMessage(res.message);
      setIsError(false);
      onLicenseUpdated(res.license);

      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } else {
      setMessage(res.message);
      setIsError(true);
    }
  };

  const handleGenerateDemo = () => {
    const key = generateDemoLicenseKey();
    setInputKey(key);
    setMessage(`Kode Demo: ${key}. Klik 'Aktifkan Lisensi' di bawah.`);
    setIsError(false);
  };

  return (
    <div className="w-full space-y-4 p-4 pb-24">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0C291E] to-slate-900 border border-emerald-500/30 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 p-0.5 shadow-lg flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-[#081C15] rounded-[14px] flex items-center justify-center font-bold text-amber-300 text-2xl">
              {user.name.charAt(0)}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-amber-100">{user.name}</h2>
              {license.isActivated && (
                <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Crown className="w-3 h-3" /> VIP PASS
                </span>
              )}
            </div>
            <p className="text-xs text-amber-200/70">Tingkat Penguasaan: {user.currentLevel}</p>

            <div className="flex items-center gap-3 text-xs pt-1">
              <span className="text-amber-300 font-bold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {user.xp} XP
              </span>
              <span className="text-orange-300 font-bold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" /> {user.streakDays} Hari
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* License Status Card */}
      <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-900 border border-amber-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
          <h3 className="text-sm font-bold text-amber-200 flex items-center gap-2">
            <Key className="w-4 h-4 text-amber-400" />
            Manajemen Lisensi Kemitraan / Pembeli
          </h3>
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-xl border border-emerald-500/30">
            {license.isActivated ? 'Aktif' : 'Free Trial'}
          </span>
        </div>

        {license.isActivated ? (
          <div className="space-y-3">
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-amber-500/30 space-y-2">
              <div className="text-xs text-slate-400">Paket Terdaftar:</div>
              <div className="text-base font-bold text-amber-300">{license.planName}</div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-500 text-[10px] block">Kode Lisensi:</span>
                  <span className="font-mono text-amber-200 font-bold">{license.key}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Masa Berlaku:</span>
                  <span className="text-emerald-300 font-semibold">{license.expiryDate}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowCertificate(true)}
              className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-600 text-slate-950 font-bold rounded-2xl shadow-lg hover:brightness-110 transition-all text-xs flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Lihat Sertifikat Kelulusan VIP</span>
            </button>
          </div>
        ) : (
          /* License Input Form */
          <form onSubmit={handleActivate} className="space-y-3">
            <div className="bg-amber-950/30 p-3 rounded-2xl border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
              🔑 Masukkan License Key resmi Anda untuk membuka seluruh fitur pembelajaran interaktif bahasa Arab tanpa batas.
            </div>

            <div>
              <label className="block text-xs text-amber-200 mb-1">Nama Pemilik Lisensi</label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs text-amber-200 mb-1">Kode Lisensi VIP</label>
              <input
                type="text"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="Contoh: ALFA-VIP-2026-9999"
                className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-3 py-2 text-xs font-mono text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>

            {message && (
              <div className={`p-2.5 rounded-xl text-xs border ${isError ? 'bg-red-950 border-red-500/40 text-red-200' : 'bg-emerald-950 border-emerald-500/40 text-emerald-200'}`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-bold rounded-xl text-xs shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Aktifkan Lisensi VIP</span>
            </button>

            <button
              type="button"
              onClick={handleGenerateDemo}
              className="w-full py-2 bg-slate-900 border border-slate-800 text-amber-300 text-xs rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5"
            >
              <Gift className="w-3.5 h-3.5 text-amber-400" />
              <span>Hasilkan Key Demo Percobaan Gratis</span>
            </button>
          </form>
        )}
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0B1E17] border-2 border-amber-400/80 rounded-3xl p-6 text-center space-y-4 shadow-[0_0_50px_rgba(212,175,55,0.4)] text-amber-50 relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-emerald-500 mx-auto p-1 flex items-center justify-center shadow-lg">
              <Award className="w-8 h-8 text-slate-950" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300">Sertifikat Kelulusan Resmi</span>
              <h3 className="text-lg font-bold text-amber-100">Al-Fashih AI Arabic Academy</h3>
              <p className="text-xs text-amber-200/80">Diberikan secara terhormat kepada:</p>
            </div>

            <div className="text-xl font-serif font-bold text-amber-300 py-2 border-y border-amber-500/30">
              {license.ownerName || user.name}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Atas penyelesaian modul kemahiran Bahasa Arab Fusha interaktif meliputi Reading (Qira'ah), Writing (Kitabah), Speaking (Kalam), dan AI Live Conversation.
            </p>

            <button
              onClick={() => setShowCertificate(false)}
              className="w-full py-2.5 bg-amber-400 text-slate-950 font-bold rounded-2xl text-xs hover:bg-amber-300 transition-all"
            >
              Tutup Sertifikat
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
