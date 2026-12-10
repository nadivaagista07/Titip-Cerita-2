import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Clock,
  Coffee,
  Flag,
  HeartHandshake,
  Leaf,
  Lock,
  Pause,
  Play,
  Plus,
  X,
} from 'lucide-react';
import { formatTimer } from '../data/seedData';
import { SessionBooking } from '../types';
import { MascotAvatar, VerifiedBadge } from '../components/Mascots';

interface SessionRoomProps {
  session: SessionBooking;
  userName: string;
  onBack: () => void;
  onSendMessage: (sessionId: string, text: string) => void;
  onOpenProfessionalHelp: () => void;
  onEndSession: (sessionId: string) => void;
}

const QUICK_PROMPTS = [
  'Hari ini rasanya lumayan melelahkan.',
  'Aku bingung mau mulai cerita dari mana.',
  'Target kecilku sekarang cuma mau tenang dulu.',
];

export const SessionRoomScreen: React.FC<SessionRoomProps> = ({
  session,
  userName,
  onBack,
  onSendMessage,
  onOpenProfessionalHelp,
  onEndSession,
}) => {
  const [input, setInput] = useState('');
  const [sessionSeconds, setSessionSeconds] = useState(
    session.remainingSeconds > 0 ? session.remainingSeconds : session.durationMinutes * 60
  );
  const [isTyping, setIsTyping] = useState(false);
  const [promptPickerOpen, setPromptPickerOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  // Study Room Pomodoro state (17:10 left out of 25:00 focus matching screenshot)
  const [pomoMode, setPomoMode] = useState<'focus' | 'break'>('focus');
  const [pomoRunning, setPomoRunning] = useState(true);
  const [pomoSeconds, setPomoSeconds] = useState(17 * 60 + 10);
  const totalPomoSeconds = pomoMode === 'focus' ? 25 * 60 : 5 * 60;

  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSessionSeconds(
      session.remainingSeconds > 0 ? session.remainingSeconds : session.durationMinutes * 60
    );
  }, [session.id, session.remainingSeconds, session.durationMinutes]);

  useEffect(() => {
    const t = setInterval(() => {
      setSessionSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (session.service !== 'Study' || !pomoRunning) return;
    const t = setInterval(() => {
      setPomoSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [session.service, pomoRunning]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages.length, isTyping]);

  const handleSend = (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;
    onSendMessage(session.id, clean);
    if (!textToSend) setInput('');
    setPromptPickerOpen(false);
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1300);
  };

  // Circle SVG math for Pomodoro ring
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const elapsedFraction = Math.max(0, Math.min(1, 1 - pomoSeconds / totalPomoSeconds));
  const strokeDashoffset = circumference * (1 - elapsedFraction);

  return (
    <div className="min-h-screen tc-canvas-bg flex flex-col">
      {/* Top Bar */}
      <header className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#172030] hover:bg-white/60 shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <MascotAvatar variant={session.buddyMascot} size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-[16px] font-bold text-[#172030] truncate">
                {session.buddyName}
              </span>
              <VerifiedBadge variant="check" />
            </div>
            <p className="text-[11.5px] text-[#4B5668] truncate">
              {session.service} · {session.durationLabel} · Terhubung
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setReportOpen(true)}
          aria-label="Laporkan percakapan"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#3B4659] hover:bg-white/60 shrink-0"
        >
          <Flag className="w-[18px] h-[18px]" />
        </button>
      </header>

      {/* Timer Pill Bar */}
      <div className="px-4 mb-2.5">
        <div className="bg-white rounded-full px-4 py-2.5 tc-card-shadow flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#172030] tabular-nums">
            <Clock className="w-4 h-4 text-[#3B4659]" />
            <span>Sisa waktu {formatTimer(sessionSeconds)}</span>
          </div>
          <button
            type="button"
            onClick={() => onEndSession(session.id)}
            className="text-[12.5px] font-bold text-[#172030] hover:underline"
          >
            Akhiri sesi
          </button>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#4B5668] mb-3 px-4">
        <Lock className="w-3 h-3" />
        <span>Jaga privasi. Tidak perlu berbagi kontak pribadi.</span>
      </div>

      {/* Scrollable Main Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {/* Study Room Pomodoro Widget */}
        {session.service === 'Study' && (
          <div className="bg-white rounded-[26px] p-5 tc-card-shadow mb-2">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11.5px] font-bold tracking-wide text-[#172030] uppercase">
                POMODORO · {pomoMode === 'focus' ? 'FOKUS 1/2' : 'ISTIRAHAT'}
              </span>
              <Leaf className="w-4 h-4 text-[#4B5668]" />
            </div>

            <div className="flex flex-col items-center my-2">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-36 h-36 -rotate-90" viewBox="0 0 140 140">
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#ECEFF6"
                    strokeWidth="7"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#8FA3E8"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[28px] font-bold text-[#172030] tabular-nums leading-none">
                    {formatTimer(pomoSeconds)}
                  </span>
                  <span className="text-[11px] text-[#525E70] mt-1">
                    {pomoMode === 'focus' ? 'dari 25 menit fokus' : 'istirahat sejenak'}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => setPomoRunning((r) => !r)}
                className="h-10 rounded-full border border-[#E4E8F2] bg-white hover:bg-[#F7F9FD] text-[13px] font-bold text-[#172030] flex items-center justify-center gap-1.5"
              >
                {pomoRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {pomoRunning ? 'Jeda' : 'Lanjut'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (pomoMode === 'focus') {
                    setPomoMode('break');
                    setPomoSeconds(5 * 60);
                  } else {
                    setPomoMode('focus');
                    setPomoSeconds(25 * 60);
                  }
                  setPomoRunning(true);
                }}
                className="h-10 rounded-full border border-[#E4E8F2] bg-white hover:bg-[#F7F9FD] text-[13px] font-bold text-[#172030] flex items-center justify-center gap-1.5"
              >
                <Coffee className="w-3.5 h-3.5" />
                {pomoMode === 'focus' ? 'Istirahat 5 menit' : 'Fokus 25 menit'}
              </button>
            </div>
          </div>
        )}

        {/* Date Divider (Chat/Story) */}
        {session.service !== 'Study' && (
          <p className="text-center text-[11px] text-[#525E70] py-1">
            20 Oktober 2026 · Hari ini
          </p>
        )}

        {/* Messages */}
        {session.messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[82%] px-4 py-3 text-[13.5px] leading-relaxed ${
                  isUser
                    ? 'bg-[#CBD6F6] text-[#172030] rounded-[20px] rounded-br-[6px]'
                    : 'bg-white text-[#172030] rounded-[20px] rounded-bl-[6px] tc-card-shadow'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10.5px] text-[#6E7B8F] mt-1 px-1 tabular-nums">
                {msg.time}
                {isUser && msg.read ? ' · Dibaca' : ''}
              </span>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-start">
            <div className="bg-white rounded-full px-3.5 py-2 tc-card-shadow flex items-center gap-2 text-[12px] text-[#525E70]">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9AA6B8] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#7A879C] animate-bounce [animation-delay:120ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#172030] animate-bounce [animation-delay:240ms]" />
              </span>
              <span>{session.buddyName} mengetik</span>
            </div>
          </div>
        )}

        <div ref={endOfMessagesRef} />
      </div>

      {/* Quick Prompt Picker */}
      {promptPickerOpen && (
        <div className="px-4 pb-2">
          <div className="bg-white rounded-[20px] p-3 tc-card-shadow space-y-1.5">
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-[11.5px] font-bold text-[#4B5668]">
                Bingung mulai dari mana, {userName}?
              </span>
              <button
                type="button"
                onClick={() => setPromptPickerOpen(false)}
                className="text-[#525E70]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSend(q)}
                className="w-full text-left px-3 py-2 rounded-xl bg-[#F4F6FC] hover:bg-[#E7ECF9] text-[12.5px] text-[#172030]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Composer & Safety Bar */}
      <div className="px-4 pt-2 pb-5 space-y-2.5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="bg-white rounded-full p-1.5 tc-card-shadow flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPromptPickerOpen((o) => !o)}
            aria-label="Pilih topik pembuka"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#525E70] hover:bg-[#F2F4FA] shrink-0"
          >
            <Plus className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis ceritamu di sini..."
            className="flex-1 text-[13.5px] text-[#172030] placeholder:text-[#7D899C] bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Kirim pesan"
            className="w-9 h-9 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] flex items-center justify-center text-[#172030] shrink-0 transition-colors"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </form>

        <button
          type="button"
          onClick={onOpenProfessionalHelp}
          className="w-full h-12 rounded-full bg-[#FAD5CA] hover:bg-[#F6C8BB] active:scale-[0.99] transition-all text-[13.5px] font-bold text-[#172030] flex items-center justify-center gap-2"
        >
          <HeartHandshake className="w-4 h-4" />
          Butuh bantuan profesional?
          <ArrowUpRight className="w-4 h-4" />
        </button>

        <p className="text-[11px] text-[#525E70] text-center">
          Buddy bukan psikolog atau layanan krisis.
        </p>
      </div>

      {/* Report Dialog */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setReportOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">Keamanan percakapan</h3>
            <p className="text-[13px] text-[#4B5668] mb-4">
              Kalau percakapan terasa tidak nyaman, kamu bisa langsung mengakhiri sesi atau
              menghubungi Bantuan Profesional.
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setReportOpen(false);
                  onEndSession(session.id);
                }}
                className="w-full h-11 rounded-full bg-[#F4D9D6] text-[13.5px] font-bold text-[#7D2E27]"
              >
                Akhiri &amp; laporkan sesi
              </button>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="w-full h-11 rounded-full bg-[#F2F4FA] text-[13.5px] font-semibold text-[#172030]"
              >
                Kembali ke ruang sesi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
