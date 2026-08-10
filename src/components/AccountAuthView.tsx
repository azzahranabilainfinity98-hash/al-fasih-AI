import React, { useState } from 'react';
import { UserProfile, LearningLevel, LearningGoal, LicenseStatus } from '../types';
import {
  User,
  Mail,
  Lock,
  CheckCircle2,
  AlertCircle,
  Key,
  Crown,
  LogOut,
  Edit3,
  Send,
  Sparkles,
  ShieldCheck,
  Target,
  BookOpen,
  Zap,
  Flame,
  Award,
  Gift,
  RefreshCw,
  Eye,
  EyeOff,
  Brain,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { activateLicenseKey, generateDemoLicenseKey } from '../lib/license';

interface AccountAuthViewProps {
  user: UserProfile;
  license: LicenseStatus;
  onUserUpdated: (updatedUser: UserProfile) => void;
  onLicenseUpdated: (newLicense: LicenseStatus) => void;
  onOpenPlacementTest?: () => void;
}

export const AVATAR_OPTIONS = [
  { emoji: '👳‍♂️', name: 'Ustadz Ahmad' },
  { emoji: '🧕', name: 'Ustadzah Fatimah' },
  { emoji: '👨‍🎓', name: 'Thalib Ridwan' },
  { emoji: '👩‍🎓', name: 'Thalibah Aisha' },
  { emoji: '👨‍💼', name: 'Taqi Bisnis' },
  { emoji: '👩‍💼', name: 'Maryam Karir' },
  { emoji: '🕋', name: 'Musafir Haramain' },
  { emoji: '👑', name: 'Fashih AI VIP' },
];

export const LEVEL_OPTIONS: { value: LearningLevel; label: string; desc: string }[] = [
  { value: 'A0 Absolute Beginner', label: 'A0 - Absolute Beginner', desc: 'Belum mengenal huruf & harakat sama sekali' },
  { value: 'A1 Beginner', label: 'A1 - Beginner', desc: 'Mengenal huruf, kata dasar & kalimat sederhana' },
  { value: 'A2 Elementary', label: 'A2 - Elementary', desc: 'Kalimat sehari-hari & pemahaman frasa umum' },
  { value: 'B1 Intermediate', label: 'B1 - Intermediate', desc: 'Percakapan lancar & pemahaman teks Fusha' },
  { value: 'B2 Upper Intermediate', label: 'B2 - Upper Intermediate', desc: 'Komunikasi kompleks & struktur Nahwu/Saraf' },
  { value: 'C1 Advanced', label: 'C1 - Advanced', desc: 'Membaca kitab gundul & diskusi tingkat tinggi' },
  { value: 'C2 Mastery', label: 'C2 - Mastery', desc: 'Penguasaan Balaghah, aksen native & sastra Arab' },
];

export const GOAL_OPTIONS: { value: LearningGoal; label: string; icon: string }[] = [
  { value: 'Umrah & Haji', label: 'Umrah & Haji', icon: '🕋' },
  { value: 'Percakapan Harian', label: 'Percakapan Harian', icon: '🗣️' },
  { value: 'Studi Islam & Kitab', label: 'Studi Islam & Kitab', icon: '📚' },
  { value: 'Karir & Bisnis', label: 'Karir & Bisnis', icon: '💼' },
  { value: 'Akademik & Beasiswa', label: 'Akademik & Beasiswa', icon: '🎓' },
];

export const AccountAuthView: React.FC<AccountAuthViewProps> = ({
  user,
  license,
  onUserUpdated,
  onLicenseUpdated,
  onOpenPlacementTest,
}) => {
  const [authMode, setAuthMode] = useState<'view_profile' | 'login' | 'register' | 'forgot_password'>(
    user.isLoggedIn ? 'view_profile' : 'login'
  );

  // Form states for Login / Register / Forgot
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar || '👳‍♂️');
  const [selectedLevel, setSelectedLevel] = useState<LearningLevel>(user.learningLevel || 'Pemula (Mubtadi)');
  const [selectedGoal, setSelectedGoal] = useState<LearningGoal>(user.learningGoal || 'Umrah & Haji');
  const [showPassword, setShowPassword] = useState(false);

  // Status feedback
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [isError, setIsError] = useState(false);

  // Profile Edit Modal state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUsername, setEditUsername] = useState(user.username || user.name);
  const [editAvatar, setEditAvatar] = useState(user.avatar || '👳‍♂️');
  const [editLevel, setEditLevel] = useState<LearningLevel>(user.learningLevel);
  const [editGoal, setEditGoal] = useState<LearningGoal>(user.learningGoal);

  // License Activation state
  const [inputLicenseKey, setInputLicenseKey] = useState('');
  const [ownerNameInput, setOwnerNameInput] = useState(user.name);
  const [licenseMsg, setLicenseMsg] = useState('');
  const [licenseError, setLicenseError] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  // Handlers
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput.trim()) {
      setFeedbackMsg('Email dan password wajib diisi.');
      setIsError(true);
      return;
    }

    const updated: UserProfile = {
      ...user,
      email: emailInput,
      username: emailInput.split('@')[0],
      isLoggedIn: true,
      isEmailVerified: true,
    };

    onUserUpdated(updated);
    setAuthMode('view_profile');
    setFeedbackMsg('');
    confetti({ particleCount: 70, spread: 60 });
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim() || !emailInput.trim() || !passwordInput.trim()) {
      setFeedbackMsg('Mohon lengkapi seluruh kolom pendaftaran.');
      setIsError(true);
      return;
    }

    if (passwordInput !== confirmPasswordInput) {
      setFeedbackMsg('Password dan konfirmasi password tidak cocok.');
      setIsError(true);
      return;
    }

    const newUser: UserProfile = {
      ...user,
      name: usernameInput,
      username: usernameInput,
      email: emailInput,
      avatar: selectedAvatar,
      learningLevel: selectedLevel,
      learningGoal: selectedGoal,
      isLoggedIn: true,
      isEmailVerified: false,
    };

    onUserUpdated(newUser);
    setAuthMode('view_profile');
    setFeedbackMsg('Pendaftaran berhasil! Tautan verifikasi email telah dikirimkan ke email Anda.');
    setIsError(false);
    confetti({ particleCount: 90, spread: 70 });
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      setFeedbackMsg('Masukkan email terdaftar Anda.');
      setIsError(true);
      return;
    }

    setFeedbackMsg(`Tautan instruksi reset password telah dikirim ke ${emailInput}. Periksa inbox email Anda.`);
    setIsError(false);
  };

  const handleResendEmailVerification = () => {
    setFeedbackMsg(`Email verifikasi baru dikirimkan ke ${user.email}. Klik tautan di email untuk memverifikasi.`);
    setIsError(false);
  };

  const handleSimulateVerifyEmail = () => {
    onUserUpdated({
      ...user,
      isEmailVerified: true,
    });
    setFeedbackMsg('Selamat! Email Anda berhasil diverifikasi. 🎉');
    setIsError(false);
    confetti({ particleCount: 80, spread: 70 });
  };

  const handleSaveProfileEdit = (e: React.FormEvent) => {
    e.preventDefault();
    onUserUpdated({
      ...user,
      name: editUsername,
      username: editUsername,
      avatar: editAvatar,
      learningLevel: editLevel,
      learningGoal: editGoal,
    });
    setIsEditingProfile(false);
    setFeedbackMsg('Profil berhasil diperbarui!');
    setIsError(false);
  };

  const handleLogout = () => {
    onUserUpdated({
      ...user,
      isLoggedIn: false,
    });
    setAuthMode('login');
    setFeedbackMsg('Anda telah keluar dari akun.');
    setIsError(false);
  };

  const handleActivateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputLicenseKey.trim()) return;

    const res = activateLicenseKey(inputLicenseKey, ownerNameInput);
    if (res.success && res.license) {
      setLicenseMsg(res.message);
      setLicenseError(false);
      onLicenseUpdated(res.license);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } else {
      setLicenseMsg(res.message);
      setLicenseError(true);
    }
  };

  const handleGenerateDemoKey = () => {
    const key = generateDemoLicenseKey();
    setInputLicenseKey(key);
    setLicenseMsg(`Kode Demo: ${key}. Klik 'Aktifkan Lisensi VIP' di bawah.`);
    setLicenseError(false);
  };

  return (
    <div className="w-full space-y-5 p-4 pb-28 max-w-lg mx-auto">
      {/* 1. If Logged Out OR switched to Login/Register/Forgot Mode */}
      {(!user.isLoggedIn || authMode !== 'view_profile') && (
        <div className="bg-gradient-to-b from-[#092218] via-[#0B2A1E] to-slate-900 border border-amber-500/30 rounded-3xl p-5 shadow-2xl space-y-4">
          {/* Header Switcher Pills */}
          <div className="flex bg-slate-950 p-1 rounded-2xl border border-amber-500/20 text-xs font-bold">
            <button
              onClick={() => {
                setAuthMode('login');
                setFeedbackMsg('');
              }}
              className={`flex-1 py-2 rounded-xl transition-all ${
                authMode === 'login'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              Masuk (Login)
            </button>
            <button
              onClick={() => {
                setAuthMode('register');
                setFeedbackMsg('');
              }}
              className={`flex-1 py-2 rounded-xl transition-all ${
                authMode === 'register'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              Daftar (Register)
            </button>
          </div>

          {/* Feedback Message Alert */}
          {feedbackMsg && (
            <div
              className={`p-3 rounded-2xl text-xs flex items-center gap-2 border ${
                isError
                  ? 'bg-red-950/80 border-red-500/40 text-red-200'
                  : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
              }`}
            >
              {isError ? (
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              )}
              <span>{feedbackMsg}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {authMode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-3.5 pt-1">
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Email Terdaftar
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-amber-200">
                    Kata Sandi (Password)
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot_password')}
                    className="text-[11px] text-amber-400 hover:underline"
                  >
                    Lupa Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-9 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-amber-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 text-slate-950 font-extrabold rounded-2xl text-xs shadow-lg hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Masuk ke Akun
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {authMode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 pt-1">
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Pilih Avatar Arab
                </label>
                <div className="grid grid-cols-4 gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av.name}
                      type="button"
                      onClick={() => setSelectedAvatar(av.emoji)}
                      className={`p-2 rounded-xl text-center flex flex-col items-center border transition-all ${
                        selectedAvatar === av.emoji
                          ? 'bg-amber-500/20 border-amber-400 scale-105 shadow-md'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-2xl">{av.emoji}</span>
                      <span className="text-[9px] text-amber-200/80 truncate w-full mt-0.5">
                        {av.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Nama Pengguna (Username)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Ahmad Fauzi"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="ahmad@domain.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-amber-200 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-amber-200 mb-1">
                    Ulangi Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Learning Level Selection */}
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Tingkat Kemampuan (Learning Level)
                </label>
                <div className="space-y-1.5">
                  {LEVEL_OPTIONS.map((lvl) => (
                    <button
                      key={lvl.value}
                      type="button"
                      onClick={() => setSelectedLevel(lvl.value)}
                      className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start justify-between ${
                        selectedLevel === lvl.value
                          ? 'bg-amber-500/15 border-amber-400 text-amber-100'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-amber-200">{lvl.label}</div>
                        <div className="text-[10px] text-slate-400">{lvl.desc}</div>
                      </div>
                      {selectedLevel === lvl.value && (
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Learning Goal Selection */}
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Tujuan Belajar (Learning Goal)
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {GOAL_OPTIONS.map((gl) => (
                    <button
                      key={gl.value}
                      type="button"
                      onClick={() => setSelectedGoal(gl.value)}
                      className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                        selectedGoal === gl.value
                          ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-base">{gl.icon}</span>
                      <span className="text-[11px] truncate">{gl.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 text-slate-950 font-extrabold rounded-2xl text-xs shadow-lg hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Buat Akun Sekarang
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD FORM */}
          {authMode === 'forgot_password' && (
            <form onSubmit={handleForgotPasswordSubmit} className="space-y-3.5 pt-1">
              <div className="bg-amber-950/40 p-3 rounded-2xl border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
                🔒 Masukkan email terdaftar Anda untuk menerima tautan instruksi pembuatan password baru.
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Email Akun
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className="flex-1 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 font-semibold rounded-xl text-xs hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-2.5 bg-amber-400 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-300"
                >
                  Kirim Instruksi Reset
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* 2. PROFILE DASHBOARD (When Logged In) */}
      {user.isLoggedIn && authMode === 'view_profile' && (
        <div className="space-y-4">
          {/* Main User Profile Card */}
          <div className="bg-gradient-to-r from-emerald-950 via-[#0B281D] to-slate-900 border border-emerald-500/40 rounded-3xl p-5 shadow-2xl relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-600 p-0.5 shadow-lg flex items-center justify-center">
                    <div className="w-full h-full bg-[#081F17] rounded-[14px] flex items-center justify-center text-3xl">
                      {user.avatar || '👳‍♂️'}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-extrabold text-amber-100">{user.name}</h2>
                    {license.isActivated && (
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                        <Crown className="w-3 h-3" /> VIP
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-amber-200/70">{user.email || 'ahmad.fauzi@alfashih.id'}</p>

                  {/* Verification Status Badge */}
                  <div className="pt-0.5 flex items-center gap-2">
                    {user.isEmailVerified ? (
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified Email
                      </span>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-orange-300 bg-orange-950/80 px-2 py-0.5 rounded-md border border-orange-500/30 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-orange-400" /> Belum Verifikasi
                        </span>
                        <button
                          onClick={handleSimulateVerifyEmail}
                          className="text-[10px] text-amber-400 font-bold underline hover:text-amber-300"
                        >
                          [Verifikasi]
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Edit Profile Button */}
              <button
                onClick={() => {
                  setEditUsername(user.name);
                  setEditAvatar(user.avatar || '👳‍♂️');
                  setEditLevel(user.learningLevel);
                  setEditGoal(user.learningGoal);
                  setIsEditingProfile(true);
                }}
                className="p-2 bg-slate-900/90 border border-amber-500/30 text-amber-300 rounded-xl hover:bg-slate-800 transition-all shadow-sm"
                title="Edit Profil"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Detail Badges Grid */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-emerald-500/20 text-xs">
              <div className="bg-slate-950/60 p-2.5 rounded-xl border border-emerald-500/20">
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-amber-400" /> Level Belajar:
                </div>
                <div className="text-xs font-bold text-amber-200 mt-0.5 truncate">
                  {user.learningLevel}
                </div>
              </div>

              <div className="bg-slate-950/60 p-2.5 rounded-xl border border-emerald-500/20">
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Target className="w-3 h-3 text-emerald-400" /> Target Utama:
                </div>
                <div className="text-xs font-bold text-emerald-300 mt-0.5 truncate">
                  {user.learningGoal}
                </div>
              </div>
            </div>

            {/* Gamification Stats */}
            <div className="flex items-center justify-around bg-slate-950/80 rounded-2xl p-3 mt-3 border border-amber-500/20 text-xs">
              <div className="text-center">
                <span className="text-[10px] text-slate-400 block">Total XP</span>
                <span className="font-extrabold text-amber-400 text-sm flex items-center justify-center gap-1">
                  <Zap className="w-3.5 h-3.5 fill-amber-400" /> {user.xp}
                </span>
              </div>
              <div className="h-6 w-px bg-slate-800" />
              <div className="text-center">
                <span className="text-[10px] text-slate-400 block">Streak Harian</span>
                <span className="font-extrabold text-orange-400 text-sm flex items-center justify-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-orange-400" /> {user.streakDays} Hari
                </span>
              </div>
            </div>

            {/* AI Placement Test Status Card */}
            <div className="mt-3 bg-slate-950/80 rounded-2xl p-3.5 border border-amber-500/20 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-amber-200 font-extrabold flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-amber-400" /> AI Placement Test Level
                </span>
                {user.placementResult ? (
                  <span className="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full text-[10px]">
                    {user.placementResult.levelBadge}
                  </span>
                ) : (
                  <span className="text-slate-400 text-[10px]">Belum Diuji</span>
                )}
              </div>

              {user.placementResult ? (
                <div className="bg-[#081F17] p-2.5 rounded-xl border border-emerald-500/30 grid grid-cols-3 gap-1 text-center text-[10px]">
                  <div>
                    <span className="text-slate-400 block">Reading</span>
                    <span className="font-bold text-amber-300">{user.placementResult.breakdown.reading}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Vocabulary</span>
                    <span className="font-bold text-amber-300">{user.placementResult.breakdown.vocabulary}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Grammar</span>
                    <span className="font-bold text-amber-300">{user.placementResult.breakdown.grammar}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Listening</span>
                    <span className="font-bold text-emerald-300">{user.placementResult.breakdown.listening}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Speaking</span>
                    <span className="font-bold text-emerald-300">{user.placementResult.breakdown.speaking}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Writing</span>
                    <span className="font-bold text-emerald-300">{user.placementResult.breakdown.writing}%</span>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-slate-300">
                  Uji kemampuan bahasa Arab Anda untuk mendapatkan badge level resmi & AI Personalized Path.
                </p>
              )}

              {onOpenPlacementTest && (
                <button
                  onClick={onOpenPlacementTest}
                  className="w-full mt-1 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-extrabold rounded-xl text-xs hover:brightness-110 transition-all flex items-center justify-center gap-1 shadow-sm"
                >
                  <span>{user.placementResult ? 'Buka / Ulangi Assessment AI' : 'Mulai Placement Test AI'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Unverified Email Action Banner */}
            {!user.isEmailVerified && (
              <div className="mt-3 p-3 bg-amber-950/40 border border-amber-500/30 rounded-2xl flex items-center justify-between text-xs text-amber-200">
                <span>Verifikasi email untuk mencadangkan progres belajar Anda.</span>
                <button
                  onClick={handleResendEmailVerification}
                  className="px-2.5 py-1 bg-amber-400 text-slate-950 font-bold rounded-lg shrink-0 text-[11px]"
                >
                  Kirim Ulang
                </button>
              </div>
            )}
          </div>

          {/* License & VIP Management Section */}
          <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-900 border border-amber-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <h3 className="text-sm font-bold text-amber-200 flex items-center gap-2">
                <Key className="w-4 h-4 text-amber-400" />
                Status Lisensi Kemitraan VIP
              </h3>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-xl border border-emerald-500/30">
                {license.isActivated ? 'VIP Aktif' : 'Free Trial'}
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
              <form onSubmit={handleActivateLicense} className="space-y-3">
                <div className="bg-amber-950/30 p-3 rounded-2xl border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
                  🔑 Masukkan License Key resmi Anda untuk membuka akses penuh seluruh modul dan percakapan AI tanpa batas.
                </div>

                <div>
                  <label className="block text-xs text-amber-200 mb-1">Nama Pemilik Lisensi</label>
                  <input
                    type="text"
                    value={ownerNameInput}
                    onChange={(e) => setOwnerNameInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs text-amber-200 mb-1">Kode Lisensi VIP</label>
                  <input
                    type="text"
                    value={inputLicenseKey}
                    onChange={(e) => setInputLicenseKey(e.target.value)}
                    placeholder="Contoh: ALFA-VIP-2026-9999"
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-3 py-2 text-xs font-mono text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                </div>

                {licenseMsg && (
                  <div
                    className={`p-2.5 rounded-xl text-xs border ${
                      licenseError
                        ? 'bg-red-950 border-red-500/40 text-red-200'
                        : 'bg-emerald-950 border-emerald-500/40 text-emerald-200'
                    }`}
                  >
                    {licenseMsg}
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
                  onClick={handleGenerateDemoKey}
                  className="w-full py-2 bg-slate-900 border border-slate-800 text-amber-300 text-xs rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5"
                >
                  <Gift className="w-3.5 h-3.5 text-amber-400" />
                  <span>Hasilkan Key Demo Percobaan Gratis</span>
                </button>
              </form>
            )}
          </div>

          {/* Logout Action Card */}
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-red-950/40 border border-red-500/30 hover:bg-red-900/60 text-red-300 font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar dari Akun (Logout)</span>
          </button>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      {isEditingProfile && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0B251B] border-2 border-amber-400/80 rounded-3xl p-5 shadow-2xl space-y-4 text-amber-50 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-amber-500/20 pb-3">
              <h3 className="text-sm font-bold text-amber-200 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-amber-400" />
                Edit Profil Pembelajar
              </h3>
              <button
                onClick={() => setIsEditingProfile(false)}
                className="text-xs text-slate-400 hover:text-amber-300"
              >
                Batal
              </button>
            </div>

            <form onSubmit={handleSaveProfileEdit} className="space-y-4">
              {/* Avatar Selection */}
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Pilih Avatar
                </label>
                <div className="grid grid-cols-4 gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av.name}
                      type="button"
                      onClick={() => setEditAvatar(av.emoji)}
                      className={`p-2 rounded-xl text-center flex flex-col items-center border transition-all ${
                        editAvatar === av.emoji
                          ? 'bg-amber-500/20 border-amber-400 scale-105 shadow-md'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-2xl">{av.emoji}</span>
                      <span className="text-[9px] text-amber-200/80 truncate w-full mt-0.5">
                        {av.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Username Input */}
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Nama Pengguna (Username)
                </label>
                <input
                  type="text"
                  required
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Level Selection */}
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Tingkat Kemampuan
                </label>
                <div className="space-y-1">
                  {LEVEL_OPTIONS.map((lvl) => (
                    <button
                      key={lvl.value}
                      type="button"
                      onClick={() => setEditLevel(lvl.value)}
                      className={`w-full p-2 rounded-xl border text-left transition-all ${
                        editLevel === lvl.value
                          ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs">{lvl.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Goal Selection */}
              <div>
                <label className="block text-xs font-semibold text-amber-200 mb-1">
                  Tujuan Belajar Utama
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {GOAL_OPTIONS.map((gl) => (
                    <button
                      key={gl.value}
                      type="button"
                      onClick={() => setEditGoal(gl.value)}
                      className={`p-2 rounded-xl border text-left flex items-center gap-1.5 transition-all ${
                        editGoal === gl.value
                          ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-base">{gl.icon}</span>
                      <span className="text-[11px] truncate">{gl.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="flex-1 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 font-semibold rounded-xl text-xs hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-2.5 bg-amber-400 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-300"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0B1E17] border-2 border-amber-400/80 rounded-3xl p-6 text-center space-y-4 shadow-[0_0_50px_rgba(212,175,55,0.4)] text-amber-50 relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-emerald-500 mx-auto p-1 flex items-center justify-center shadow-lg">
              <Award className="w-8 h-8 text-slate-950" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300">
                Sertifikat Kelulusan Resmi
              </span>
              <h3 className="text-lg font-bold text-amber-100">Al-Fashih AI Arabic Academy</h3>
              <p className="text-xs text-amber-200/80">Diberikan secara terhormat kepada:</p>
            </div>

            <div className="text-xl font-serif font-bold text-amber-300 py-2 border-y border-amber-500/30">
              {license.ownerName || user.name}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Atas penyelesaian modul kemahiran Bahasa Arab Fusha interaktif meliputi Reading
              (Qira'ah), Writing (Kitabah), Speaking (Kalam), dan AI Live Conversation.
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
