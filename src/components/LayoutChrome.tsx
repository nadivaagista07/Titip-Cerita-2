import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarHeart,
  Home,
  MoreHorizontal,
  ShieldCheck,
  User,
  Users,
  X,
} from 'lucide-react';
import { ScreenName } from '../types';

interface TopHeaderProps {
  title: string;
  onBack?: () => void;
  showBack?: boolean;
  onNavigate?: (screen: ScreenName) => void;
  rightAction?: React.ReactNode;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  title,
  onBack,
  showBack = true,
  onNavigate,
  rightAction,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between px-5 pt-5 pb-3 relative z-20">
        <div className="flex items-center gap-3 min-w-0">
          {showBack && onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali"
              className="w-10 h-10 rounded-full bg-white tc-card-shadow flex items-center justify-center text-[#172030] hover:bg-slate-50 active:scale-95 transition-transform shrink-0"
            >
              <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>
          )}
          <h1 className="text-[17px] font-bold text-[#172030] tracking-[-0.01em] truncate">
            {title}
          </h1>
        </div>

        {rightAction ? (
          rightAction
        ) : (
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu lainnya"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#172030] hover:bg-white/60 active:scale-95 transition-all shrink-0"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        )}
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172030]/35 backdrop-blur-[2px] flex items-end justify-center sm:items-center p-4"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-full max-w-[390px] bg-white rounded-[28px] p-5 tc-nav-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-bold text-[#172030]">Pintasan cepat</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F2F4FA] flex items-center justify-center text-[#525E70]"
                aria-label="Tutup menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              {onNavigate && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('home');
                    }}
                    className="w-full text-left px-4 py-3 rounded-2xl text-[14px] font-medium text-[#172030] hover:bg-[#F4F6FC] flex items-center gap-3"
                  >
                    <Home className="w-4 h-4 text-[#525E70]" />
                    Beranda
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('find-buddy');
                    }}
                    className="w-full text-left px-4 py-3 rounded-2xl text-[14px] font-medium text-[#172030] hover:bg-[#F4F6FC] flex items-center gap-3"
                  >
                    <Users className="w-4 h-4 text-[#525E70]" />
                    Temukan Buddy
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('professional-help');
                    }}
                    className="w-full text-left px-4 py-3 rounded-2xl text-[14px] font-medium text-[#172030] hover:bg-[#F4F6FC] flex items-center gap-3"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#C26A5A]" />
                    Bantuan Profesional (Healing119.id)
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

interface BottomTabBarProps {
  active: 'home' | 'komunitas' | 'sesi-saya' | 'profil';
  onSelect: (tab: 'home' | 'komunitas' | 'sesi-saya' | 'profil') => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ active, onSelect }) => {
  const tabs: {
    id: 'home' | 'komunitas' | 'sesi-saya' | 'profil';
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'komunitas', label: 'Komunitas', icon: Users },
    { id: 'sesi-saya', label: 'Sesi Saya', icon: CalendarHeart },
    { id: 'profil', label: 'Profil', icon: User },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[398px] z-40">
      <nav
        aria-label="Navigasi utama"
        className="bg-white/95 backdrop-blur-md rounded-[30px] p-1.5 tc-nav-shadow grid grid-cols-4 gap-1 border border-white/80"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelect(tab.id)}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-[24px] transition-all duration-200 min-h-[52px] ${
                isActive
                  ? 'bg-[#8FA3E8] text-[#172030] font-bold shadow-xs'
                  : 'text-[#394558] hover:bg-[#F3F6FC] font-medium'
              }`}
            >
              <Icon className="w-[19px] h-[19px] mb-1" strokeWidth={isActive ? 2.1 : 1.75} />
              <span className="text-[11px] leading-none whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
