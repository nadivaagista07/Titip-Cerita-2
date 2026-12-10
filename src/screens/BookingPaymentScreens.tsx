import React, { useEffect, useState } from 'react';
import {
  Building2,
  CalendarHeart,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Lock,
  ScanLine,
  Wallet,
} from 'lucide-react';
import { formatRupiah, formatTimer, WEEK_DAYS } from '../data/seedData';
import { Buddy, DraftBooking, ScreenName, ServiceType, SessionBooking, UserProfile } from '../types';
import { TopHeader } from '../components/LayoutChrome';
import { MascotAvatar, MintMascot, QRCodeGraphic, VerifiedBadge } from '../components/Mascots';

/* -------------------------------------------------------------------------- */
/* BOOKING SCREEN                                                             */
/* -------------------------------------------------------------------------- */
interface BookingScreenProps {
  buddy: Buddy;
  draft: DraftBooking;
  onUpdateDraft: (patch: Partial<DraftBooking>) => void;
  onChangeBuddy: () => void;
  onBack: () => void;
  onContinueToPayment: () => void;
  onNavigate: (screen: ScreenName) => void;
}

export const BookingScreen: React.FC<BookingScreenProps> = ({
  buddy,
  draft,
  onUpdateDraft,
  onChangeBuddy,
  onBack,
  onContinueToPayment,
  onNavigate,
}) => {
  const durations = buddy.pricing[draft.service] ?? buddy.pricing.Chat;
  const safeDurationIdx = Math.min(draft.durationIndex, durations.length - 1);
  const selectedDuration = durations[safeDurationIdx];
  const selectedDay = WEEK_DAYS[draft.dateIndex] ?? WEEK_DAYS[2];
  const startTimes = ['18.00', '19.00', '20.00'];

  const endTimeLabel = (() => {
    const [h, m] = draft.timeSlot.split('.').map(Number);
    const totalMins = h * 60 + m + selectedDuration.durationMinutes;
    const endH = Math.floor(totalMins / 60) % 24;
    const endM = totalMins % 60;
    return `${String(endH).padStart(2, '0')}.${String(endM).padStart(2, '0')}`;
  })();

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Atur sesi" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight">
          Sisihkan waktu
          <br />
          untuk dirimu.
        </h2>
        <p className="text-[13px] text-[#4B5668] mt-1.5 mb-4">
          Pilih waktu yang pas. {buddy.name} siap menemani.
        </p>

        {/* Selected Buddy Summary */}
        <div className="bg-white rounded-[22px] px-4 py-3 tc-card-shadow flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <MascotAvatar variant={buddy.mascot} size="md" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[15.5px] font-bold text-[#172030]">{buddy.name}</span>
                {buddy.verified && <VerifiedBadge variant="check" />}
              </div>
              <p className="text-[12px] text-[#4B5668]">
                ★ {buddy.rating} · {buddy.language}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onChangeBuddy}
            className="text-[13px] font-semibold text-[#3B4659] hover:text-[#172030]"
          >
            Ganti
          </button>
        </div>

        {/* Layanan */}
        <h3 className="text-[14px] font-bold text-[#172030] mb-2">Layanan</h3>
        <div className="bg-white rounded-full p-1 tc-card-shadow grid grid-cols-3 mb-5">
          {(['Story', 'Chat', 'Study'] as ServiceType[]).map((srv) => {
            const active = draft.service === srv;
            return (
              <button
                key={srv}
                type="button"
                onClick={() => onUpdateDraft({ service: srv, durationIndex: 0 })}
                className={`py-2.5 rounded-full text-[13.5px] transition-all ${
                  active
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                    : 'text-[#3B4659] font-medium hover:bg-[#F5F7FC]'
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>

        {/* Durasi */}
        <h3 className="text-[14px] font-bold text-[#172030] mb-2">Durasi</h3>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {durations.map((opt, idx) => {
            const active = safeDurationIdx === idx;
            return (
              <button
                key={opt.durationLabel}
                type="button"
                onClick={() => onUpdateDraft({ durationIndex: idx })}
                className={`rounded-[20px] p-4 text-left transition-all relative ${
                  active
                    ? 'bg-[#D7E0FA] border-2 border-[#8FA3E8]'
                    : 'bg-white border-2 border-transparent tc-card-shadow'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13px] text-[#3B4659] font-medium">
                    {opt.durationLabel}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      active ? 'border-[#172030]' : 'border-[#6E7B8F]'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 text-[#172030]" strokeWidth={2.5} />}
                  </span>
                </div>
                <div className="text-[18px] font-bold text-[#172030] tabular-nums">
                  {formatRupiah(opt.price)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Tanggal */}
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-[14px] font-bold text-[#172030]">Tanggal</h3>
          <span className="text-[12.5px] font-medium text-[#4B5668]">Oktober 2026 ›</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 mb-5">
          {WEEK_DAYS.map((d, idx) => {
            const active = draft.dateIndex === idx;
            return (
              <button
                key={d.date}
                type="button"
                onClick={() => onUpdateDraft({ dateIndex: idx })}
                className={`rounded-[18px] py-3 flex flex-col items-center justify-center transition-all ${
                  active
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold shadow-xs'
                    : 'bg-white text-[#172030] tc-card-shadow hover:bg-[#F7F9FD]'
                }`}
              >
                <span className="text-[10.5px] text-[#525E70] font-medium">{d.day}</span>
                <span className="text-[15px] font-bold mt-1 tabular-nums">{d.date}</span>
              </button>
            );
          })}
        </div>

        {/* Jam mulai */}
        <h3 className="text-[14px] font-bold text-[#172030] mb-2.5">Jam mulai · WIB</h3>
        <div className="flex items-center gap-2.5 mb-5">
          {startTimes.map((t) => {
            const active = draft.timeSlot === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onUpdateDraft({ timeSlot: t })}
                className={`px-5 py-2.5 rounded-full text-[13.5px] tabular-nums transition-all ${
                  active
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                    : 'bg-white text-[#172030] font-medium tc-card-shadow'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Total Summary Card */}
        <div className="bg-white rounded-[26px] p-5 tc-card-shadow">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[14px] font-medium text-[#4B5668]">Total pembayaran</span>
            <span className="text-[20px] font-bold text-[#172030] tabular-nums">
              {formatRupiah(selectedDuration.price)}
            </span>
          </div>
          <p className="text-[12.5px] text-[#4B5668] mb-4">
            {draft.service} · {selectedDay.label} · {draft.timeSlot}–{endTimeLabel} WIB
          </p>

          <button
            type="button"
            onClick={onContinueToPayment}
            className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030]"
          >
            Lanjut ke pembayaran
          </button>
        </div>

        <p className="text-[11px] text-[#525E70] text-center mt-3.5">
          Tanpa biaya tambahan. Ringkasan bisa dicek sebelum bayar.
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PAYMENT SELECTION (E-WALLET / BANK / QRIS)                                 */
/* -------------------------------------------------------------------------- */
interface PaymentScreenProps {
  user: UserProfile;
  buddy: Buddy;
  draft: DraftBooking;
  onUpdateDraft: (patch: Partial<DraftBooking>) => void;
  onBack: () => void;
  onPayEwallet: () => void;
  onGoVA: () => void;
  onGoQRIS: () => void;
  onNavigate: (screen: ScreenName) => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  user,
  buddy,
  draft,
  onUpdateDraft,
  onBack,
  onPayEwallet,
  onGoVA,
  onGoQRIS,
  onNavigate,
}) => {
  const durations = buddy.pricing[draft.service] ?? buddy.pricing.Chat;
  const selectedDuration = durations[Math.min(draft.durationIndex, durations.length - 1)];
  const selectedDay = WEEK_DAYS[draft.dateIndex] ?? WEEK_DAYS[2];

  const endTimeLabel = (() => {
    const [h, m] = draft.timeSlot.split('.').map(Number);
    const totalMins = h * 60 + m + selectedDuration.durationMinutes;
    return `${String(Math.floor(totalMins / 60) % 24).padStart(2, '0')}.${String(totalMins % 60).padStart(2, '0')}`;
  })();

  const providers: ('GoPay' | 'OVO' | 'DANA')[] = ['GoPay', 'OVO', 'DANA'];

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Pembayaran" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em]">
          Selangkah lagi, {user.name}.
        </h2>
        <p className="text-[13px] text-[#4B5668] mt-1 mb-4">
          Cek sesimu, lalu pilih cara bayar.
        </p>

        {/* Booking Summary */}
        <div className="bg-white rounded-[24px] p-4 tc-card-shadow mb-5">
          <div className="flex items-center gap-3 mb-3">
            <MascotAvatar variant={buddy.mascot} size="md" />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#172030]">
                {buddy.name} · {draft.service}
              </h3>
              <p className="text-[12.5px] text-[#4B5668] mt-0.5">
                {selectedDay.label} · {draft.timeSlot}–{endTimeLabel} WIB
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2.5 border-t border-[#F1F3F8]">
            <span className="text-[13px] text-[#4B5668]">{selectedDuration.durationLabel}</span>
            <span className="text-[18px] font-bold text-[#172030] tabular-nums">
              {formatRupiah(selectedDuration.price)}
            </span>
          </div>
        </div>

        {/* Metode Pembayaran */}
        <h3 className="text-[15.5px] font-bold text-[#172030] mb-3">Metode pembayaran</h3>
        <div className="space-y-3 mb-6">
          {/* E-Wallet */}
          <div
            onClick={() => onUpdateDraft({ paymentMethod: 'ewallet' })}
            className={`rounded-[22px] p-4 cursor-pointer transition-all ${
              draft.paymentMethod === 'ewallet'
                ? 'bg-[#D7E0FA] border-2 border-[#8FA3E8]'
                : 'bg-white border-2 border-transparent tc-card-shadow'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <Wallet className="w-5 h-5 text-[#172030]" strokeWidth={1.8} />
                <div>
                  <div className="text-[15px] font-bold text-[#172030]">E-wallet</div>
                  <div className="text-[12px] text-[#3B4659]">
                    {draft.ewalletProvider} · Dipilih
                  </div>
                </div>
              </div>
              <span className="w-6 h-6 rounded-full border border-[#172030] flex items-center justify-center">
                {draft.paymentMethod === 'ewallet' && (
                  <Check className="w-3.5 h-3.5 text-[#172030]" strokeWidth={2.5} />
                )}
              </span>
            </div>

            {draft.paymentMethod === 'ewallet' && (
              <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#BFCBEE]">
                {providers.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateDraft({ ewalletProvider: p });
                    }}
                    className={`px-3 py-1 rounded-full text-[11.5px] transition-all ${
                      draft.ewalletProvider === p
                        ? 'bg-[#172030] text-white font-semibold'
                        : 'bg-white/75 text-[#3B4659]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Transfer bank */}
          <button
            type="button"
            onClick={() => {
              onUpdateDraft({ paymentMethod: 'bank' });
              onGoVA();
            }}
            className="w-full text-left bg-white rounded-[22px] p-4 tc-card-shadow flex items-center justify-between hover:bg-[#FAFBFD] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <Building2 className="w-5 h-5 text-[#172030]" strokeWidth={1.8} />
              <div>
                <div className="text-[15px] font-bold text-[#172030]">Transfer bank</div>
                <div className="text-[12px] text-[#4B5668]">Virtual account</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#525E70]" />
          </button>

          {/* QRIS */}
          <button
            type="button"
            onClick={() => {
              onUpdateDraft({ paymentMethod: 'qris' });
              onGoQRIS();
            }}
            className="w-full text-left bg-white rounded-[22px] p-4 tc-card-shadow flex items-center justify-between hover:bg-[#FAFBFD] transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <ScanLine className="w-5 h-5 text-[#172030]" strokeWidth={1.8} />
              <div>
                <div className="text-[15px] font-bold text-[#172030]">QRIS</div>
                <div className="text-[12px] text-[#4B5668]">Scan dari aplikasi pembayaranmu</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#525E70]" />
          </button>
        </div>

        {/* Total */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[13.5px] text-[#3B4659]">Total · tanpa biaya tambahan</span>
          <span className="text-[19px] font-bold text-[#172030] tabular-nums">
            {formatRupiah(selectedDuration.price)}
          </span>
        </div>

        <button
          type="button"
          onClick={onPayEwallet}
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-4"
        >
          <Lock className="w-4 h-4" strokeWidth={2} />
          Bayar {formatRupiah(selectedDuration.price)}
        </button>

        <p className="text-[11.5px] text-[#4B5668] text-center">
          Kamu akan diarahkan ke {draft.ewalletProvider} untuk konfirmasi.
        </p>
        <p className="text-[11px] text-[#525E70] text-center mt-2 leading-relaxed">
          Dengan melanjutkan, kamu menyetujui ketentuan pemesanan dan pembayaran.
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TRANSFER BANK (VIRTUAL ACCOUNT)                                            */
/* -------------------------------------------------------------------------- */
export const PaymentVAScreen: React.FC<{
  buddy: Buddy;
  draft: DraftBooking;
  onBack: () => void;
  onConfirmPaid: () => void;
  onNavigate: (screen: ScreenName) => void;
}> = ({ buddy, draft, onBack, onConfirmPaid, onNavigate }) => {
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 59);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const durations = buddy.pricing[draft.service] ?? buddy.pricing.Chat;
  const selectedDuration = durations[Math.min(draft.durationIndex, durations.length - 1)];
  const selectedDay = WEEK_DAYS[draft.dateIndex] ?? WEEK_DAYS[2];
  const endTimeLabel = (() => {
    const [h, m] = draft.timeSlot.split('.').map(Number);
    const totalMins = h * 60 + m + selectedDuration.durationMinutes;
    return `${String(Math.floor(totalMins / 60) % 24).padStart(2, '0')}.${String(totalMins % 60).padStart(2, '0')}`;
  })();

  const vaNumber = '8808 1234 5678 9012';

  const handleCopy = () => {
    navigator.clipboard?.writeText(vaNumber.replace(/\s+/g, '')).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Transfer bank" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        {/* Waiting Banner */}
        <div className="rounded-[20px] bg-[#EFE3DF] p-4 flex items-start gap-3 mb-4">
          <Clock className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
          <div>
            <h2 className="text-[14px] font-bold text-[#172030]">Menunggu pembayaran</h2>
            <p className="text-[12.5px] text-[#3B4659] mt-0.5 leading-relaxed tabular-nums">
              Selesaikan dalam {formatTimer(secondsLeft)}. Sesi dikonfirmasi setelah pembayaran
              diterima.
            </p>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-[24px] p-4 tc-card-shadow mb-4">
          <div className="flex items-center gap-3 mb-3">
            <MascotAvatar variant={buddy.mascot} size="md" />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#172030]">
                {buddy.name} · {draft.service}
              </h3>
              <p className="text-[12.5px] text-[#4B5668]">
                {selectedDay.label} · {draft.timeSlot}–{endTimeLabel} WIB
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2.5 border-t border-[#F1F3F8]">
            <span className="text-[13px] text-[#4B5668]">{selectedDuration.durationLabel}</span>
            <span className="text-[18px] font-bold text-[#172030] tabular-nums">
              {formatRupiah(selectedDuration.price)}
            </span>
          </div>
        </div>

        {/* BCA VA Card */}
        <div className="bg-white rounded-[24px] p-5 tc-card-shadow mb-5">
          <div className="flex items-center gap-2.5 mb-3">
            <Building2 className="w-5 h-5 text-[#172030]" strokeWidth={1.8} />
            <h3 className="text-[16px] font-bold text-[#172030]">BCA Virtual Account</h3>
          </div>
          <p className="text-[11px] font-semibold text-[#525E70] tracking-wide uppercase mb-1">
            NOMOR VIRTUAL ACCOUNT · CONTOH
          </p>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[20px] font-bold text-[#172030] tracking-tight tabular-nums">
              {vaNumber}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Salin nomor virtual account"
              className="p-2 rounded-xl hover:bg-[#F4F6FC] text-[#3B4659] transition-colors flex items-center gap-1 text-[12px]"
            >
              {copied ? (
                <span className="text-[#2D7A53] font-semibold">Disalin</span>
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
          <p className="text-[12.5px] text-[#4B5668] pb-3.5 border-b border-[#F1F3F8]">
            Atas nama TitipCerita
          </p>

          <div className="flex items-center justify-between pt-3">
            <span className="text-[13px] text-[#4B5668]">Jumlah transfer</span>
            <span className="text-[18px] font-bold text-[#172030] tabular-nums">
              {formatRupiah(selectedDuration.price)}
            </span>
          </div>
        </div>

        {/* Cara membayar */}
        <h3 className="text-[16px] font-bold text-[#172030] mb-3">Cara membayar</h3>
        <ol className="space-y-2.5 text-[13px] text-[#283244] mb-6">
          <li className="flex gap-3">
            <span className="font-bold text-[#172030]">1.</span>
            <span>Buka m-banking, pilih Transfer → Virtual Account.</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-[#172030]">2.</span>
            <span>Masukkan nomor di atas dan cek nama penerima.</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-[#172030]">3.</span>
            <span>
              Pastikan nominal {formatRupiah(selectedDuration.price)}, lalu konfirmasi.
            </span>
          </li>
        </ol>

        <button
          type="button"
          onClick={onConfirmPaid}
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030] mb-3.5"
        >
          Cek status pembayaran
        </button>

        <button
          type="button"
          onClick={onBack}
          className="w-full py-2 text-[13px] font-semibold text-[#172030] hover:underline"
        >
          Ganti metode pembayaran
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* QRIS PAYMENT                                                               */
/* -------------------------------------------------------------------------- */
export const PaymentQRISScreen: React.FC<{
  buddy: Buddy;
  draft: DraftBooking;
  onBack: () => void;
  onConfirmPaid: () => void;
  onNavigate: (screen: ScreenName) => void;
}> = ({ buddy, draft, onBack, onConfirmPaid, onNavigate }) => {
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 59);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const durations = buddy.pricing[draft.service] ?? buddy.pricing.Chat;
  const selectedDuration = durations[Math.min(draft.durationIndex, durations.length - 1)];

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Bayar dengan QRIS" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        <div className="rounded-[20px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-4">
          <ScanLine className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
          <div>
            <h2 className="text-[14px] font-bold text-[#172030] tabular-nums">
              Kode berlaku {formatTimer(secondsLeft)}
            </h2>
            <p className="text-[12.5px] text-[#3B4659] mt-0.5">
              Scan kode dari aplikasi e-wallet atau m-banking pilihanmu.
            </p>
          </div>
        </div>

        {/* QR Card */}
        <div className="bg-white rounded-[26px] p-6 tc-card-shadow flex flex-col items-center text-center mb-5">
          <span className="text-[16px] font-bold text-[#172030] mb-4">TitipCerita</span>
          <QRCodeGraphic className="w-48 h-48 mb-3" />
          <p className="text-[11px] text-[#525E70] mb-3">
            Kode ilustrasi · bukan untuk transaksi
          </p>
          <div className="text-[24px] font-bold text-[#172030] tabular-nums">
            {formatRupiah(selectedDuration.price)}
          </div>
          <p className="text-[12.5px] text-[#4B5668] mt-1">
            {draft.service} dengan {buddy.name} · {selectedDuration.durationLabel}
          </p>
        </div>

        <h3 className="text-[15.5px] font-bold text-[#172030] mb-1">
          Scan, cek, lalu konfirmasi.
        </h3>
        <p className="text-[12.5px] text-[#4B5668] leading-relaxed mb-5">
          Pastikan penerima TitipCerita dan nominal {formatRupiah(selectedDuration.price)} sebelum
          menyelesaikan pembayaran.
        </p>

        <button
          type="button"
          onClick={() => {
            setSavedNotice(true);
            setTimeout(() => setSavedNotice(false), 2200);
          }}
          className="w-full h-12 rounded-full bg-white tc-card-shadow hover:bg-[#FAFBFD] text-[14.5px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-3"
        >
          <Download className="w-4 h-4" />
          {savedNotice ? 'Kode QR tersimpan' : 'Simpan kode QR'}
        </button>

        <button
          type="button"
          onClick={onConfirmPaid}
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030] mb-3.5"
        >
          Cek status pembayaran
        </button>

        <button
          type="button"
          onClick={onBack}
          className="w-full py-2 text-[13px] font-semibold text-[#172030] hover:underline"
        >
          Ganti metode pembayaran
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PAYMENT SUCCESS                                                            */
/* -------------------------------------------------------------------------- */
export const PaymentSuccessScreen: React.FC<{
  session: SessionBooking;
  onViewSessions: () => void;
  onGoHome: () => void;
  onNavigate: (screen: ScreenName) => void;
}> = ({ session, onViewSessions, onGoHome, onNavigate }) => (
  <div className="min-h-screen tc-canvas-bg pb-10">
    <TopHeader title="Pembayaran" onBack={onGoHome} onNavigate={onNavigate} />

    <div className="px-5 flex flex-col items-center">
      <MintMascot className="w-28 h-28 mt-2 mb-3" />

      <div className="px-4 py-1.5 rounded-full bg-[#DCEAE3] text-[12.5px] font-bold text-[#172030] flex items-center gap-1.5 mb-4">
        <CheckCircle2 className="w-4 h-4" />
        Pembayaran berhasil
      </div>

      <h2 className="text-[28px] font-bold text-[#172030] tracking-[-0.02em] text-center">
        Waktumu sudah aman.
      </h2>
      <p className="text-[13.5px] text-[#4B5668] text-center mt-1.5 mb-6 leading-relaxed max-w-[300px]">
        {session.buddyName} akan menemanimu. Sampai ketemu di ruang cerita, ya.
      </p>

      {/* Session Card */}
      <div className="w-full bg-white rounded-[24px] p-4 tc-card-shadow mb-3.5">
        <div className="flex items-center gap-3 mb-3">
          <MascotAvatar variant={session.buddyMascot} size="md" />
          <div>
            <h3 className="text-[15.5px] font-bold text-[#172030]">
              {session.buddyName} · {session.service}
            </h3>
            <p className="text-[12.5px] text-[#4B5668]">
              {session.dateLabel} · {session.timeSlot}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2.5 border-t border-[#F1F3F8]">
          <span className="text-[13px] text-[#4B5668]">{session.durationLabel}</span>
          <span className="text-[18px] font-bold text-[#172030] tabular-nums">
            {formatRupiah(session.price)}
          </span>
        </div>
      </div>

      {/* Order ID Card */}
      <div className="w-full bg-white rounded-[22px] p-4 tc-card-shadow space-y-2.5 text-[13px] mb-6">
        <div className="flex items-center justify-between">
          <span className="text-[#4B5668]">ID pemesanan</span>
          <span className="font-bold text-[#172030] tabular-nums">{session.orderId}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#4B5668]">Metode</span>
          <span className="font-bold text-[#172030] tabular-nums">
            {session.paymentMethodLabel} · {formatRupiah(session.price)}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewSessions}
        className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-4"
      >
        <CalendarHeart className="w-4 h-4" />
        Lihat sesi saya
      </button>

      <button
        type="button"
        onClick={onGoHome}
        className="text-[13.5px] font-semibold text-[#172030] hover:underline"
      >
        Kembali ke Home
      </button>
    </div>
  </div>
);
