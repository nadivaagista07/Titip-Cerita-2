import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  Eye,
  EyeOff,
  HeartHandshake,
  Mail,
  MessageSquare,
  BookOpen,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { ALL_INTERESTS, calculateAgeFromIso, formatIndonesianDate } from '../data/seedData';
import { ServiceType, UserProfile } from '../types';
import { TopHeader } from '../components/LayoutChrome';
import { GoogleLogo, MintMascot, PurpleMascot, TitipCeritaLogoMark } from '../components/Mascots';

/* -------------------------------------------------------------------------- */
/* 1. SPLASH SCREEN                                                           */
/* -------------------------------------------------------------------------- */
const SPLASH_SLIDES = [
  {
    headline: 'Ruang kecil untuk cerita besar.',
    line1: 'Didengar tanpa dihakimi.',
    line2: 'Ditemani jadi diri sendiri.',
  },
  {
    headline: 'Temukan teman yang sefrekuensi.',
    line1: 'Pilih Story, Chat, atau Study.',
    line2: 'Atur ritmemu sendiri.',
  },
  {
    headline: 'Ceritamu aman bersama kami.',
    line1: 'Privasi terjaga sejak awal.',
    line2: 'Ruang hangat untuk saling menemani.',
  },
];

export const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SPLASH_SLIDES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const current = SPLASH_SLIDES[slideIdx];

  return (
    <div
      onClick={onDone}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onDone();
      }}
      aria-label="Ketuk untuk masuk ke TitipCerita"
      className="min-h-screen tc-canvas-bg flex flex-col items-center justify-between px-6 py-12 cursor-pointer select-none"
    >
      {/* Top Logo Section */}
      <div className="flex flex-col items-center pt-4">
        <div className="w-16 h-16 rounded-[20px] bg-white tc-card-shadow flex items-center justify-center mb-4 ring-1 ring-[#172030]/[0.04]">
          <TitipCeritaLogoMark className="w-10 h-10" />
        </div>
        <h1 className="text-[36px] font-extrabold text-[#111827] tracking-[-0.03em] leading-tight">
          TitipCerita
        </h1>
        <p className="text-[17px] font-medium text-[#2A3446] mt-2">Lagi butuh teman?</p>
      </div>

      {/* Center Mascots with Speech Bubbles */}
      <div className="relative w-full max-w-[340px] flex flex-col items-center my-6">
        <div className="w-full rounded-full bg-white/45 py-8 px-3 relative flex items-end justify-center gap-3">
          {/* Left Mascot + Bubble */}
          <div className="relative flex flex-col items-center">
            <div className="mb-3 -ml-4 bg-white px-4 py-2.5 rounded-2xl tc-card-shadow text-[13px] font-medium text-[#172030] relative whitespace-nowrap">
              Aku di sini, kok.
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
            </div>
            <PurpleMascot className="w-32 h-32" />
          </div>

          {/* Right Mascot + Bubble */}
          <div className="relative flex flex-col items-center">
            <div className="mb-3 -mr-3 bg-white px-4 py-2.5 rounded-2xl tc-card-shadow text-[13px] font-medium text-[#172030] relative whitespace-nowrap">
              Cerita aja dulu :)
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
            </div>
            <MintMascot className="w-32 h-32" />
          </div>
        </div>
      </div>

      {/* Bottom Tagline & Dots */}
      <div className="flex flex-col items-center text-center pb-4">
        <h2 className="text-[19px] font-bold text-[#172030] tracking-[-0.01em] mb-2">
          {current.headline}
        </h2>
        <p className="text-[13px] text-[#4B5668] leading-relaxed">
          {current.line1}
          <br />
          {current.line2}
        </p>

        <div
          className="flex items-center gap-2 mt-6"
          onClick={(e) => e.stopPropagation()}
        >
          {SPLASH_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === slideIdx ? 'w-4 bg-[#172030]' : 'w-1.5 bg-[#9AA6B8]/60'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDone();
          }}
          className="mt-5 text-[12px] font-semibold text-[#525E70] hover:text-[#172030] transition-colors"
        >
          Ketuk layar untuk mulai →
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. LOGIN SCREEN                                                            */
/* -------------------------------------------------------------------------- */
interface LoginScreenProps {
  onLogin: (email: string) => void;
  onGoogleLogin: () => void;
  onGoRegister: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  onGoogleLogin,
  onGoRegister,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Masukkan email kamu terlebih dahulu.');
      return;
    }
    if (!password.trim()) {
      setError('Masukkan kata sandi kamu.');
      return;
    }
    setError('');
    onLogin(email.trim());
  };

  return (
    <div className="min-h-screen tc-canvas-bg flex flex-col items-center px-5 pt-7 pb-8">
      {/* Brand Title */}
      <div className="flex items-center gap-2.5 mb-3">
        <TitipCeritaLogoMark className="w-8 h-8" />
        <span className="text-[28px] font-extrabold text-[#111827] tracking-[-0.03em]">
          TitipCerita
        </span>
      </div>

      {/* Mascot Pair */}
      <div className="flex items-end justify-center gap-1 mb-3">
        <PurpleMascot className="w-24 h-24" />
        <MintMascot className="w-24 h-24" />
      </div>

      {/* Heading */}
      <h1 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] text-center">
        Senang kamu di sini.
      </h1>
      <p className="text-[13.5px] text-[#4B5668] text-center mt-1 mb-5">
        Masuk dan temukan teman untuk harimu.
      </p>

      {/* White Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full bg-white rounded-[28px] p-5 tc-card-shadow"
      >
        <div className="mb-4">
          <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
            Email
          </label>
          <div className="relative flex items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full h-12 rounded-[18px] border border-[#E6EAF2] bg-white pl-4 pr-11 text-[14px] text-[#172030] placeholder:text-[#8894A7] focus:outline-none focus:border-[#8FA3E8]"
            />
            <Mail className="w-[18px] h-[18px] text-[#525E70] absolute right-4 pointer-events-none" />
          </div>
        </div>

        <div className="mb-2.5">
          <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
            Kata sandi
          </label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full h-12 rounded-[18px] border border-[#E6EAF2] bg-white pl-4 pr-11 text-[14px] text-[#172030] placeholder:text-[#8894A7] focus:outline-none focus:border-[#8FA3E8]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              aria-label="Tampilkan atau sembunyikan kata sandi"
              className="absolute right-3.5 p-1 text-[#525E70] hover:text-[#172030]"
            >
              {showPassword ? (
                <Eye className="w-[18px] h-[18px]" />
              ) : (
                <EyeOff className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>
        </div>

        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={() => {
              setResetEmail(email);
              setResetSent(false);
              setForgotOpen(true);
            }}
            className="text-[12.5px] font-semibold text-[#172030] hover:underline"
          >
            Lupa kata sandi?
          </button>
        </div>

        {error && (
          <p className="text-[12.5px] text-[#B94A3E] bg-[#FBECEB] rounded-xl px-3 py-2 mb-3">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full h-12 rounded-full tc-btn-primary active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030]"
        >
          Masuk
        </button>

        <div className="text-center text-[12.5px] text-[#6E7B8F] my-3.5">
          atau masuk dengan
        </div>

        <button
          type="button"
          onClick={onGoogleLogin}
          className="w-full h-12 rounded-full bg-white border border-[#E6EAF2] hover:bg-[#F8FAFD] active:scale-[0.99] transition-all text-[14px] font-semibold text-[#172030] flex items-center justify-center gap-2.5"
        >
          <GoogleLogo className="w-5 h-5" />
          Lanjutkan dengan Google
        </button>
      </form>

      {/* Bottom Links */}
      <div className="mt-6 text-center">
        <p className="text-[13.5px] text-[#3B4659]">
          Belum punya akun?{' '}
          <button
            type="button"
            onClick={onGoRegister}
            className="font-bold text-[#172030] hover:underline"
          >
            Daftar dulu
          </button>
        </p>
        <p className="text-[11.5px] text-[#525E70] mt-2.5">
          Ceritamu pribadi. Kamu yang pegang kendali.
        </p>
      </div>

      {/* Reset Password Sheet */}
      {forgotOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setForgotOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[16px] font-bold text-[#172030]">Atur ulang kata sandi</h2>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center text-[#525E70]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[13px] text-[#525E70] mb-4">
              Kami akan mengirimkan tautan pemulihan kata sandi ke email yang terdaftar.
            </p>
            {resetSent ? (
              <div className="bg-[#DCEAE3] rounded-2xl p-3.5 text-[13px] text-[#172030] mb-3">
                Tautan pemulihan dikirim ke <strong>{resetEmail || 'email kamu'}</strong>. Periksa
                kotak masuk atau folder spam.
              </div>
            ) : (
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full h-11 rounded-[16px] border border-[#E6EAF2] px-4 text-[14px] mb-3 focus:outline-none focus:border-[#8FA3E8]"
              />
            )}
            <button
              type="button"
              onClick={() => {
                if (resetSent) setForgotOpen(false);
                else setResetSent(true);
              }}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              {resetSent ? 'Mengerti' : 'Kirim tautan pemulihan'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. REGISTER SCREEN                                                         */
/* -------------------------------------------------------------------------- */
interface RegisterScreenProps {
  onBack: () => void;
  onGoLogin: () => void;
  onGoogleRegister: () => void;
  onRegister: (payload: { name: string; email: string; birthDate: string }) => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onBack,
  onGoLogin,
  onGoogleRegister,
  onRegister,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('2005-05-12');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Isi nama panggilanmu terlebih dahulu.');
      return;
    }
    if (!email.trim()) {
      setError('Isi alamat email yang aktif.');
      return;
    }
    if (password.length < 8) {
      setError('Kata sandi minimal 8 karakter.');
      return;
    }
    if (!agreed) {
      setError('Centang persetujuan Syarat & Kebijakan Privasi untuk melanjutkan.');
      return;
    }
    setError('');
    onRegister({ name: name.trim(), email: email.trim(), birthDate });
  };

  return (
    <div className="min-h-screen tc-canvas-bg pb-8">
      <TopHeader title="Buat akun" onBack={onBack} />

      <div className="px-5 flex flex-col items-center">
        <div className="flex items-end justify-center gap-1 mb-2">
          <PurpleMascot className="w-20 h-20" />
          <MintMascot className="w-20 h-20" />
        </div>

        <h2 className="text-[25px] font-bold text-[#172030] tracking-[-0.02em] text-center">
          Mulai dari kenalan, yuk.
        </h2>
        <p className="text-[13px] text-[#4B5668] text-center mt-1 mb-5">
          Sedikit tentang kamu, supaya terasa lebih dekat.
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full bg-white rounded-[28px] p-5 tc-card-shadow"
        >
          <div className="mb-3.5">
            <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
              Nama panggilan
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alya"
                className="w-full h-11 rounded-[16px] border border-[#E6EAF2] pl-4 pr-11 text-[14px] text-[#172030] placeholder:text-[#8894A7] focus:outline-none focus:border-[#8FA3E8]"
              />
              <UserIcon className="w-[17px] h-[17px] text-[#525E70] absolute right-4 pointer-events-none" />
            </div>
          </div>

          <div className="mb-3.5">
            <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
              Email
            </label>
            <div className="relative flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alya@email.com"
                className="w-full h-11 rounded-[16px] border border-[#E6EAF2] pl-4 pr-11 text-[14px] text-[#172030] placeholder:text-[#8894A7] focus:outline-none focus:border-[#8FA3E8]"
              />
              <Mail className="w-[17px] h-[17px] text-[#525E70] absolute right-4 pointer-events-none" />
            </div>
          </div>

          <div className="mb-3.5">
            <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
              Tanggal lahir
            </label>
            <div className="relative flex items-center">
              <div className="w-full h-11 rounded-[16px] border border-[#E6EAF2] pl-4 pr-11 text-[14px] text-[#525E70] flex items-center bg-white">
                {formatIndonesianDate(birthDate)}
              </div>
              <input
                type="date"
                value={birthDate}
                max="2015-12-31"
                onChange={(e) => setBirthDate(e.target.value)}
                aria-label="Pilih tanggal lahir"
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <Calendar className="w-[17px] h-[17px] text-[#525E70] absolute right-4 pointer-events-none" />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
              Kata sandi
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="w-full h-11 rounded-[16px] border border-[#E6EAF2] pl-4 pr-11 text-[14px] text-[#172030] placeholder:text-[#8894A7] focus:outline-none focus:border-[#8FA3E8]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3.5 p-1 text-[#525E70]"
                aria-label="Lihat kata sandi"
              >
                {showPassword ? (
                  <Eye className="w-[17px] h-[17px]" />
                ) : (
                  <EyeOff className="w-[17px] h-[17px]" />
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAgreed((a) => !a)}
            className="flex items-start gap-2.5 text-left mb-4"
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                agreed
                  ? 'border-[#172030] bg-white text-[#172030]'
                  : 'border-[#9BA7BA] bg-white'
              }`}
            >
              {agreed && <Check className="w-3 h-3" strokeWidth={2.5} />}
            </span>
            <span className="text-[12px] text-[#3B4659] leading-snug">
              Saya menyetujui Syarat &amp; Kebijakan Privasi TitipCerita.
            </span>
          </button>

          {error && (
            <p className="text-[12.5px] text-[#B94A3E] bg-[#FBECEB] rounded-xl px-3 py-2 mb-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030]"
          >
            Daftar &amp; lanjutkan
          </button>

          <div className="text-center text-[12.5px] text-[#6E7B8F] my-3">atau</div>

          <button
            type="button"
            onClick={onGoogleRegister}
            className="w-full h-12 rounded-full bg-white border border-[#E6EAF2] hover:bg-[#F8FAFD] text-[14px] font-semibold text-[#172030] flex items-center justify-center gap-2.5"
          >
            <GoogleLogo className="w-5 h-5" />
            Lanjutkan dengan Google
          </button>
        </form>

        <p className="text-[13.5px] text-[#3B4659] mt-5">
          Sudah punya akun?{' '}
          <button
            type="button"
            onClick={onGoLogin}
            className="font-bold text-[#172030] hover:underline"
          >
            Masuk
          </button>
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. ONBOARDING: STEP 1 (AGE CHECK & GUARDIAN CONSENT)                       */
/* -------------------------------------------------------------------------- */
export const OnboardingAgeScreen: React.FC<{
  user: UserProfile;
  onBack: () => void;
  onUpdateBirthDate: (iso: string, guardianApproved: boolean) => void;
  onNext: () => void;
}> = ({ user, onBack, onUpdateBirthDate, onNext }) => {
  const [birthDate, setBirthDate] = useState(user.birthDate);
  const [guardianChecked, setGuardianChecked] = useState(true);
  const age = calculateAgeFromIso(birthDate);
  const isMinor = age < 18;
  const isTooYoung = age < 13;

  const handleDateChange = (iso: string) => {
    setBirthDate(iso);
    onUpdateBirthDate(iso, calculateAgeFromIso(iso) >= 18 || guardianChecked);
  };

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Kenalan dulu" onBack={onBack} />

      <div className="px-5">
        {/* 3-Segment Stepper */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          <div className="h-1 rounded-full bg-[#8FA3E8]" />
          <div className="h-1 rounded-full bg-[#DDE3F0]" />
          <div className="h-1 rounded-full bg-[#DDE3F0]" />
        </div>
        <p className="text-[11px] font-semibold tracking-wide text-[#525E70] uppercase mb-5">
          LANGKAH 1 DARI 3
        </p>

        <div className="flex justify-center mb-5">
          <MintMascot className="w-28 h-28" />
        </div>

        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight mb-2">
          {isMinor ? 'Bertumbuh bersama, merasa aman.' : 'Tempat yang pas untuk usiamu.'}
        </h2>
        <p className="text-[13.5px] text-[#4B5668] leading-relaxed mb-5">
          Tanggal lahirmu hanya untuk keperluan akun dan tidak ditampilkan di profil publik.
        </p>

        <label className="block text-[13px] font-semibold text-[#172030] mb-1.5">
          Tanggal lahir
        </label>
        <div className="relative flex items-center mb-4">
          <div className="w-full h-12 rounded-[18px] bg-white tc-card-shadow pl-4 pr-11 text-[14px] text-[#525E70] flex items-center">
            {formatIndonesianDate(birthDate)}
          </div>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => handleDateChange(e.target.value)}
            aria-label="Ubah tanggal lahir"
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          <Calendar className="w-[18px] h-[18px] text-[#525E70] absolute right-4 pointer-events-none" />
        </div>

        {/* Dynamic Age Feedback Card */}
        {isTooYoung ? (
          <div className="rounded-[20px] bg-[#EFE2E1] p-4 mb-5 flex items-start gap-3">
            <HeartHandshake className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" />
            <div>
              <p className="text-[13.5px] font-bold text-[#172030]">
                Kamu berusia {age} tahun
              </p>
              <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
                Saat ini TitipCerita tersedia untuk usia 13 tahun ke atas dengan pendampingan wali.
              </p>
            </div>
          </div>
        ) : isMinor ? (
          <>
            <div className="rounded-[20px] bg-[#EFE2E1] p-4 mb-4 flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" />
              <div>
                <p className="text-[13.5px] font-bold text-[#172030]">
                  Kamu berusia {age} tahun
                </p>
                <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
                  Minta persetujuan orang tua atau wali sebelum memakai layanan. Isi ceritamu tetap
                  pribadi sesuai Kebijakan Privasi.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setGuardianChecked((c) => !c)}
              className="flex items-start gap-2.5 text-left mb-5"
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                  guardianChecked ? 'border-[#172030] bg-white' : 'border-[#9BA7BA] bg-white'
                }`}
              >
                {guardianChecked && <Check className="w-3 h-3 text-[#172030]" strokeWidth={2.5} />}
              </span>
              <span className="text-[13px] text-[#3B4659] leading-snug">
                Aku sudah mendapat persetujuan orang tua atau wali.
              </span>
            </button>
          </>
        ) : (
          <div className="rounded-[20px] bg-[#DCEAE3] p-4 mb-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" />
            <div>
              <p className="text-[13.5px] font-bold text-[#172030]">
                Kamu berusia {age} tahun. Selamat datang!
              </p>
              <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
                Kamu bisa melanjutkan. Ruang ini untuk saling mendengar, bukan layanan psikologi
                atau krisis.
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          disabled={isTooYoung || (isMinor && !guardianChecked)}
          onClick={() => {
            onUpdateBirthDate(birthDate, !isMinor || guardianChecked);
            onNext();
          }}
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] disabled:opacity-50 active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030]"
        >
          {isMinor ? 'Saya sudah mendapat izin' : 'Lanjutkan'}
        </button>

        {/* Quick toggle helper for previewing 17yo consent flow vs 21yo flow */}
        <div className="mt-4 text-center">
          <p className="text-[11.5px] text-[#525E70]">
            Data usia dipakai untuk menjaga ruang tetap aman.
          </p>
          <button
            type="button"
            onClick={() =>
              handleDateChange(isMinor ? '2005-05-12' : '2009-05-12')
            }
            className="mt-2 text-[11px] font-medium text-[#6E7B8F] underline hover:text-[#172030]"
          >
            {isMinor ? 'Coba tanggal lahir 21 tahun' : 'Pratinjau verifikasi usia 17 tahun'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. ONBOARDING: STEP 2 (KEBUTUHAN)                                          */
/* -------------------------------------------------------------------------- */
export const OnboardingNeedScreen: React.FC<{
  selectedNeed: ServiceType;
  onSelectNeed: (need: ServiceType) => void;
  onBack: () => void;
  onNext: () => void;
}> = ({ selectedNeed, onSelectNeed, onBack, onNext }) => {
  const options: {
    id: ServiceType;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'Story',
      desc: 'Berbagi cerita, tanpa takut dihakimi.',
      icon: HeartHandshake,
    },
    {
      id: 'Chat',
      desc: 'Ngobrol ringan, biar tidak sendirian.',
      icon: MessageSquare,
    },
    {
      id: 'Study',
      desc: 'Teman fokus dan belajar bareng.',
      icon: BookOpen,
    },
  ];

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Kenalan dulu" onBack={onBack} />

      <div className="px-5">
        <div className="grid grid-cols-3 gap-2 mb-2">
          <div className="h-1 rounded-full bg-[#8FA3E8]" />
          <div className="h-1 rounded-full bg-[#8FA3E8]" />
          <div className="h-1 rounded-full bg-[#DDE3F0]" />
        </div>
        <p className="text-[11px] font-semibold tracking-wide text-[#525E70] uppercase mb-5">
          LANGKAH 2 DARI 3
        </p>

        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight mb-2">
          Hari ini, kamu butuh apa?
        </h2>
        <p className="text-[13.5px] text-[#4B5668] leading-relaxed mb-5">
          Pilih yang paling kamu butuhkan. Nanti boleh berubah, kok.
        </p>

        <div className="space-y-3.5 mb-5">
          {options.map((item) => {
            const Icon = item.icon;
            const active = selectedNeed === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNeed(item.id)}
                className={`w-full text-left rounded-[22px] p-4 flex items-center justify-between transition-all ${
                  active
                    ? 'bg-[#D7E0FA] border-2 border-[#8FA3E8]'
                    : 'bg-white border-2 border-transparent tc-card-shadow hover:bg-[#FAFBFD]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-[#172030] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[16px] font-bold text-[#172030]">{item.id}</div>
                    <div className="text-[12.5px] text-[#4B5668] mt-0.5">{item.desc}</div>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 ${
                    active ? 'border-[#172030]' : 'border-[#6E7B8F]'
                  }`}
                >
                  {active && <div className="w-3 h-3 rounded-full bg-[#172030]" />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-[20px] bg-[#DCEAE3] p-4 mb-6 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" />
          <div>
            <p className="text-[13.5px] font-bold text-[#172030]">
              Tidak harus tahu semua jawabannya
            </p>
            <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
              Mulai dari obrolan kecil juga boleh. Kamu menentukan ritmemu sendiri.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030]"
        >
          Lanjutkan
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. ONBOARDING: STEP 3 (MINAT)                                              */
/* -------------------------------------------------------------------------- */
export const OnboardingInterestsScreen: React.FC<{
  selectedInterests: string[];
  onToggleInterest: (interest: string) => void;
  onBack: () => void;
  onFinish: () => void;
}> = ({ selectedInterests, onToggleInterest, onBack, onFinish }) => {
  const canProceed = selectedInterests.length >= 3;

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Kenalan dulu" onBack={onBack} />

      <div className="px-5">
        <div className="grid grid-cols-3 gap-2 mb-2">
          <div className="h-1 rounded-full bg-[#8FA3E8]" />
          <div className="h-1 rounded-full bg-[#8FA3E8]" />
          <div className="h-1 rounded-full bg-[#8FA3E8]" />
        </div>
        <p className="text-[11px] font-semibold tracking-wide text-[#525E70] uppercase mb-4">
          LANGKAH 3 DARI 3
        </p>

        <div className="flex justify-center mb-4">
          <PurpleMascot className="w-28 h-28" />
        </div>

        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight mb-2">
          Temukan kecocokan dari hal-hal sederhana.
        </h2>
        <p className="text-[13.5px] text-[#4B5668] leading-relaxed mb-5">
          Pilih minimal 3 minat agar kami bisa mengenalkan buddy yang sesuai.
        </p>

        <div className="flex flex-wrap gap-2.5 mb-5">
          {ALL_INTERESTS.map((interest) => {
            const active = selectedInterests.includes(interest);
            return (
              <button
                key={interest}
                type="button"
                onClick={() => onToggleInterest(interest)}
                className={`px-4 py-2.5 rounded-full text-[13.5px] transition-all min-h-[40px] ${
                  active
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                    : 'bg-white text-[#3B4659] font-medium tc-card-shadow hover:bg-[#F7F9FD]'
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>

        <p className="text-[12.5px] font-semibold text-[#172030] mb-4">
          {canProceed
            ? `Pilih ${selectedInterests.length} minat, bisa diubah kapan saja di Profil`
            : `Pilih ${3 - selectedInterests.length} minat lagi (minimal 3)`}
        </p>

        <button
          type="button"
          disabled={!canProceed}
          onClick={onFinish}
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] disabled:opacity-50 active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030]"
        >
          Temukan teman ceritaku
        </button>

        <p className="text-[11.5px] text-[#525E70] text-center mt-4">
          Tidak perlu jadi siapa-siapa. Cukup jadi kamu.
        </p>
      </div>
    </div>
  );
};
