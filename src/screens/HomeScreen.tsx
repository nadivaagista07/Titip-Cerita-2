import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  HeartHandshake,
  Lock,
  MessageCircleHeart,
  MessageSquare,
  Star,
  Users,
  X,
} from 'lucide-react';
import { formatRupiah, TESTIMONIALS } from '../data/seedData';
import { Buddy, ScreenName, ServiceType, UserProfile } from '../types';
import {
  MascotAvatar,
  MintMascot,
  TestimonialAvatar,
  TitipCeritaLogoMark,
  VerifiedBadge,
} from '../components/Mascots';

interface HomeScreenProps {
  user: UserProfile;
  buddies: Buddy[];
  onNavigate: (screen: ScreenName) => void;
  onSelectService: (service: ServiceType) => void;
  onSelectBuddy: (buddyId: string) => void;
  onQuickBook: (buddyId: string, service: ServiceType, durationIndex: number) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  buddies,
  onNavigate,
  onSelectService,
  onSelectBuddy,
  onQuickBook,
}) => {
  const [chatDuration, setChatDuration] = useState<0 | 1>(0);
  const [studyDuration, setStudyDuration] = useState<0 | 1>(1);
  const [notifOpen, setNotifOpen] = useState(false);

  const recommended = buddies.slice(0, 2);

  return (
    <div className="min-h-screen tc-canvas-bg pb-28">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <div className="flex items-center gap-2">
          <TitipCeritaLogoMark className="w-7 h-7" />
          <span className="text-[21px] font-extrabold text-[#172030] tracking-[-0.03em]">
            TitipCerita
          </span>
        </div>
        <button
          type="button"
          onClick={() => setNotifOpen(true)}
          aria-label="Notifikasi"
          className="w-10 h-10 rounded-full bg-white tc-card-shadow flex items-center justify-center text-[#172030] hover:bg-slate-50 active:scale-95 transition-all relative"
        >
          <Bell className="w-[18px] h-[18px]" strokeWidth={1.9} />
        </button>
      </header>

      <div className="px-5">
        {/* Hero Greeting */}
        <section className="flex items-center justify-between gap-2 pt-3 pb-5">
          <div className="min-w-0">
            <h1 className="text-[28px] font-bold text-[#172030] tracking-[-0.02em] leading-[1.16]">
              Hai, {user.name}.
              <br />
              Apa kabar?
            </h1>
            <p className="text-[12.5px] text-[#4B5668] mt-2 leading-snug">
              Apa pun rasanya, kamu boleh cerita.
            </p>
          </div>
          <MintMascot className="w-28 h-28 shrink-0 -mr-1" />
        </section>

        {/* Mau ditemani apa? */}
        <section className="mb-4">
          <h2 className="text-[17px] font-bold text-[#172030] mb-3">Mau ditemani apa?</h2>
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onSelectService('Story')}
              className="rounded-[20px] bg-[#F1E4E2] px-2.5 py-4 flex flex-col items-center text-center hover:brightness-[0.98] active:scale-[0.98] transition-all"
            >
              <HeartHandshake className="w-6 h-6 text-[#172030] mb-2" strokeWidth={1.8} />
              <span className="text-[14px] font-bold text-[#172030]">Story</span>
              <span className="text-[11px] text-[#4B5668] mt-0.5 leading-tight">
                Cerita &amp; didengar
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectService('Chat')}
              className="rounded-[20px] bg-[#F3ECCC] px-2.5 py-4 flex flex-col items-center text-center hover:brightness-[0.98] active:scale-[0.98] transition-all"
            >
              <MessageSquare className="w-6 h-6 text-[#172030] mb-2" strokeWidth={1.8} />
              <span className="text-[14px] font-bold text-[#172030]">Chat</span>
              <span className="text-[11px] text-[#4B5668] mt-0.5 leading-tight">
                Ngobrol santai
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectService('Study')}
              className="rounded-[20px] bg-[#DFECE4] px-2.5 py-4 flex flex-col items-center text-center hover:brightness-[0.98] active:scale-[0.98] transition-all"
            >
              <BookOpen className="w-6 h-6 text-[#172030] mb-2" strokeWidth={1.8} />
              <span className="text-[14px] font-bold text-[#172030]">Study</span>
              <span className="text-[11px] text-[#4B5668] mt-0.5 leading-tight">
                Fokus bareng
              </span>
            </button>
          </div>
        </section>

        {/* Disclaimer Box */}
        <section className="rounded-[20px] bg-[#E8ECF6] p-4 mb-4">
          <h3 className="text-[13.5px] font-bold text-[#172030] mb-1">Buddy bukan psikolog</h3>
          <p className="text-[12.5px] text-[#3B4659] leading-relaxed">
            Teman sebaya untuk menemani, bukan diagnosis, terapi, atau layanan krisis. Butuh
            dukungan lebih?{' '}
            <button
              type="button"
              onClick={() => onNavigate('professional-help')}
              className="font-semibold text-[#E05324] hover:underline text-left inline"
            >
              Lihat Bantuan Profesional
            </button>
          </p>
        </section>

        {/* Primary CTA */}
        <button
          type="button"
          onClick={() => onNavigate('find-buddy')}
          className="w-full h-12 rounded-full tc-btn-primary active:scale-[0.99] transition-all text-[15px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-6"
        >
          Temukan buddy
          <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
        </button>

        {/* Cara kerja */}
        <section className="mb-6">
          <h2 className="text-[17px] font-bold text-[#172030] mb-3">Cara kerja</h2>
          <div className="bg-white rounded-[24px] p-4 tc-card-shadow space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#EDF5F1] flex items-center justify-center text-[#5D6B7D] shrink-0">
                <Users className="w-[18px] h-[18px]" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#172030]">
                  Pilih teman yang terasa pas
                </h3>
                <p className="text-[12px] text-[#525E70] mt-0.5">
                  Kenali minat, gaya ngobrol, dan ulasannya.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#EDF5F1] flex items-center justify-center text-[#5D6B7D] shrink-0">
                <Calendar className="w-[18px] h-[18px]" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#172030]">Atur waktu untuk dirimu</h3>
                <p className="text-[12px] text-[#525E70] mt-0.5">
                  Pilih layanan, durasi, lalu konfirmasi sesi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#EDF5F1] flex items-center justify-center text-[#5D6B7D] shrink-0">
                <MessageCircleHeart className="w-[18px] h-[18px]" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#172030]">Mulai dari “hai”</h3>
                <p className="text-[12px] text-[#525E70] mt-0.5">
                  Ceritakan secukupnya. Tanpa dihakimi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mungkin kamu cocok */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-bold text-[#172030]">Mungkin kamu cocok</h2>
            <button
              type="button"
              onClick={() => onNavigate('find-buddy')}
              className="text-[12.5px] font-semibold text-[#3C76DB] hover:underline"
            >
              Lihat semua
            </button>
          </div>

          <div className="space-y-3">
            {recommended.map((buddy) => {
              const primaryService = buddy.id === 'dimas' ? 'Study' : 'Chat';
              const minPrice = buddy.pricing[primaryService][0]?.price ?? 15000;
              return (
                <button
                  key={buddy.id}
                  type="button"
                  onClick={() => onSelectBuddy(buddy.id)}
                  className="w-full text-left bg-white rounded-[24px] p-4 tc-card-shadow hover:bg-[#FAFBFD] active:scale-[0.99] transition-all"
                >
                  <div className="flex items-start gap-3.5">
                    <MascotAvatar variant={buddy.mascot} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[16px] font-bold text-[#172030]">{buddy.name}</span>
                        {buddy.verified && <VerifiedBadge variant="blue" />}
                      </div>
                      <p className="text-[12.5px] text-[#4B5668] mt-0.5 leading-snug">
                        {buddy.tagline}
                      </p>
                      <div className="flex items-center gap-1.5 text-[12px] text-[#3B4659] mt-1.5 font-medium">
                        <Star className="w-3.5 h-3.5 fill-[#172030] text-[#172030]" />
                        <span>
                          {buddy.rating} · {buddy.sessionCount} sesi · Usia {buddy.age}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F1F3F8] text-[12px]">
                    <span className="font-bold text-[#172030]">
                      {primaryService} mulai {formatRupiah(minPrice)}
                    </span>
                    <span className="text-[#525E70]">
                      {buddy.availableToday ? 'Tersedia hari ini' : 'Besok tersedia'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Pilih waktu bersama */}
        <section className="mb-6">
          <h2 className="text-[17px] font-bold text-[#172030] mb-3">Pilih waktu bersama</h2>

          {/* Chat Pricing Box */}
          <div className="bg-white rounded-[24px] p-4 tc-card-shadow mb-3">
            <div className="flex items-start gap-3 mb-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#F4F6FC] flex items-center justify-center text-[#172030] shrink-0">
                <MessageSquare className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-[15.5px] font-bold text-[#172030]">Chat</h3>
                  <button
                    type="button"
                    onClick={() => onQuickBook('nara', 'Chat', chatDuration)}
                    className="text-[12px] font-semibold text-[#3C76DB] hover:underline"
                  >
                    Pesan →
                  </button>
                </div>
                <p className="text-[12.5px] text-[#4B5668] mt-0.5 leading-snug">
                  Curhat, ngobrol santai, atau sekedar didengar.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: '30 Menit', price: 15000, idx: 0 as const },
                { label: '60 Menit', price: 25000, idx: 1 as const },
              ].map((opt) => {
                const selected = chatDuration === opt.idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setChatDuration(opt.idx)}
                    className={`rounded-[14px] px-3 py-2.5 flex items-center gap-2.5 text-left transition-all border ${
                      selected
                        ? 'bg-[#EEF2FB] border-[#8FA3E8]'
                        : 'bg-white border-[#E5E9F2] hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#172030]' : 'border-[#6E7B8F]'
                      }`}
                    >
                      {selected && <span className="w-2 h-2 rounded-full bg-[#172030]" />}
                    </span>
                    <div>
                      <div className="text-[13px] font-bold text-[#172030]">{opt.label}</div>
                      <div className="text-[11.5px] text-[#525E70] tabular-nums">
                        {formatRupiah(opt.price)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Study Pricing Box */}
          <div className="bg-white rounded-[24px] p-4 tc-card-shadow">
            <div className="flex items-start gap-3 mb-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#EDF5F1] flex items-center justify-center text-[#172030] shrink-0">
                <BookOpen className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-[15.5px] font-bold text-[#172030]">Study</h3>
                  <button
                    type="button"
                    onClick={() => onQuickBook('dimas', 'Study', studyDuration)}
                    className="text-[12px] font-semibold text-[#3C76DB] hover:underline"
                  >
                    Pesan →
                  </button>
                </div>
                <p className="text-[12.5px] text-[#4B5668] mt-0.5 leading-snug">
                  Belajar bareng, diskusi tugas, atau persiapan ujian.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: '30 Menit', price: 20000, idx: 0 as const },
                { label: '60 Menit', price: 35000, idx: 1 as const },
              ].map((opt) => {
                const selected = studyDuration === opt.idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setStudyDuration(opt.idx)}
                    className={`rounded-[14px] px-3 py-2.5 flex items-center gap-2.5 text-left transition-all border ${
                      selected
                        ? 'bg-[#EEF2FB] border-[#8FA3E8]'
                        : 'bg-white border-[#E5E9F2] hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#172030]' : 'border-[#6E7B8F]'
                      }`}
                    >
                      {selected && <span className="w-2 h-2 rounded-full bg-[#172030]" />}
                    </span>
                    <div>
                      <div className="text-[13px] font-bold text-[#172030]">{opt.label}</div>
                      <div className="text-[11.5px] text-[#525E70] tabular-nums">
                        {formatRupiah(opt.price)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-[#525E70] text-center mt-2.5">
            Untuk Story, kenali buddy dan pilihan dukungannya terlebih dahulu.
          </p>
        </section>

        {/* Kata Mereka */}
        <section className="mb-5">
          <h2 className="text-[17px] font-bold text-[#172030] mb-3">Kata Mereka</h2>
          <div className="space-y-3">
            {TESTIMONIALS.map((item) => (
              <div key={item.id} className="bg-white rounded-[24px] p-4 tc-card-shadow">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-[#F7C62F] text-[#F7C62F]"
                    />
                  ))}
                </div>
                <p className="text-[13px] text-[#172030] leading-relaxed mb-3">{item.quote}</p>
                <div className="flex items-center gap-2.5">
                  <TestimonialAvatar variant={item.id === 't1' ? 'jasten' : 'rani'} />
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#172030]">{item.name}</div>
                    <div className="text-[11px] text-[#6E7B8F] tabular-nums">{item.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Safety Note */}
        <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#525E70] py-2">
          <Lock className="w-3.5 h-3.5" />
          <span>Ruang aman dimulai dari saling menghargai.</span>
        </div>
      </div>

      {/* Notification Modal */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setNotifOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[16px] font-bold text-[#172030]">Notifikasi</h2>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center text-[#525E70]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  onNavigate('sesi-saya');
                }}
                className="w-full text-left p-3.5 rounded-2xl bg-[#EEF2FB] hover:bg-[#E4EBF9] transition-colors"
              >
                <p className="text-[13px] font-bold text-[#172030]">Sesi Chat dengan Nara aktif</p>
                <p className="text-[12px] text-[#4B5668] mt-0.5">
                  Nara menunggumu di ruang chat. Sisa waktu 24:18.
                </p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  onNavigate('komunitas');
                }}
                className="w-full text-left p-3.5 rounded-2xl bg-[#F6F8FC] hover:bg-[#EEF2FB] transition-colors"
              >
                <p className="text-[13px] font-bold text-[#172030]">
                  Balasan hangat di Komunitas
                </p>
                <p className="text-[12px] text-[#4B5668] mt-0.5">
                  Ada 2 balasan menguatkan di cerita #KehidupanKampus.
                </p>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
