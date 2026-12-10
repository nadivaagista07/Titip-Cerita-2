import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Flag,
  Heart,
  PenSquare,
  Send,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { CommunityPost, ScreenName } from '../types';
import { TopHeader } from '../components/LayoutChrome';
import { MascotAvatar } from '../components/Mascots';

interface KomunitasScreenProps {
  posts: CommunityPost[];
  onReact: (postId: string, kind: 'hug' | 'cheer' | 'meToo') => void;
  onToggleSave: (postId: string) => void;
  onAddPost: (payload: { author: string; tag: string; content: string }) => void;
  onAddReply: (postId: string, text: string) => void;
  onNavigate: (screen: ScreenName) => void;
}

export const KomunitasScreen: React.FC<KomunitasScreenProps> = ({
  posts,
  onReact,
  onToggleSave,
  onAddPost,
  onAddReply,
  onNavigate,
}) => {
  const [tab, setTab] = useState<'untukmu' | 'terbaru' | 'disimpan'>('untukmu');
  const [composerOpen, setComposerOpen] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [newTag, setNewTag] = useState('#PelanPelanAja');
  const [newAuthor, setNewAuthor] = useState('Awan teduh');
  const [activePostForReplies, setActivePostForReplies] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [guideOpen, setGuideOpen] = useState(false);
  const [reportedId, setReportedId] = useState<string | null>(null);

  const visiblePosts = useMemo(() => {
    if (tab === 'disimpan') return posts.filter((p) => p.saved);
    if (tab === 'terbaru') return [...posts].reverse();
    return posts;
  }, [posts, tab]);

  const activeReplyPost = posts.find((p) => p.id === activePostForReplies) ?? null;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    onAddPost({
      author: newAuthor,
      tag: newTag.startsWith('#') ? newTag : `#${newTag}`,
      content: newContent.trim(),
    });
    setNewContent('');
    setComposerOpen(false);
    setTab('untukmu');
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReplyPost || !replyText.trim()) return;
    onAddReply(activeReplyPost.id, replyText.trim());
    setReplyText('');
  };

  return (
    <div className="min-h-screen tc-canvas-bg pb-28">
      <TopHeader title="Komunitas" showBack={false} onNavigate={onNavigate} />

      <div className="px-5">
        <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight">
          Banyak rasa, satu ruang.
        </h2>
        <p className="text-[13px] text-[#4B5668] mt-1 mb-4">
          Saling dengar. Saling jaga. Tanpa menghakimi.
        </p>

        {/* Tabs */}
        <div className="bg-white rounded-full p-1 tc-card-shadow grid grid-cols-3 mb-4">
          {[
            { id: 'untukmu' as const, label: 'Untukmu' },
            { id: 'terbaru' as const, label: 'Terbaru' },
            { id: 'disimpan' as const, label: 'Disimpan' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`py-2.5 rounded-full text-[13.5px] transition-all ${
                tab === item.id
                  ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                  : 'text-[#3B4659] font-medium hover:bg-[#F5F7FC]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Composer Trigger */}
        <button
          type="button"
          onClick={() => setComposerOpen(true)}
          className="w-full bg-white rounded-[22px] px-4 py-3.5 tc-card-shadow flex items-center justify-between gap-3 mb-4 hover:bg-[#FAFBFD] transition-colors text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <MascotAvatar variant="purple" size="sm" />
            <span className="text-[13.5px] text-[#4B5668] truncate">
              Apa yang ingin kamu ceritakan?
            </span>
          </div>
          <PenSquare className="w-[18px] h-[18px] text-[#172030] shrink-0" strokeWidth={1.8} />
        </button>

        {/* Feed Posts */}
        {visiblePosts.length === 0 ? (
          <div className="bg-white rounded-[24px] p-6 text-center tc-card-shadow mb-4">
            <p className="text-[14px] font-bold text-[#172030] mb-1">
              Belum ada cerita yang disimpan
            </p>
            <p className="text-[12.5px] text-[#525E70]">
              Ketuk ikon simpan di cerita mana pun untuk membacanya lagi nanti.
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-5">
            {visiblePosts.map((post) => (
              <article key={post.id} className="bg-white rounded-[24px] p-4 tc-card-shadow">
                {/* Post Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <MascotAvatar variant={post.mascot} size="sm" />
                    <div className="min-w-0">
                      <h3 className="text-[14.5px] font-bold text-[#172030] truncate">
                        {post.author}
                      </h3>
                      <p className="text-[11.5px] text-[#525E70]">
                        {post.timeAgo} · Nama samaran
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleSave(post.id)}
                      aria-label="Simpan cerita"
                      className={`p-1.5 rounded-full transition-colors ${
                        post.saved ? 'text-[#8FA3E8]' : 'text-[#6E7B8F] hover:text-[#172030]'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={post.saved ? 'currentColor' : 'none'}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setReportedId(post.id)}
                      aria-label="Laporkan postingan"
                      className="p-1.5 rounded-full text-[#6E7B8F] hover:text-[#172030]"
                    >
                      <Flag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tag & Content */}
                <p className="text-[12.5px] font-semibold text-[#172030] mb-2">{post.tag}</p>
                <p className="text-[13.5px] text-[#283244] leading-relaxed mb-4">
                  {post.content}
                </p>

                {/* Reaction Pills */}
                <div className="flex items-center gap-2 flex-wrap mb-3.5">
                  <button
                    type="button"
                    onClick={() => onReact(post.id, 'hug')}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-all ${
                      post.hugged
                        ? 'bg-[#DCE3FA] text-[#172030] font-bold'
                        : 'bg-[#F0F4F6] text-[#172030] hover:bg-[#E6ECF2]'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" fill={post.hugged ? 'currentColor' : 'none'} />
                    <span>Peluk {post.hugs}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onReact(post.id, 'cheer')}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-all ${
                      post.cheered
                        ? 'bg-[#DCE3FA] text-[#172030] font-bold'
                        : 'bg-[#F0F4F6] text-[#172030] hover:bg-[#E6ECF2]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Semangat {post.cheers}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onReact(post.id, 'meToo')}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-all ${
                      post.meTooed
                        ? 'bg-[#DCE3FA] text-[#172030] font-bold'
                        : 'bg-[#F0F4F6] text-[#172030] hover:bg-[#E6ECF2]'
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>Aku juga {post.meToo}</span>
                  </button>
                </div>

                {/* Replies Link */}
                <button
                  type="button"
                  onClick={() => setActivePostForReplies(post.id)}
                  className="text-[12px] font-semibold text-[#172030] hover:underline flex items-center gap-1"
                >
                  Lihat {post.replies.length} balasan yang saling menguatkan{' '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Safety Guideline Card */}
        <div className="rounded-[22px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-4">
          <ShieldCheck className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-[14px] font-bold text-[#172030]">Jaga ruang ini tetap hangat</h3>
            <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
              Hindari data pribadi dan konten yang menyakiti. Gunakan ikon bendera untuk melaporkan.
              Moderator akan meninjau laporan.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="w-full py-2 text-[13px] font-bold text-[#172030] flex items-center justify-center gap-1 hover:underline"
        >
          Baca panduan komunitas <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Compose Post Sheet */}
      {composerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setComposerOpen(false)}
        >
          <form
            onSubmit={handlePublish}
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-bold text-[#172030]">Tulis cerita anonim</h3>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mb-3">
              <label className="block text-[12px] font-semibold text-[#4B5668] mb-1">
                Nama samaran
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['Awan teduh', 'Kopi sore', 'Daun pagi', 'Langit tenang'].map((alias) => (
                  <button
                    key={alias}
                    type="button"
                    onClick={() => setNewAuthor(alias)}
                    className={`px-3 py-1.5 rounded-full text-[12px] ${
                      newAuthor === alias
                        ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                        : 'bg-[#F4F6FC] text-[#4B5668]'
                    }`}
                  >
                    {alias}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <label className="block text-[12px] font-semibold text-[#4B5668] mb-1">Topik</label>
              <div className="flex flex-wrap gap-1.5">
                {['#PelanPelanAja', '#KehidupanKampus', '#MusikMalam', '#CeritaHariIni'].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setNewTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-[12px] ${
                        newTag === tag
                          ? 'bg-[#DCEAE3] text-[#172030] font-bold'
                          : 'bg-[#F4F6FC] text-[#4B5668]'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>

            <textarea
              rows={4}
              maxLength={400}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Ceritakan apa yang sedang kamu rasakan hari ini..."
              className="w-full rounded-[18px] bg-[#F5F7FC] p-3.5 text-[13.5px] text-[#172030] placeholder:text-[#7D899C] focus:outline-none focus:ring-2 focus:ring-[#8FA3E8] mb-3"
            />

            <button
              type="submit"
              disabled={!newContent.trim()}
              className="w-full h-11 rounded-full bg-[#8FA3E8] disabled:opacity-50 text-[14px] font-bold text-[#172030]"
            >
              Bagikan ke komunitas
            </button>
          </form>
        </div>
      )}

      {/* Replies Sheet */}
      {activeReplyPost && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setActivePostForReplies(null)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 max-h-[82vh] flex flex-col tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-[16px] font-bold text-[#172030]">Balasan menguatkan</h3>
                <p className="text-[12px] text-[#525E70]">Cerita dari {activeReplyPost.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePostForReplies(null)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 mb-3 pr-1">
              {activeReplyPost.replies.map((rep) => (
                <div key={rep.id} className="rounded-2xl bg-[#F6F8FC] p-3.5">
                  <div className="flex items-center gap-2 mb-1">
                    <MascotAvatar variant={rep.mascot} size="sm" />
                    <div>
                      <div className="text-[13px] font-bold text-[#172030]">{rep.author}</div>
                      <div className="text-[11px] text-[#525E70]">{rep.timeAgo}</div>
                    </div>
                  </div>
                  <p className="text-[13px] text-[#283244] leading-relaxed">{rep.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleReplySubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Tulis balasan yang hangat..."
                className="flex-1 h-11 rounded-full bg-[#F4F6FC] px-4 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-[#8FA3E8]"
              />
              <button
                type="submit"
                disabled={!replyText.trim()}
                aria-label="Kirim balasan"
                className="w-11 h-11 rounded-full bg-[#8FA3E8] disabled:opacity-50 flex items-center justify-center text-[#172030] shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Guidelines Modal */}
      {guideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-3">Panduan Komunitas</h3>
            <ul className="space-y-2.5 text-[13px] text-[#3B4659] mb-4">
              <li>1. Gunakan nama samaran dan jaga kerahasiaan data pribadi.</li>
              <li>2. Dengarkan tanpa menghakimi, membandingkan, atau meremehkan.</li>
              <li>3. Hindari saran medis atau diagnosis; gunakan tombol Bantuan Profesional bila diperlukan.</li>
            </ul>
            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Saya mengerti
            </button>
          </div>
        </div>
      )}

      {/* Report Feedback */}
      {reportedId && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setReportedId(null)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">Laporan diterima</h3>
            <p className="text-[13px] text-[#3B4659] mb-4">
              Terima kasih sudah membantu menjaga ruang komunitas tetap aman dan nyaman.
            </p>
            <button
              type="button"
              onClick={() => setReportedId(null)}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
