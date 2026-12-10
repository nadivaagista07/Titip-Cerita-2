import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Heart,
  MessageSquare,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';
import { formatRupiah, formatTimer } from '../data/seedData';
import { ScreenName, SessionBooking, SessionStatus } from '../types';
import { TopHeader } from '../components/LayoutChrome';
import { MascotAvatar, MintMascot, PurpleMascot, VerifiedBadge } from '../components/Mascots';

/* -------------------------------------------------------------------------- */
/* SESI SAYA SCREEN                                                           */
/* -------------------------------------------------------------------------- */
interface SesiSayaScreenProps {
  sessions: SessionBooking[];
  initialTab?: SessionStatus;
  onEnterRoom: (sessionId: string) => void;
  onStartUpcoming: (sessionId: string) => void;
  onBookAgain: (buddyId: string, service: SessionBooking['service']) => void;
  onOpenReview: (sessionId: string) => void;
  onNavigate: (screen: ScreenName) => void;
}

export const SesiSayaScreen: React.FC<SesiSayaScreenProps> = ({
  sessions,
  initialTab = 'upcoming',
  onEnterRoom,
  onStartUpcoming,
  onBookAgain,
  onOpenReview,
  onNavigate,
}) => {
  const [tab, setTab] = useState<SessionStatus>(initialTab);
  const [detailSessionId, setDetailSessionId] = useState<string | null>(null);
  const [viewReviewSessionId, setViewReviewSessionId] = useState<string | null>(null);

  const filtered = sessions.filter((s) => s.status === tab);
  const detailSession = sessions.find((s) => s.id === detailSessionId) ?? null;
  const viewReviewSession = sessions.find((s) => s.id === viewReviewSessionId) ?? null;

  const headerCopy = {
    upcoming: {
      title: 'Waktu untuk ditemani.',
      subtitle: 'Jadwal kecil untuk hari yang lebih ringan.',
    },
    active: {
      title: 'Temanmu sudah di sini.',
      subtitle: 'Lanjutkan obrolan, sesuai ritmemu.',
    },
    completed: {
      title: 'Cerita yang sudah singgah.',
      subtitle: 'Terima kasih sudah memberi ruang untuk dirimu.',
    },
  }[tab];

  return (
    <div className="min-h-screen tc-canvas-bg pb-28">
      <TopHeader title="Sesi Saya" showBack={false} onNavigate={onNavigate} />

      <div className="px-5">
        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight">
          {headerCopy.title}
        </h2>
        <p className="text-[13px] text-[#4B5668] mt-1 mb-4">{headerCopy.subtitle}</p>

        {/* 3-Tab Segmented Control */}
        <div className="bg-white rounded-full p-1 tc-card-shadow grid grid-cols-3 mb-5">
          {[
            { id: 'upcoming' as const, label: 'Akan Datang' },
            { id: 'active' as const, label: 'Berlangsung' },
            { id: 'completed' as const, label: 'Selesai' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`py-2.5 rounded-full text-[13px] transition-all ${
                tab === item.id
                  ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                  : 'text-[#3B4659] font-medium hover:bg-[#F5F7FC]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Session Cards */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-[24px] p-6 text-center tc-card-shadow mb-5">
            <p className="text-[14.5px] font-bold text-[#172030] mb-1">
              Belum ada sesi di sini
            </p>
            <p className="text-[12.5px] text-[#525E70] mb-4">
              Kalau lagi butuh teman cerita atau belajar bareng, kamu bisa cari buddy kapan saja.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('find-buddy')}
              className="px-5 py-2.5 rounded-full bg-[#8FA3E8] text-[13.5px] font-bold text-[#172030]"
            >
              Temukan buddy
            </button>
          </div>
        ) : (
          <div className="space-y-4 mb-5">
            {filtered.map((ses, idx) => (
              <div key={ses.id} className="bg-white rounded-[26px] p-5 tc-card-shadow">
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3">
                    <MascotAvatar variant={ses.buddyMascot} size="md" />
                    <div>
                      <div className="flex items-center gap-1">
                        <h3 className="text-[17px] font-bold text-[#172030]">{ses.buddyName}</h3>
                        <VerifiedBadge variant="check" />
                      </div>
                      <p className="text-[12.5px] text-[#4B5668]">
                        {ses.service} · {ses.durationLabel}
                      </p>
                    </div>
                  </div>

                  {ses.status === 'upcoming' && (
                    <span className="px-3 py-1 rounded-full bg-[#E5F2EB] text-[11.5px] font-semibold text-[#172030]">
                      Terjadwal
                    </span>
                  )}
                  {ses.status === 'active' && (
                    <span className="px-3 py-1 rounded-full bg-[#8FA3E8] text-[11.5px] font-bold text-[#172030]">
                      Berlangsung
                    </span>
                  )}
                  {ses.status === 'completed' && (
                    <span className="px-3 py-1 rounded-full bg-[#E5F2EB] text-[11.5px] font-semibold text-[#172030]">
                      Selesai
                    </span>
                  )}
                </div>

                {/* Date & Time */}
                <div className="flex items-center gap-2 text-[12.5px] text-[#3B4659] mb-3">
                  <Calendar className="w-4 h-4 text-[#525E70]" />
                  <span>
                    {ses.dateLabel} · {ses.timeSlot}
                  </span>
                </div>

                {/* Price & Status Row */}
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-[17px] font-bold text-[#172030] tabular-nums">
                    {formatRupiah(ses.price)}
                  </span>
                  {ses.status === 'completed' ? (
                    ses.review ? (
                      <span className="text-[12px] font-medium text-[#3B4659] flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#172030] text-[#172030]" />
                        {ses.review.rating}/5 · Ulasan terkirim
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenReview(ses.id)}
                        className="text-[12px] font-bold text-[#3C76DB] hover:underline"
                      >
                        Beri ulasan
                      </button>
                    )
                  ) : (
                    <span className="text-[12px] text-[#3B4659]">Sudah dibayar</span>
                  )}
                </div>

                {/* Active Timer Row */}
                {ses.status === 'active' && (
                  <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#172030] mb-4 tabular-nums">
                    <Clock className="w-4 h-4 text-[#3B4659]" />
                    <span>
                      Sisa waktu {formatTimer(ses.remainingSeconds)} · {ses.buddyName} menunggumu
                    </span>
                  </div>
                )}

                {/* CTA Button */}
                {ses.status === 'upcoming' && (
                  <button
                    type="button"
                    onClick={() => setDetailSessionId(ses.id)}
                    className={`w-full h-11 rounded-full text-[14px] font-bold text-[#172030] flex items-center justify-center gap-2 transition-all ${
                      idx === 0
                        ? 'bg-[#8FA3E8] hover:bg-[#7F94E0]'
                        : 'bg-white border border-[#E5E9F2] hover:bg-[#F7F9FD]'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                    Lihat detail sesi
                  </button>
                )}

                {ses.status === 'active' && (
                  <button
                    type="button"
                    onClick={() => onEnterRoom(ses.id)}
                    className="w-full h-11 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] text-[14px] font-bold text-[#172030] flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {ses.service === 'Study' ? 'Kembali ke ruang belajar' : 'Kembali ke ruang chat'}
                  </button>
                )}

                {ses.status === 'completed' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onBookAgain(ses.buddyId, ses.service)}
                      className="w-full h-11 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] text-[14px] font-bold text-[#172030] flex items-center justify-center gap-2 transition-all"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Pesan lagi dengan {ses.buddyName}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        ses.review ? setViewReviewSessionId(ses.id) : onOpenReview(ses.id)
                      }
                      className="w-full pt-3 text-[13px] font-medium text-[#3B4659] hover:underline"
                    >
                      {ses.review ? 'Lihat ulasanmu' : 'Tulis ulasan'}
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab-specific Bottom Info & Mascots */}
        {tab === 'upcoming' && (
          <p className="text-[12px] text-[#4B5668] text-center">
            Kami mengingatkanmu sebelum sesi dimulai.
          </p>
        )}

        {tab === 'active' && (
          <>
            <div className="rounded-[22px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-6">
              <Heart className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
              <div>
                <h4 className="text-[14px] font-bold text-[#172030]">Kamu tetap memegang kendali</h4>
                <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
                  Kamu boleh mengakhiri sesi kapan pun. Tombol bantuan profesional selalu tersedia di
                  ruang chat.
                </p>
              </div>
            </div>
            <div className="flex items-end justify-center gap-2 pt-2">
              <PurpleMascot className="w-24 h-24" />
              <MintMascot className="w-24 h-24" />
            </div>
          </>
        )}

        {tab === 'completed' && (
          <>
            <div className="rounded-[22px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-6">
              <Heart className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
              <div>
                <h4 className="text-[14px] font-bold text-[#172030]">Mau ditemani lagi?</h4>
                <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
                  Temukan buddy yang sama, atau kenalan dengan teman baru. Tidak perlu menunggu hari
                  yang berat.
                </p>
              </div>
            </div>
            <div className="flex items-end justify-center gap-2 pt-2">
              <PurpleMascot className="w-24 h-24" />
              <MintMascot className="w-24 h-24" />
            </div>
          </>
        )}
      </div>

      {/* Upcoming Session Detail Sheet */}
      {detailSession && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setDetailSessionId(null)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[#172030]">Detail sesi terjadwal</h3>
              <button
                type="button"
                onClick={() => setDetailSessionId(null)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <MascotAvatar variant={detailSession.buddyMascot} size="md" />
              <div>
                <div className="text-[16px] font-bold text-[#172030]">
                  {detailSession.buddyName} · {detailSession.service}
                </div>
                <div className="text-[12.5px] text-[#525E70]">
                  {detailSession.dateLabel} · {detailSession.timeSlot}
                </div>
              </div>
            </div>
            <div className="bg-[#F6F8FC] rounded-2xl p-3.5 space-y-2 text-[13px] mb-4">
              <div className="flex justify-between">
                <span className="text-[#525E70]">ID pemesanan</span>
                <span className="font-bold text-[#172030]">{detailSession.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#525E70]">Durasi</span>
                <span className="font-bold text-[#172030]">{detailSession.durationLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#525E70]">Pembayaran</span>
                <span className="font-bold text-[#172030]">
                  {detailSession.paymentMethodLabel} · {formatRupiah(detailSession.price)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const id = detailSession.id;
                setDetailSessionId(null);
                onStartUpcoming(id);
              }}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Mulai sesi sekarang
            </button>
          </div>
        </div>
      )}

      {/* View Submitted Review Modal */}
      {viewReviewSession && viewReviewSession.review && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setViewReviewSessionId(null)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-bold text-[#172030]">Ulasanmu</h3>
              <button
                type="button"
                onClick={() => setViewReviewSessionId(null)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(viewReviewSession.review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#172030] text-[#172030]" />
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {viewReviewSession.review.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#DCE3FA] text-[12px] font-semibold text-[#172030]"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-[13.5px] text-[#3B4659] leading-relaxed bg-[#F6F8FC] rounded-2xl p-3.5">
              “{viewReviewSession.review.comment}”
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* RATING & REVIEW BOTTOM SHEET MODAL                                         */
/* -------------------------------------------------------------------------- */
export const RatingReviewSheet: React.FC<{
  session: SessionBooking;
  onSubmit: (payload: {
    sessionId: string;
    rating: number;
    tags: string[];
    comment: string;
    anonymous: boolean;
  }) => void;
  onDismiss: () => void;
}> = ({ session, onSubmit, onDismiss }) => {
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'Pendengar baik',
    'Tidak menghakimi',
  ]);
  const [comment, setComment] = useState(
    'Makasih sudah mendengarkan tanpa buru-buru. Aku jadi lebih lega dan tahu mau mulai dari mana.'
  );
  const [anonymous, setAnonymous] = useState(true);

  const traitOptions = ['Pendengar baik', 'Tidak menghakimi', 'Hangat', 'Membantu fokus'];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const ratingLabel =
    rating === 5
      ? 'Nyaman banget'
      : rating === 4
        ? 'Terasa didengar'
        : rating === 3
          ? 'Cukup nyaman'
          : 'Bisa lebih baik';

  return (
    <div className="fixed inset-0 z-50 bg-[#A7B5AE]/75 backdrop-blur-[2px] flex flex-col justify-end items-center">
      {/* Top Dimmed Backdrop Header matching screenshot */}
      <div className="w-full max-w-[430px] flex-1 flex flex-col items-center justify-between pt-5 pb-3 px-5 pointer-events-none">
        <div className="w-full flex items-center justify-between opacity-75">
          <span className="text-[16px] font-bold text-[#172030]">Sesi selesai</span>
        </div>
        <MintMascot className="w-28 h-28" withShadow={false} />
      </div>

      {/* White Bottom Sheet */}
      <div className="w-full max-w-[430px] bg-white rounded-t-[32px] px-5 pt-3 pb-7 tc-nav-shadow">
        <div className="w-10 h-1 bg-[#D6DCE6] rounded-full mx-auto mb-4" />

        <div className="flex items-start justify-between mb-1">
          <h2 className="text-[22px] font-bold text-[#172030] tracking-[-0.01em]">
            Gimana rasanya tadi?
          </h2>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Tutup ulasan"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#525E70] hover:bg-[#F2F4FA]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[12.5px] text-[#4B5668] mb-4">
          Ulasanmu membantu teman lain memilih buddy.
        </p>

        {/* Session Info */}
        <div className="flex items-center gap-3 mb-5">
          <MascotAvatar variant={session.buddyMascot} size="sm" />
          <div>
            <div className="text-[14px] font-bold text-[#172030]">
              {session.buddyName} · {session.service} {session.durationLabel}
            </div>
            <div className="text-[11.5px] text-[#525E70]">
              {session.dateLabel} · {session.timeSlot}
            </div>
          </div>
        </div>

        {/* 5-Star Picker */}
        <div className="flex items-center justify-center gap-3 mb-2">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setRating(num)}
              aria-label={`Beri ${num} bintang`}
              className="p-1 active:scale-90 transition-transform"
            >
              <Star
                className={`w-8 h-8 ${
                  num <= rating ? 'fill-[#172030] text-[#172030]' : 'text-[#CBD3E0]'
                }`}
              />
            </button>
          ))}
        </div>
        <p className="text-center text-[12.5px] text-[#3B4659] mb-4">
          {rating} dari 5 · {ratingLabel}
        </p>

        {/* Trait Pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {traitOptions.map((t) => {
            const active = selectedTags.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                className={`px-3.5 py-2 rounded-full text-[12.5px] transition-all ${
                  active
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                    : 'bg-[#F3F5FA] text-[#4B5668] font-medium'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Comment Box */}
        <div className="bg-[#F4F6FC] rounded-[20px] p-3.5 mb-3.5">
          <textarea
            rows={3}
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Ceritakan pengalamanmu bersama buddy..."
            className="w-full bg-transparent text-[13px] text-[#172030] placeholder:text-[#7D899C] resize-none focus:outline-none leading-relaxed"
          />
          <div className="text-right text-[11px] text-[#525E70] tabular-nums">
            {comment.length}/500
          </div>
        </div>

        {/* Anonymous Toggle */}
        <button
          type="button"
          onClick={() => setAnonymous((a) => !a)}
          className="flex items-center gap-2.5 text-left mb-4"
        >
          <span
            className={`w-4.5 h-4.5 rounded-[5px] border flex items-center justify-center ${
              anonymous ? 'border-[#172030] bg-white' : 'border-[#8D99AD] bg-white'
            }`}
          >
            {anonymous && <Check className="w-3 h-3 text-[#172030]" strokeWidth={2.5} />}
          </span>
          <span className="text-[12.5px] text-[#3B4659]">
            Tampilkan ulasan dengan nama samaran
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            onSubmit({
              sessionId: session.id,
              rating,
              tags: selectedTags,
              comment: comment.trim() || 'Terima kasih sudah mendengarkan.',
              anonymous,
            })
          }
          className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] text-[15px] font-bold text-[#172030] mb-3"
        >
          Kirim ulasan
        </button>

        <button
          type="button"
          onClick={onDismiss}
          className="w-full py-1 text-[13px] font-medium text-[#3B4659] hover:underline"
        >
          Nanti saja
        </button>
      </div>
    </div>
  );
};
