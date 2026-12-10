import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  FileText,
  Heart,
  HeartHandshake,
  HelpCircle,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  PenLine,
  Phone,
  PhoneCall,
  Search,
  Shield,
  ShieldCheck,
  Trash2,
  User,
  UserX,
  X,
} from 'lucide-react';
import { ALL_INTERESTS, formatIndonesianDate } from '../data/seedData';
import { Buddy, ScreenName, UserProfile } from '../types';
import { TopHeader } from '../components/LayoutChrome';
import { MascotAvatar, MintMascot } from '../components/Mascots';

/* -------------------------------------------------------------------------- */
/* PROFIL & PENGATURAN PRIVASI                                                */
/* -------------------------------------------------------------------------- */
interface ProfilScreenProps {
  user: UserProfile;
  blockedBuddies: Buddy[];
  onUnblockBuddy: (buddyId: string) => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onNavigate: (screen: ScreenName) => void;
  onLogout: () => void;
}

export const ProfilScreen: React.FC<ProfilScreenProps> = ({
  user,
  blockedBuddies,
  onUnblockBuddy,
  onUpdateUser,
  onNavigate,
  onLogout,
}) => {
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editInterestsOpen, setEditInterestsOpen] = useState(false);
  const [blockedModalOpen, setBlockedModalOpen] = useState(false);
  const [dataModalOpen, setDataModalOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<{ title: string; body: string } | null>(null);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const [draftName, setDraftName] = useState(user.name);
  const [draftEmail, setDraftEmail] = useState(user.email);

  const toggleInterest = (tag: string) => {
    const exists = user.interests.includes(tag);
    if (exists && user.interests.length <= 1) return;
    onUpdateUser({
      interests: exists
        ? user.interests.filter((i) => i !== tag)
        : [...user.interests, tag],
    });
  };

  return (
    <div className="min-h-screen tc-canvas-bg pb-28">
      <TopHeader title="Profil" showBack={false} onNavigate={onNavigate} />

      <div className="px-5">
        {/* Profile Card */}
        <div className="bg-white rounded-[26px] p-4 tc-card-shadow flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <MascotAvatar variant="purple" size="lg" />
            <div className="min-w-0">
              <h2 className="text-[20px] font-bold text-[#172030] truncate">{user.name}</h2>
              <p className="text-[12px] text-[#4B5668] mt-0.5">
                {user.age} tahun · Bergabung {user.joinedLabel}
              </p>
              <p className="text-[12px] text-[#525E70] truncate">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setDraftName(user.name);
              setDraftEmail(user.email);
              setEditProfileOpen(true);
            }}
            aria-label="Edit profil"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#4B5668] hover:bg-[#F3F5FA] shrink-0"
          >
            <PenLine className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Hal yang aku suka */}
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-[16px] font-bold text-[#172030]">Hal yang aku suka</h3>
          <button
            type="button"
            onClick={() => setEditInterestsOpen(true)}
            className="text-[12.5px] font-semibold text-[#3B4659] hover:text-[#172030] flex items-center gap-1"
          >
            Ubah <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mb-5">
          {user.interests.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full bg-white tc-card-shadow text-[13px] font-medium text-[#3B4659]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Pengaturan */}
        <h3 className="text-[16px] font-bold text-[#172030] mb-3">Pengaturan</h3>
        <div className="bg-white rounded-[24px] px-4 py-1 tc-card-shadow divide-y divide-[#F1F3F8] mb-4">
          <button
            type="button"
            onClick={() =>
              setInfoModal({
                title: 'Akun & tanggal lahir',
                body: `Nama: ${user.name}\nEmail: ${user.email}\nTanggal lahir: ${formatIndonesianDate(
                  user.birthDate
                )} (${user.age} tahun).\n\nTanggal lahirmu hanya dipakai untuk keamanan ruang komunitas dan tidak ditampilkan ke pengguna lain.`,
              })
            }
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <User className="w-[18px] h-[18px] text-[#3B4659]" />
              Akun &amp; tanggal lahir
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
          </button>

          <button
            type="button"
            onClick={() => onUpdateUser({ notificationsEnabled: !user.notificationsEnabled })}
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <Bell className="w-[18px] h-[18px] text-[#3B4659]" />
              Notifikasi sesi
            </span>
            <span className="flex items-center gap-1.5 text-[12.5px] text-[#4B5668]">
              {user.notificationsEnabled ? 'Aktif' : 'Nonaktif'}
              <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDataModalOpen(true)}
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <ShieldCheck className="w-[18px] h-[18px] text-[#3B4659]" />
              Privasi &amp; keamanan
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
          </button>

          <button
            type="button"
            onClick={() => setBlockedModalOpen(true)}
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <UserX className="w-[18px] h-[18px] text-[#3B4659]" />
              Akun yang diblokir
            </span>
            <span className="flex items-center gap-1.5 text-[12.5px] text-[#4B5668]">
              {blockedBuddies.length > 0 ? `${blockedBuddies.length}` : ''}
              <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
            </span>
          </button>
        </div>

        {/* Ceritamu bukan konsumsi publik */}
        <div className="rounded-[20px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-4">
          <Lock className="w-4 h-4 text-[#172030] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[13.5px] font-bold text-[#172030]">
              Ceritamu bukan konsumsi publik
            </h4>
            <p className="text-[12px] text-[#3B4659] mt-0.5 leading-relaxed">
              Percakapan sesi tidak ditampilkan di komunitas. Kamu menentukan apa yang ingin
              dibagikan.
            </p>
          </div>
        </div>

        {/* Privasi ada di tanganmu */}
        <div className="bg-white rounded-[24px] p-5 tc-card-shadow mb-4">
          <h3 className="text-[17px] font-bold text-[#172030] mb-2">Privasi ada di tanganmu.</h3>
          <p className="text-[12.5px] text-[#3B4659] leading-relaxed mb-3">
            Gunakan nama samaran di komunitas dan ulasan. Jangan membagikan alamat, nomor pribadi,
            atau informasi sensitif dalam percakapan.
          </p>
          <p className="text-[12.5px] text-[#3B4659] leading-relaxed mb-4">
            Akses data dibatasi sesuai Kebijakan Privasi. Kamu bisa meminta akses, koreksi, atau
            penghapusan data akun.
          </p>
          <button
            type="button"
            onClick={() => setDataModalOpen(true)}
            className="w-full h-11 rounded-full bg-white border border-[#E5E9F2] hover:bg-[#F7F9FD] text-[13.5px] font-bold text-[#172030] flex items-center justify-center gap-2"
          >
            <Shield className="w-4 h-4" />
            Kelola data &amp; privasi
          </button>
        </div>

        {/* Help & Legal Menu */}
        <div className="bg-white rounded-[24px] px-4 py-1 tc-card-shadow divide-y divide-[#F1F3F8] mb-5">
          <button
            type="button"
            onClick={() => onNavigate('professional-help')}
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <HeartHandshake className="w-[18px] h-[18px] text-[#3B4659]" />
              Bantuan Profesional
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
          </button>

          <button
            type="button"
            onClick={() =>
              setInfoModal({
                title: 'Panduan komunitas',
                body: '1. Gunakan nama samaran saat berbagi di ruang komunitas.\n2. Dengarkan dengan empati tanpa menghakimi.\n3. Laporkan konten yang melanggar batas aman.',
              })
            }
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <BookOpen className="w-[18px] h-[18px] text-[#3B4659]" />
              Panduan komunitas
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
          </button>

          <button
            type="button"
            onClick={() =>
              setInfoModal({
                title: 'Ketentuan & Kebijakan Privasi',
                body: 'TitipCerita adalah layanan teman sebaya (peer-companion), bukan layanan psikolog, diagnosis, atau intervensi krisis. Seluruh percakapan sesi bersifat privat.',
              })
            }
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <FileText className="w-[18px] h-[18px] text-[#3B4659]" />
              Ketentuan &amp; Kebijakan Privasi
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
          </button>

          <button
            type="button"
            onClick={() =>
              setInfoModal({
                title: 'Pusat bantuan',
                body: 'Butuh bantuan teknis soal pemesanan atau pembayaran? Hubungi tim TitipCerita melalui bantuan@titipcerita.id setiap hari 08.00–22.00 WIB.',
              })
            }
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[14px] font-medium text-[#172030]">
              <HelpCircle className="w-[18px] h-[18px] text-[#3B4659]" />
              Pusat bantuan
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E7B8F]" />
          </button>
        </div>

        {/* Account Footer Actions */}
        <div className="space-y-2 pt-1 mb-5">
          <button
            type="button"
            onClick={() => setLogoutConfirmOpen(true)}
            className="w-full h-12 rounded-full bg-white tc-card-shadow border border-[#E5E9F2] hover:bg-[#F7F9FD] active:scale-[0.99] transition-all text-[14px] font-bold text-[#172030] flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4 text-[#3B4659]" />
            Keluar akun
          </button>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setDeleteConfirmOpen(true)}
              className="min-h-[44px] px-4 rounded-full text-[13px] font-semibold text-[#A84A42] hover:bg-[#FBECEB]/70 transition-colors flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Hapus akun
            </button>
          </div>
        </div>

        <p className="text-center text-[11px] text-[#525E70]">
          TitipCerita v1.0 · Dibuat untuk saling menemani.
        </p>
      </div>

      {/* Edit Profile Modal */}
      {editProfileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setEditProfileOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[#172030]">Ubah profil</h3>
              <button
                type="button"
                onClick={() => setEditProfileOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <label className="block text-[12.5px] font-semibold mb-1">Nama panggilan</label>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="w-full h-11 rounded-2xl border border-[#E5E9F2] px-4 text-[14px] mb-3"
            />
            <label className="block text-[12.5px] font-semibold mb-1">Email</label>
            <input
              type="email"
              value={draftEmail}
              onChange={(e) => setDraftEmail(e.target.value)}
              className="w-full h-11 rounded-2xl border border-[#E5E9F2] px-4 text-[14px] mb-4"
            />
            <button
              type="button"
              onClick={() => {
                if (draftName.trim()) {
                  onUpdateUser({ name: draftName.trim(), email: draftEmail.trim() || user.email });
                }
                setEditProfileOpen(false);
              }}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Simpan perubahan
            </button>
          </div>
        </div>
      )}

      {/* Edit Interests Modal */}
      {editInterestsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setEditInterestsOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-bold text-[#172030]">Hal yang aku suka</h3>
              <button
                type="button"
                onClick={() => setEditInterestsOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {ALL_INTERESTS.map((tag) => {
                const active = user.interests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`px-3.5 py-2 rounded-full text-[13px] ${
                      active
                        ? 'bg-[#8FA3E8] text-[#172030] font-bold'
                        : 'bg-[#F4F6FC] text-[#4B5668]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setEditInterestsOpen(false)}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Selesai
            </button>
          </div>
        </div>
      )}

      {/* Blocked Accounts Modal */}
      {blockedModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setBlockedModalOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-bold text-[#172030]">Akun yang diblokir</h3>
              <button
                type="button"
                onClick={() => setBlockedModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {blockedBuddies.length === 0 ? (
              <p className="text-[13px] text-[#525E70] py-3">
                Belum ada akun yang kamu blokir.
              </p>
            ) : (
              <div className="space-y-2.5">
                {blockedBuddies.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between bg-[#F6F8FC] p-3 rounded-2xl"
                  >
                    <div className="flex items-center gap-2.5">
                      <MascotAvatar variant={b.mascot} size="sm" />
                      <span className="text-[14px] font-bold text-[#172030]">{b.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUnblockBuddy(b.id)}
                      className="text-[12.5px] font-bold text-[#3C76DB] hover:underline"
                    >
                      Buka blokir
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Manage Data & Privacy Modal */}
      {dataModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setDataModalOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-bold text-[#172030]">Kelola data &amp; privasi</h3>
              <button
                type="button"
                onClick={() => setDataModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 mb-4">
              <button
                type="button"
                onClick={() => onUpdateUser({ anonymousDefault: !user.anonymousDefault })}
                className="w-full p-3.5 rounded-2xl bg-[#F5F7FC] flex items-center justify-between text-left"
              >
                <div>
                  <div className="text-[13.5px] font-bold text-[#172030]">
                    Selalu pakai nama samaran
                  </div>
                  <div className="text-[12px] text-[#525E70]">
                    Untuk ulasan &amp; cerita di komunitas
                  </div>
                </div>
                <span className="text-[12.5px] font-bold text-[#3C76DB]">
                  {user.anonymousDefault ? 'Aktif' : 'Nonaktif'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDataModalOpen(false);
                  setInfoModal({
                    title: 'Permintaan salinan data',
                    body: `Salinan ringkas data akun untuk ${user.email} telah disiapkan sesuai Kebijakan Privasi TitipCerita.`,
                  });
                }}
                className="w-full p-3.5 rounded-2xl bg-[#F5F7FC] text-left text-[13.5px] font-semibold text-[#172030]"
              >
                Minta salinan data akun saya
              </button>
            </div>
            <button
              type="button"
              onClick={() => setDataModalOpen(false)}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Generic Info Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">{infoModal.title}</h3>
            <p className="text-[13px] text-[#3B4659] whitespace-pre-line leading-relaxed mb-4">
              {infoModal.body}
            </p>
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {logoutConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setLogoutConfirmOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">Keluar dari akun?</h3>
            <p className="text-[13px] text-[#4B5668] mb-4">
              Kamu bisa masuk kembali kapan saja menggunakan email atau akun Google milikmu.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setLogoutConfirmOpen(false)}
                className="h-11 rounded-full bg-[#F2F4FA] text-[13.5px] font-semibold text-[#172030]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setLogoutConfirmOpen(false);
                  onLogout();
                }}
                className="h-11 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] text-[13.5px] font-bold text-[#172030]"
              >
                Keluar akun
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      {deleteConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setDeleteConfirmOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">Hapus akun?</h3>
            <p className="text-[13px] text-[#4B5668] mb-4">
              Semua data sesi dan profil akan dihapus dari perangkat ini dan kamu akan keluar ke
              halaman masuk.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(false)}
                className="h-11 rounded-full bg-[#F2F4FA] text-[13.5px] font-semibold text-[#172030]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteConfirmOpen(false);
                  onLogout();
                }}
                className="h-11 rounded-full bg-[#F4D9D6] text-[13.5px] font-bold text-[#7D2E27]"
              >
                Hapus akun
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* BANTUAN PROFESIONAL                                                        */
/* -------------------------------------------------------------------------- */
export const ProfessionalHelpScreen: React.FC<{
  onBack: () => void;
  onNavigate: (screen: ScreenName) => void;
}> = ({ onBack, onNavigate }) => {
  const [actionModal, setActionModal] = useState<{ title: string; body: string } | null>(null);

  return (
    <div className="min-h-screen tc-canvas-bg pb-10">
      <TopHeader title="Bantuan Profesional" onBack={onBack} onNavigate={onNavigate} />

      <div className="px-5">
        {/* Hero */}
        <div className="flex items-center justify-between gap-2 pt-2 pb-4">
          <div>
            <h2 className="text-[26px] font-bold text-[#172030] tracking-[-0.02em] leading-tight">
              Kamu layak
              <br />
              mendapat
              <br />
              dukungan.
            </h2>
            <p className="text-[12.5px] text-[#4B5668] mt-2 leading-snug">
              Tidak harus menghadapi semuanya sendirian.
            </p>
          </div>
          <MintMascot className="w-24 h-24 shrink-0" />
        </div>

        {/* Pelan-pelan box */}
        <div className="rounded-[20px] bg-[#DCEAE3] p-4 flex items-start gap-3 mb-4">
          <Heart className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
          <div>
            <h3 className="text-[13.5px] font-bold text-[#172030]">
              Pelan-pelan. Pilih bantuan yang kamu butuhkan.
            </h3>
            <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
              Buddy adalah teman sebaya, bukan psikolog, tenaga kesehatan, atau layanan krisis.
            </p>
          </div>
        </div>

        {/* Healing119.id Card */}
        <div className="bg-white rounded-[24px] p-5 tc-card-shadow mb-4">
          <div className="flex items-start gap-3 mb-3">
            <HeartHandshake className="w-6 h-6 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
            <div>
              <h3 className="text-[19px] font-bold text-[#172030]">Healing119.id</h3>
              <p className="text-[12px] text-[#525E70]">Layanan Kementerian Kesehatan RI</p>
            </div>
          </div>

          <p className="text-[13px] text-[#283244] leading-relaxed mb-4">
            Dukungan psikologis awal untuk tekanan emosional, keputusasaan, atau pikiran untuk
            menyakiti diri. Kamu boleh mencari pertolongan sekarang.
          </p>

          <a
            href="tel:119"
            className="w-full h-12 rounded-full bg-[#8FA3E8] hover:bg-[#7F94E0] text-[14.5px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-2.5 transition-colors"
          >
            <Phone className="w-4 h-4" />
            Telepon 119 ekstensi 8
          </a>

          <button
            type="button"
            onClick={() =>
              setActionModal({
                title: 'Akses WhatsApp Healing119.id',
                body: 'Kunjungi situs resmi Healing119.id dari Kementerian Kesehatan RI untuk terhubung dengan konselor melalui WhatsApp resmi layanan.',
              })
            }
            className="w-full h-12 rounded-full bg-white border border-[#E5E9F2] hover:bg-[#F7F9FD] text-[14px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-3.5"
          >
            <MessageSquare className="w-4 h-4" />
            Akses WhatsApp via Healing119.id
          </button>

          <p className="text-[11px] text-[#525E70] leading-relaxed">
            Kunjungi Healing119.id untuk akses WhatsApp dan informasi layanan. Ketersediaan
            mengikuti layanan; jika belum terhubung, coba kembali atau cari fasilitas kesehatan.
          </p>
        </div>

        {/* Emergency Box */}
        <div className="rounded-[20px] bg-[#EFE3E2] p-4 flex items-start gap-3 mb-4">
          <PhoneCall className="w-5 h-5 text-[#172030] shrink-0 mt-0.5" strokeWidth={1.8} />
          <div>
            <h3 className="text-[13.5px] font-bold text-[#172030]">Ada bahaya medis segera?</h3>
            <p className="text-[12.5px] text-[#3B4659] mt-1 leading-relaxed">
              Telepon 119 atau datang ke IGD terdekat. Jika memungkinkan, minta orang yang kamu
              percaya untuk menemanimu.
            </p>
          </div>
        </div>

        {/* Ongoing Support */}
        <div className="bg-white rounded-[24px] p-5 tc-card-shadow mb-5">
          <h3 className="text-[17px] font-bold text-[#172030] mb-2">
            Untuk dukungan berkelanjutan
          </h3>
          <p className="text-[12.5px] text-[#3B4659] leading-relaxed mb-4">
            Cari psikolog berizin atau tanyakan layanan kesehatan jiwa di Puskesmas/RS terdekat. Cek
            izin praktik, jadwal, dan biaya langsung dengan penyedia.
          </p>

          <button
            type="button"
            onClick={() =>
              setActionModal({
                title: 'Cari psikolog berizin',
                body: 'Kamu dapat memeriksa direktori psikolog klinis berizin melalui HIMPSI (Himpunan Psikologi Indonesia) atau layanan telekonseling resmi yang memiliki SIPP aktif.',
              })
            }
            className="w-full h-11 rounded-full bg-white border border-[#E5E9F2] hover:bg-[#F7F9FD] text-[13.5px] font-bold text-[#172030] flex items-center justify-center gap-2 mb-2.5"
          >
            <Search className="w-4 h-4" />
            Cari psikolog berizin
          </button>

          <button
            type="button"
            onClick={() =>
              setActionModal({
                title: 'Cari Puskesmas / RS terdekat',
                body: 'Banyak Puskesmas dan RSUD di Indonesia menyediakan poli psikologi atau layanan kesehatan jiwa dengan biaya terjangkau maupun BPJS Kesehatan.',
              })
            }
            className="w-full h-11 rounded-full bg-white border border-[#E5E9F2] hover:bg-[#F7F9FD] text-[13.5px] font-bold text-[#172030] flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4" />
            Cari Puskesmas / RS terdekat
          </button>
        </div>

        {/* Grounding Note */}
        <h3 className="text-[15.5px] font-bold text-[#172030] mb-1.5">
          Sambil menunggu, ambil satu jeda.
        </h3>
        <p className="text-[12.5px] text-[#3B4659] leading-relaxed mb-5">
          Cari tempat yang terasa aman, tarik napas perlahan, dan hubungi orang yang kamu percaya.
          Kamu tidak perlu menjelaskan semuanya sekaligus.
        </p>

        {/* Source Attribution */}
        <div className="text-[10.5px] text-[#525E70] leading-relaxed">
          <p className="font-bold uppercase tracking-wide text-[#172030] mb-0.5">
            SUMBER INFORMASI
          </p>
          <p>Kemenkes RI · Kenali layanan Healing119.id</p>
          <p className="break-all">
            https://kesprimkom.kemkes.go.id/konten/127/151/0/cegah-bunuh-diri-dukung-kesehatan-jiwa-kenali-layanan-healing119-id
          </p>
        </div>
      </div>

      {actionModal && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setActionModal(null)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold text-[#172030] mb-2">{actionModal.title}</h3>
            <p className="text-[13px] text-[#3B4659] leading-relaxed mb-4">{actionModal.body}</p>
            <button
              type="button"
              onClick={() => setActionModal(null)}
              className="w-full h-11 rounded-full bg-[#8FA3E8] text-[14px] font-bold text-[#172030]"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
