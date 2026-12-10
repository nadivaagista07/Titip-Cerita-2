import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  Heart,
  MessageSquare,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import { formatRupiah } from '../data/seedData';
import { Buddy, ScreenName, ServiceType, UserProfile } from '../types';
import { TopHeader } from '../components/LayoutChrome';
import { MascotAvatar, VerifiedBadge } from '../components/Mascots';

/* -------------------------------------------------------------------------- */
/* FIND YOUR BUDDY                                                            */
/* -------------------------------------------------------------------------- */
interface FindBuddyScreenProps {
  user: UserProfile;
  buddies: Buddy[];
  activeService: ServiceType;
  onChangeService: (service: ServiceType) => void;
  onBack: () => void;
  onSelectBuddy: (buddyId: string) => void;
  onNavigate: (screen: ScreenName) => void;
}

export const FindBuddyScreen: React.FC<FindBuddyScreenProps> = ({
  user,
  buddies,
  activeService,
  onChangeService,
  onBack,
  onSelectBuddy,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [onlyToday, setOnlyToday] = useState(true);
  const [onlySharedInterests, setOnlySharedInterests] = useState(false);
  const [sortBy, setSortBy] = useState<'match' | 'price-asc' | 'rating'>('match');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Musik']);
  const [showAll, setShowAll] = useState(false);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const quickTags = ['Musik', 'Kampus', 'Journaling', 'Buku', 'Karier'];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredBuddies = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = buddies.filter((b) => {
      const supportsService = b.services.includes(activeService);
      if (!supportsService) return false;
      if (onlyToday && !b.availableToday) return false;
      if (onlySharedInterests) {
        const userLower = user.interests.map((i) => i.toLowerCase());
        const hasMatch = b.interests.some((bi) =>
          userLower.some((ui) => ui.includes(bi.toLowerCase()) || bi.toLowerCase().includes(ui))
        );
        if (!hasMatch) return false;
      }
      if (q) {
        const matchName = b.name.toLowerCase().includes(q);
        const matchTagline = b.tagline.toLowerCase().includes(q);
        const matchInterest = b.interests.some((i) => i.toLowerCase().includes(q));
        if (!matchName && !matchTagline && !matchInterest) return false;
      }
      return true;
    });

    // Prioritize buddies matching selectedTags if sortBy === 'match'
    list = [...list].sort((a, b) => {
      if (sortBy === 'price-asc') {
        return (a.pricing[activeService][0]?.price ?? 0) - (b.pricing[activeService][0]?.price ?? 0);
      }
      if (sortBy === 'rating') {
        return parseFloat(b.rating.replace(',', '.')) - parseFloat(a.rating.replace(',', '.'));
      }
      const aMatches = a.interests.filter((i) => selectedTags.includes(i)).length;
      const bMatches = b.interests.filter((i) => selectedTags.includes(i)).length;
      if (bMatches !== aMatches) return bMatches - aMatches;
      return b.sessionCount - a.sessionCount;
    });

    return list;
  }, [buddies, activeService, onlyToday, onlySharedInterests, query, sortBy, selectedTags, user.interests]);

  const visibleBuddies = showAll ? filteredBuddies : filteredBuddies.slice(0, 3);
  const hiddenCount = Math.max(0, filteredBuddies.length - 3);

  return (
    <div className="min-h-screen tc-canvas-bg pb-12">
      <TopHeader title="Find Your Buddy" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight mt-1">
          Ada teman untuk
          <br />
          setiap ceritamu.
        </h2>
        <p className="text-[13px] text-[#4B5668] mt-1.5 mb-4">
          Temukan yang nyambung, bukan yang sempurna.
        </p>

        {/* Segmented Service Bar */}
        <div className="bg-white rounded-full p-1 tc-card-shadow grid grid-cols-3 mb-4">
          {(['Story', 'Chat', 'Study'] as ServiceType[]).map((srv) => {
            const active = activeService === srv;
            return (
              <button
                key={srv}
                type="button"
                onClick={() => onChangeService(srv)}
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

        {/* Search Input */}
        <div className="relative flex items-center mb-3.5">
          <Search className="w-[18px] h-[18px] text-[#525E70] absolute left-4 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nama buddy atau minat"
            className="w-full h-12 rounded-full bg-white tc-card-shadow pl-11 pr-12 text-[14px] text-[#172030] placeholder:text-[#6E7B8F] focus:outline-none focus:ring-2 focus:ring-[#8FA3E8]"
          />
          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            aria-label="Filter lanjutan"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#525E70] hover:bg-[#F2F4FA] absolute right-2"
          >
            <SlidersHorizontal className="w-[17px] h-[17px]" />
          </button>
        </div>

        {/* Filter Row 1 */}
        <div className="flex items-center gap-2 flex-wrap mb-2.5">
          <button
            type="button"
            onClick={() => setOnlyToday((t) => !t)}
            className={`px-3.5 py-2 rounded-full text-[12.5px] flex items-center gap-1.5 transition-all ${
              onlyToday
                ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                : 'bg-white text-[#3B4659] font-medium tc-card-shadow'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Hari ini
          </button>

          <button
            type="button"
            onClick={() => setOnlySharedInterests((s) => !s)}
            className={`px-3.5 py-2 rounded-full text-[12.5px] transition-all ${
              onlySharedInterests
                ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                : 'bg-white text-[#3B4659] font-medium tc-card-shadow'
            }`}
          >
            Minat sama
          </button>

          <button
            type="button"
            onClick={() =>
              setSortBy((prev) =>
                prev === 'match' ? 'price-asc' : prev === 'price-asc' ? 'rating' : 'match'
              )
            }
            className={`px-3.5 py-2 rounded-full text-[12.5px] flex items-center gap-1 transition-all ${
              sortBy === 'price-asc'
                ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                : 'bg-white text-[#3B4659] font-medium tc-card-shadow'
            }`}
          >
            <ChevronDown className="w-3.5 h-3.5" />
            Harga
          </button>
        </div>

        {/* Filter Row 2: Interest Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-3">
          {quickTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                    : 'bg-white text-[#3B4659] font-medium tc-card-shadow'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Result Header */}
        <div className="flex items-center justify-between text-[13px] mb-3">
          <span className="font-bold text-[#172030] tabular-nums">
            {filteredBuddies.length} buddy untukmu
          </span>
          <button
            type="button"
            onClick={() =>
              setSortBy((prev) =>
                prev === 'match' ? 'rating' : prev === 'rating' ? 'price-asc' : 'match'
              )
            }
            className="text-[#4B5668] font-medium flex items-center gap-1 hover:text-[#172030]"
          >
            {sortBy === 'match'
              ? 'Paling sesuai'
              : sortBy === 'rating'
                ? 'Rating tertinggi'
                : 'Harga terendah'}
            <ArrowDown className="w-3 h-3" />
          </button>
        </div>

        {/* Buddy Cards */}
        {visibleBuddies.length === 0 ? (
          <div className="bg-white rounded-[24px] p-6 text-center tc-card-shadow mb-4">
            <p className="text-[14px] font-bold text-[#172030] mb-1">
              Belum ada buddy yang cocok dengan filter ini
            </p>
            <p className="text-[12.5px] text-[#525E70] mb-4">
              Coba matikan filter “Hari ini” atau “Minat sama” untuk melihat lebih banyak teman.
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyToday(false);
                setOnlySharedInterests(false);
                setQuery('');
              }}
              className="px-5 py-2.5 rounded-full bg-[#8FA3E8] text-[13px] font-bold text-[#172030]"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="space-y-3 mb-4">
            {visibleBuddies.map((buddy) => {
              const price = buddy.pricing[activeService][0]?.price ?? 15000;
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
                        {buddy.verified && <VerifiedBadge variant="outline" />}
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
                    <span className="font-bold text-[#172030] tabular-nums">
                      {activeService} mulai {formatRupiah(price)}
                    </span>
                    <span className="flex items-center gap-1.5 text-[#525E70]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#172030]" />
                      {buddy.availableToday ? 'Tersedia hari ini' : 'Jadwal besok'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {hiddenCount > 0 && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="w-full py-2.5 text-[13.5px] font-semibold text-[#172030] flex items-center justify-center gap-1 hover:underline mb-4"
          >
            Lihat {hiddenCount} buddy lainnya ↓
          </button>
        )}

        {/* Nyaman itu penting */}
        <div className="rounded-[22px] bg-[#DCEAE3] p-4 flex items-start gap-3">
          <Heart className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
          <div>
            <h3 className="text-[14px] font-bold text-[#172030]">Nyaman itu penting</h3>
            <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
              Kamu boleh berhenti atau melaporkan percakapan kapan pun. Tidak perlu membagikan
              kontak pribadi.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {filterSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setFilterSheetOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[#172030]">Urutkan &amp; Filter</h3>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 mb-4">
              {[
                { id: 'match' as const, label: 'Paling sesuai dengan minatmu' },
                { id: 'rating' as const, label: 'Rating tertinggi' },
                { id: 'price-asc' as const, label: 'Harga mulai terendah' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSortBy(opt.id);
                    setFilterSheetOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-[13.5px] font-medium ${
                    sortBy === opt.id ? 'bg-[#8FA3E8] text-[#172030] font-bold' : 'bg-[#F5F7FC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* BUDDY PROFILE                                                              */
/* -------------------------------------------------------------------------- */
interface BuddyProfileScreenProps {
  buddy: Buddy;
  onBack: () => void;
  onBookService: (buddyId: string, service: ServiceType, durationIdx?: number) => void;
  onBlockBuddy: (buddyId: string) => void;
  onNavigate: (screen: ScreenName) => void;
}

export const BuddyProfileScreen: React.FC<BuddyProfileScreenProps> = ({
  buddy,
  onBack,
  onBookService,
  onBlockBuddy,
  onNavigate,
}) => {
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportSent, setReportSent] = useState(false);
  const [blockConfirmOpen, setBlockConfirmOpen] = useState(false);

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Kenalan dengan buddy" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center pt-2 pb-5">
          <MascotAvatar variant={buddy.mascot} size="xl" />
          <div className="flex items-center gap-1.5 mt-3">
            <h2 className="text-[24px] font-bold text-[#172030]">{buddy.name}</h2>
            {buddy.verified && <VerifiedBadge variant="outline" />}
          </div>
          <p className="text-[12.5px] text-[#4B5668] mt-1">
            {buddy.age} tahun · {buddy.language} · Buddy terverifikasi
          </p>
          <div className="flex items-center gap-4 text-[13px] font-semibold text-[#172030] mt-2.5">
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#172030] text-[#172030]" />
              {buddy.rating} ({buddy.reviewCount} ulasan)
            </span>
            <span className="font-medium text-[#3B4659]">{buddy.sessionCount} sesi ditemani</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {buddy.interests.map((tag, idx) => (
              <span
                key={tag}
                className={`px-4 py-1.5 rounded-full text-[12.5px] ${
                  idx === 0
                    ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                    : 'bg-white text-[#3B4659] font-medium tc-card-shadow'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bio Card */}
        <div className="bg-white rounded-[24px] p-5 tc-card-shadow mb-6">
          <h3 className="text-[16px] font-bold text-[#172030] mb-2.5">
            Hai, aku {buddy.name} ♡
          </h3>
          <div className="space-y-3 text-[13.5px] text-[#3B4659] leading-relaxed">
            {buddy.bio.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[11.5px] text-[#525E70] pt-3.5 mt-4 border-t border-[#F1F3F8]">
            <ShieldCheck className="w-4 h-4 text-[#172030] shrink-0" />
            <span>Identitas ditinjau · Berkomitmen pada aturan komunitas</span>
          </div>
        </div>

        {/* Pilih waktu bersama */}
        <h3 className="text-[17px] font-bold text-[#172030] mb-3">Pilih waktu bersama</h3>
        <div className="space-y-3 mb-6">
          <div className="rounded-[24px] bg-[#E2E8F8] p-4">
            <h4 className="text-[15.5px] font-bold text-[#172030] mb-3">Chat · ngobrol santai</h4>
            <div className="space-y-2.5">
              {buddy.pricing.Chat.map((opt, idx) => (
                <button
                  key={opt.durationLabel}
                  type="button"
                  onClick={() => onBookService(buddy.id, 'Chat', idx)}
                  className="w-full flex items-center justify-between text-[14px] hover:opacity-80 transition-opacity"
                >
                  <span className="text-[#3B4659]">{opt.durationLabel}</span>
                  <span className="font-bold text-[#172030] tabular-nums">
                    {formatRupiah(opt.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-[#E3EEE9] p-4">
            <h4 className="text-[15.5px] font-bold text-[#172030] mb-3">Study · fokus bareng</h4>
            <div className="space-y-2.5">
              {buddy.pricing.Study.map((opt, idx) => (
                <button
                  key={opt.durationLabel}
                  type="button"
                  onClick={() => onBookService(buddy.id, 'Study', idx)}
                  className="w-full flex items-center justify-between text-[14px] hover:opacity-80 transition-opacity"
                >
                  <span className="text-[#3B4659]">{opt.durationLabel}</span>
                  <span className="font-bold text-[#172030] tabular-nums">
                    {formatRupiah(opt.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kata teman cerita */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[17px] font-bold text-[#172030]">Kata teman cerita</h3>
          <button
            type="button"
            onClick={() => setReviewsOpen(true)}
            className="text-[12.5px] font-medium text-[#4B5668] hover:text-[#172030] flex items-center gap-1"
          >
            {buddy.reviewCount} ulasan <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {buddy.reviews[0] && (
          <div className="bg-white rounded-[22px] p-4 tc-card-shadow mb-4">
            <p className="text-[13.5px] text-[#172030] leading-relaxed mb-2.5">
              “{buddy.reviews[0].text}”
            </p>
            <div className="flex items-center gap-1.5 text-[12px] text-[#4B5668]">
              <span className="text-[#172030] tracking-tighter">★★★★★</span>
              <span>
                · {buddy.reviews[0].author}
                {buddy.reviews[0].age ? `, ${buddy.reviews[0].age}` : ''} ·{' '}
                {buddy.reviews[0].service}
              </span>
            </div>
          </div>
        )}

        {/* Buddy bukan psikolog */}
        <div className="rounded-[20px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-5">
          <XCircle className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.7} />
          <div>
            <h4 className="text-[13.5px] font-bold text-[#172030]">Buddy bukan psikolog</h4>
            <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
              {buddy.name} hadir sebagai teman sebaya, bukan untuk diagnosis atau terapi. Ceritamu
              tetap dihargai dan dijaga.
            </p>
          </div>
        </div>

        {/* Bottom Dual Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => onBookService(buddy.id, 'Chat', 0)}
            className="h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] active:scale-[0.99] text-[15px] font-bold text-[#172030] flex items-center justify-center gap-2 transition-all"
          >
            <MessageSquare className="w-[18px] h-[18px]" strokeWidth={1.9} />
            Chat
          </button>
          <button
            type="button"
            onClick={() => onBookService(buddy.id, 'Study', 0)}
            className="h-12 rounded-full bg-white tc-card-shadow hover:bg-[#F8FAFD] active:scale-[0.99] text-[15px] font-bold text-[#172030] flex items-center justify-center gap-2 transition-all"
          >
            <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.9} />
            Study
          </button>
        </div>

        {/* Report / Block */}
        <div className="text-center text-[12px] text-[#4B5668] space-x-2">
          <button
            type="button"
            onClick={() => {
              setReportSent(false);
              setReportOpen(true);
            }}
            className="hover:underline"
          >
            Laporkan profil
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => setBlockConfirmOpen(true)}
            className="hover:underline"
          >
            Blokir buddy
          </button>
        </div>
      </div>

      {/* Reviews Sheet */}
      {reviewsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setReviewsOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 max-h-[80vh] overflow-y-auto tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[#172030]">
                Ulasan untuk {buddy.name} ({buddy.reviewCount})
              </h3>
              <button
                type="button"
                onClick={() => setReviewsOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {buddy.reviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-2xl bg-[#F7F9FD]">
                  <div className="flex items-center justify-between text-[12px] text-[#525E70] mb-1.5">
                    <span className="font-bold text-[#172030]">
                      {rev.author} · {rev.service}
                    </span>
                    <span>{rev.date}</span>
                  </div>
                  <p className="text-[13px] text-[#3B4659] leading-relaxed">“{rev.text}”</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setReportOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">
              Laporkan profil {buddy.name}
            </h3>
            {reportSent ? (
              <>
                <p className="text-[13px] text-[#3B4659] mb-4">
                  Terima kasih sudah menjaga TitipCerita tetap aman. Tim moderator kami akan meninjau
                  laporanmu dalam 24 jam.
                </p>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
                >
                  Selesai
                </button>
              </>
            ) : (
              <>
                <p className="text-[13px] text-[#4B5668] mb-3">
                  Pilih alasan laporanmu agar kami bisa menindaklanjuti dengan cepat.
                </p>
                <div className="space-y-2 mb-4">
                  {[
                    'Meminta kontak pribadi di luar aplikasi',
                    'Komentar tidak nyaman atau menghakimi',
                    'Profil tidak sesuai / mencurigakan',
                  ].map((reason) => (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setReportSent(true)}
                      className="w-full text-left px-4 py-3 rounded-2xl bg-[#F5F7FC] hover:bg-[#EAEEF9] text-[13px] text-[#172030]"
                    >
                      {reason}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Block Modal */}
      {blockConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setBlockConfirmOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">
              Blokir {buddy.name}?
            </h3>
            <p className="text-[13px] text-[#4B5668] mb-4">
              {buddy.name} tidak akan muncul lagi di rekomendasimu. Kamu bisa membuka blokir kapan
              saja di menu Profil.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setBlockConfirmOpen(false)}
                className="h-11 rounded-full bg-[#F2F4FA] text-[13.5px] font-semibold text-[#172030]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setBlockConfirmOpen(false);
                  onBlockBuddy(buddy.id);
                }}
                className="h-11 rounded-full bg-[#F4D9D6] text-[13.5px] font-bold text-[#7D2E27]"
              >
                Ya, blokir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
