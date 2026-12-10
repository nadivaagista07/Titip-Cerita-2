import React, { useEffect, useMemo, useState } from 'react';
import {
  BUDDIES,
  calculateAgeFromIso,
  DEFAULT_USER,
  INITIAL_POSTS,
  INITIAL_SESSIONS,
  WEEK_DAYS,
} from './data/seedData';
import {
  CommunityPost,
  DraftBooking,
  ScreenName,
  ServiceType,
  SessionBooking,
  SessionStatus,
  UserProfile,
} from './types';
import { BottomTabBar } from './components/LayoutChrome';
import {
  LoginScreen,
  OnboardingAgeScreen,
  OnboardingInterestsScreen,
  OnboardingNeedScreen,
  RegisterScreen,
  SplashScreen,
} from './screens/AuthOnboardingScreens';
import { HomeScreen } from './screens/HomeScreen';
import { BuddyProfileScreen, FindBuddyScreen } from './screens/DiscoveryScreens';
import { KomunitasScreen } from './screens/KomunitasScreen';
import {
  BookingScreen,
  PaymentQRISScreen,
  PaymentScreen,
  PaymentSuccessScreen,
  PaymentVAScreen,
} from './screens/BookingPaymentScreens';
import { SessionRoomScreen } from './screens/SessionRoomScreens';
import { RatingReviewSheet, SesiSayaScreen } from './screens/SesiSayaScreen';
import { ProfessionalHelpScreen, ProfilScreen } from './screens/ProfilHelpScreens';

const STORAGE_KEY = 'titipcerita_app_state_v1';

const BUDDY_REPLIES: Record<ServiceType, string[]> = {
  Chat: [
    'Aku dengerin kok. Pelan-pelan aja ceritanya, nggak perlu buru-buru.',
    'Wajar banget kalau rasanya berat. Bagian mana yang paling bikin pikiranmu penuh hari ini?',
    'Makasih sudah percaya cerita ke aku. Kamu udah berusaha sebaik mungkin sejauh ini.',
    'Kita bahas satu per satu pelan-pelan ya, mulai dari yang paling ringan menurutmu.',
  ],
  Study: [
    'Mantap! Kita jalanin 25 menit fokus dulu, nanti pas istirahat 5 menit kabari progresmu ya.',
    'Pelan-pelan aja satu paragraf atau satu soal dulu. Aku juga lagi nemenin fokus di sini.',
    'Kalau mulai buntu, boleh ketik di sini biar kita pecah jadi langkah yang lebih kecil.',
  ],
  Story: [
    'Aku baca setiap kalimatmu pelan-pelan. Terima kasih sudah berani menaruh ceritamu di sini.',
    'Perasaanmu valid banget. Nggak apa-apa kalau belum punya semua jawabannya sekarang.',
    'Lanjutkan kapan pun kamu siap, aku masih di sini mendengarkan.',
  ],
};

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('splash');
  const [history, setHistory] = useState<ScreenName[]>([]);

  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.user) return parsed.user;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_USER;
  });

  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.posts)) return parsed.posts;
      }
    } catch {
      // ignore
    }
    return INITIAL_POSTS;
  });

  const [sessions, setSessions] = useState<SessionBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.sessions)) return parsed.sessions;
      }
    } catch {
      // ignore
    }
    return INITIAL_SESSIONS;
  });

  const [blockedIds, setBlockedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.blockedIds)) return parsed.blockedIds;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [discoveryService, setDiscoveryService] = useState<ServiceType>('Chat');
  const [selectedBuddyId, setSelectedBuddyId] = useState<string>('nara');
  const [sesiTab, setSesiTab] = useState<SessionStatus>('upcoming');
  const [activeRoomSessionId, setActiveRoomSessionId] = useState<string>('ses-active-1');
  const [latestOrderSessionId, setLatestOrderSessionId] = useState<string>('ses-upcoming-1');
  const [reviewTargetSessionId, setReviewTargetSessionId] = useState<string | null>(null);

  const [draft, setDraft] = useState<DraftBooking>({
    buddyId: 'nara',
    service: 'Chat',
    durationIndex: 0,
    dateIndex: 2, // Sel 20 Okt 2026
    timeSlot: '19.00',
    paymentMethod: 'ewallet',
    ewalletProvider: 'GoPay',
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, posts, sessions, blockedIds })
      );
    } catch {
      // ignore quota errors
    }
  }, [user, posts, sessions, blockedIds]);

  const navigate = (next: ScreenName, pushHistory = true) => {
    if (pushHistory && next !== screen) {
      setHistory((prev) => [...prev.slice(-15), screen]);
    }
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goBack = (fallback: ScreenName = 'home') => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setScreen(prev);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      setScreen(fallback);
    }
  };

  const visibleBuddies = useMemo(
    () => BUDDIES.filter((b) => !blockedIds.includes(b.id)),
    [blockedIds]
  );

  const blockedBuddies = useMemo(
    () => BUDDIES.filter((b) => blockedIds.includes(b.id)),
    [blockedIds]
  );

  const selectedBuddy = useMemo(
    () => BUDDIES.find((b) => b.id === selectedBuddyId) ?? BUDDIES[0],
    [selectedBuddyId]
  );

  const bookingBuddy = useMemo(
    () => BUDDIES.find((b) => b.id === draft.buddyId) ?? BUDDIES[0],
    [draft.buddyId]
  );

  const activeRoomSession = useMemo(
    () => sessions.find((s) => s.id === activeRoomSessionId) ?? sessions[0],
    [sessions, activeRoomSessionId]
  );

  const latestOrderSession = useMemo(
    () => sessions.find((s) => s.id === latestOrderSessionId) ?? sessions[0],
    [sessions, latestOrderSessionId]
  );

  const reviewTargetSession = useMemo(
    () => sessions.find((s) => s.id === reviewTargetSessionId) ?? null,
    [sessions, reviewTargetSessionId]
  );

  /* ----------------------------- Auth & Onboarding ----------------------------- */
  const handleLogin = (email: string) => {
    const derivedName = email.split('@')[0]?.trim();
    setUser((prev) => ({
      ...prev,
      email,
      name:
        derivedName && derivedName !== 'nama'
          ? derivedName.charAt(0).toUpperCase() + derivedName.slice(1)
          : prev.name,
    }));
    navigate('home', false);
    setHistory([]);
  };

  const handleGoogleLogin = () => {
    setUser((prev) => ({
      ...prev,
      name: prev.name || 'Alya',
      email: prev.email || 'alya@email.com',
    }));
    navigate('home', false);
    setHistory([]);
  };

  const handleRegister = (payload: { name: string; email: string; birthDate: string }) => {
    const age = calculateAgeFromIso(payload.birthDate);
    setUser((prev) => ({
      ...prev,
      name: payload.name,
      email: payload.email,
      birthDate: payload.birthDate,
      age,
      guardianApproved: age >= 18,
    }));
    navigate('onboarding-age');
  };

  /* ------------------------------- Booking Flow -------------------------------- */
  const startBooking = (buddyId: string, service: ServiceType, durationIndex = 0) => {
    setSelectedBuddyId(buddyId);
    setDraft((prev) => ({
      ...prev,
      buddyId,
      service,
      durationIndex,
    }));
    navigate('booking');
  };

  const finalizePayment = (methodLabel: string) => {
    const durations = bookingBuddy.pricing[draft.service] ?? bookingBuddy.pricing.Chat;
    const chosen = durations[Math.min(draft.durationIndex, durations.length - 1)];
    const dayObj = WEEK_DAYS[draft.dateIndex] ?? WEEK_DAYS[2];
    const [h, m] = draft.timeSlot.split('.').map(Number);
    const totalMins = h * 60 + m + chosen.durationMinutes;
    const endH = String(Math.floor(totalMins / 60) % 24).padStart(2, '0');
    const endM = String(totalMins % 60).padStart(2, '0');
    const orderNum = Math.floor(10 + Math.random() * 89);

    const newSession: SessionBooking = {
      id: `ses-${Date.now()}`,
      orderId: `TC${dayObj.date}1026${orderNum}`,
      buddyId: bookingBuddy.id,
      buddyName: bookingBuddy.name,
      buddyMascot: bookingBuddy.mascot,
      service: draft.service,
      durationLabel: chosen.durationLabel,
      durationMinutes: chosen.durationMinutes,
      dateLabel: dayObj.label,
      timeSlot: `${draft.timeSlot}–${endH}.${endM} WIB`,
      price: chosen.price,
      paymentMethodLabel: methodLabel,
      status: 'upcoming',
      remainingSeconds: chosen.durationMinutes * 60,
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          sender: 'buddy',
          text:
            draft.service === 'Study'
              ? `Hai ${user.name}, aku ${bookingBuddy.name}. Kita fokus 25 menit dulu ya. Target kecilmu sesi ini apa?`
              : `Hai ${user.name}, aku ${bookingBuddy.name}. Makasih sudah datang. Mau mulai dari kabarmu hari ini?`,
          time: draft.timeSlot,
        },
      ],
    };

    setSessions((prev) => [newSession, ...prev]);
    setLatestOrderSessionId(newSession.id);
    navigate('payment-success');
  };

  /* ------------------------------- Komunitas ----------------------------------- */
  const handleReactPost = (postId: string, kind: 'hug' | 'cheer' | 'meToo') => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        if (kind === 'hug') {
          const next = !p.hugged;
          return { ...p, hugged: next, hugs: p.hugs + (next ? 1 : -1) };
        }
        if (kind === 'cheer') {
          const next = !p.cheered;
          return { ...p, cheered: next, cheers: p.cheers + (next ? 1 : -1) };
        }
        const next = !p.meTooed;
        return { ...p, meTooed: next, meToo: p.meToo + (next ? 1 : -1) };
      })
    );
  };

  const handleToggleSavePost = (postId: string) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, saved: !p.saved } : p)));
  };

  const handleAddPost = (payload: { author: string; tag: string; content: string }) => {
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: payload.author,
      mascot: Math.random() > 0.5 ? 'purple' : 'mint',
      timeAgo: 'Baru saja',
      tag: payload.tag,
      content: payload.content,
      hugs: 1,
      cheers: 0,
      meToo: 0,
      replies: [],
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleAddReply = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: user.anonymousDefault ? 'Langit teduh' : user.name,
                  mascot: 'purple',
                  timeAgo: 'Baru saja',
                  text,
                },
              ],
            }
          : p
      )
    );
  };

  /* ------------------------------- Session Room -------------------------------- */
  const handleSendMessage = (sessionId: string, text: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}.${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              messages: [
                ...s.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'user',
                  text,
                  time: timeStr,
                  read: true,
                },
              ],
            }
          : s
      )
    );

    const target = sessions.find((s) => s.id === sessionId);
    const service = target?.service ?? 'Chat';
    const pool = BUDDY_REPLIES[service];
    const replyText = pool[Math.floor(Math.random() * pool.length)];

    setTimeout(() => {
      const replyNow = new Date();
      const replyTime = `${String(replyNow.getHours()).padStart(2, '0')}.${String(
        replyNow.getMinutes()
      ).padStart(2, '0')}`;
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  {
                    id: `msg-reply-${Date.now()}`,
                    sender: 'buddy',
                    text: replyText,
                    time: replyTime,
                  },
                ],
              }
            : s
        )
      );
    }, 1300);
  };

  const handleStartUpcomingSession = (sessionId: string) => {
    const target = sessions.find((s) => s.id === sessionId);
    if (!target) return;
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: 'active' } : s))
    );
    setActiveRoomSessionId(sessionId);
    navigate(target.service === 'Study' ? 'study-room' : 'chat-room');
  };

  const handleEnterActiveRoom = (sessionId: string) => {
    const target = sessions.find((s) => s.id === sessionId);
    if (!target) return;
    setActiveRoomSessionId(sessionId);
    navigate(target.service === 'Study' ? 'study-room' : 'chat-room');
  };

  const handleEndSession = (sessionId: string) => {
    setReviewTargetSessionId(sessionId);
  };

  const handleSubmitReview = (payload: {
    sessionId: string;
    rating: number;
    tags: string[];
    comment: string;
    anonymous: boolean;
  }) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === payload.sessionId
          ? {
              ...s,
              status: 'completed',
              remainingSeconds: 0,
              review: {
                rating: payload.rating,
                tags: payload.tags,
                comment: payload.comment,
                anonymous: payload.anonymous,
              },
            }
          : s
      )
    );
    setReviewTargetSessionId(null);
    setSesiTab('completed');
    navigate('sesi-saya', false);
  };

  const handleDismissReview = () => {
    if (reviewTargetSessionId) {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === reviewTargetSessionId
            ? { ...s, status: 'completed', remainingSeconds: 0 }
            : s
        )
      );
    }
    setReviewTargetSessionId(null);
    setSesiTab('completed');
    navigate('sesi-saya', false);
  };

  const showBottomBar =
    screen === 'home' ||
    screen === 'komunitas' ||
    screen === 'sesi-saya' ||
    screen === 'profil';

  return (
    <div className="min-h-screen w-full tc-canvas-bg">
      <main className="w-full max-w-[430px] mx-auto min-h-screen tc-canvas-bg sm:shadow-[0_0_50px_rgba(23,32,48,0.07)] relative">
        {screen === 'splash' && <SplashScreen onDone={() => navigate('login', false)} />}

        {screen === 'login' && (
          <LoginScreen
            onLogin={handleLogin}
            onGoogleLogin={handleGoogleLogin}
            onGoRegister={() => navigate('register')}
          />
        )}

        {screen === 'register' && (
          <RegisterScreen
            onBack={() => goBack('login')}
            onGoLogin={() => navigate('login')}
            onGoogleRegister={handleGoogleLogin}
            onRegister={handleRegister}
          />
        )}

        {screen === 'onboarding-age' && (
          <OnboardingAgeScreen
            user={user}
            onBack={() => goBack('register')}
            onUpdateBirthDate={(iso, guardianApproved) =>
              setUser((prev) => ({
                ...prev,
                birthDate: iso,
                age: calculateAgeFromIso(iso),
                guardianApproved,
              }))
            }
            onNext={() => navigate('onboarding-need')}
          />
        )}

        {screen === 'onboarding-need' && (
          <OnboardingNeedScreen
            selectedNeed={user.preferredNeed}
            onSelectNeed={(need) => {
              setUser((prev) => ({ ...prev, preferredNeed: need }));
              setDiscoveryService(need);
            }}
            onBack={() => goBack('onboarding-age')}
            onNext={() => navigate('onboarding-interests')}
          />
        )}

        {screen === 'onboarding-interests' && (
          <OnboardingInterestsScreen
            selectedInterests={user.interests}
            onToggleInterest={(interest) =>
              setUser((prev) => ({
                ...prev,
                interests: prev.interests.includes(interest)
                  ? prev.interests.filter((i) => i !== interest)
                  : [...prev.interests, interest],
              }))
            }
            onBack={() => goBack('onboarding-need')}
            onFinish={() => {
              setHistory([]);
              navigate('home', false);
            }}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            user={user}
            buddies={visibleBuddies}
            onNavigate={(s) => navigate(s)}
            onSelectService={(srv) => {
              setDiscoveryService(srv);
              navigate('find-buddy');
            }}
            onSelectBuddy={(id) => {
              setSelectedBuddyId(id);
              navigate('buddy-profile');
            }}
            onQuickBook={(buddyId, srv, durIdx) => startBooking(buddyId, srv, durIdx)}
          />
        )}

        {screen === 'find-buddy' && (
          <FindBuddyScreen
            user={user}
            buddies={visibleBuddies}
            activeService={discoveryService}
            onChangeService={setDiscoveryService}
            onBack={() => goBack('home')}
            onSelectBuddy={(id) => {
              setSelectedBuddyId(id);
              navigate('buddy-profile');
            }}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'buddy-profile' && (
          <BuddyProfileScreen
            buddy={selectedBuddy}
            onBack={() => goBack('find-buddy')}
            onBookService={(buddyId, srv, durIdx) => startBooking(buddyId, srv, durIdx ?? 0)}
            onBlockBuddy={(buddyId) => {
              setBlockedIds((prev) => (prev.includes(buddyId) ? prev : [...prev, buddyId]));
              goBack('find-buddy');
            }}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'komunitas' && (
          <KomunitasScreen
            posts={posts}
            onReact={handleReactPost}
            onToggleSave={handleToggleSavePost}
            onAddPost={handleAddPost}
            onAddReply={handleAddReply}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'booking' && (
          <BookingScreen
            buddy={bookingBuddy}
            draft={draft}
            onUpdateDraft={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
            onChangeBuddy={() => navigate('find-buddy')}
            onBack={() => goBack('buddy-profile')}
            onContinueToPayment={() => navigate('payment')}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'payment' && (
          <PaymentScreen
            user={user}
            buddy={bookingBuddy}
            draft={draft}
            onUpdateDraft={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
            onBack={() => goBack('booking')}
            onPayEwallet={() => finalizePayment(draft.ewalletProvider)}
            onGoVA={() => navigate('payment-va')}
            onGoQRIS={() => navigate('payment-qris')}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'payment-va' && (
          <PaymentVAScreen
            buddy={bookingBuddy}
            draft={draft}
            onBack={() => goBack('payment')}
            onConfirmPaid={() => finalizePayment('BCA Virtual Account')}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'payment-qris' && (
          <PaymentQRISScreen
            buddy={bookingBuddy}
            draft={draft}
            onBack={() => goBack('payment')}
            onConfirmPaid={() => finalizePayment('QRIS')}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'payment-success' && (
          <PaymentSuccessScreen
            session={latestOrderSession}
            onViewSessions={() => {
              setSesiTab('upcoming');
              navigate('sesi-saya', false);
            }}
            onGoHome={() => {
              setHistory([]);
              navigate('home', false);
            }}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {(screen === 'chat-room' || screen === 'study-room') && activeRoomSession && (
          <SessionRoomScreen
            session={activeRoomSession}
            userName={user.name}
            onBack={() => goBack('sesi-saya')}
            onSendMessage={handleSendMessage}
            onOpenProfessionalHelp={() => navigate('professional-help')}
            onEndSession={handleEndSession}
          />
        )}

        {screen === 'professional-help' && (
          <ProfessionalHelpScreen
            onBack={() => goBack('home')}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'sesi-saya' && (
          <SesiSayaScreen
            key={sesiTab}
            sessions={sessions}
            initialTab={sesiTab}
            onEnterRoom={handleEnterActiveRoom}
            onStartUpcoming={handleStartUpcomingSession}
            onBookAgain={(buddyId, srv) => startBooking(buddyId, srv, 0)}
            onOpenReview={(sessionId) => setReviewTargetSessionId(sessionId)}
            onNavigate={(s) => navigate(s)}
          />
        )}

        {screen === 'profil' && (
          <ProfilScreen
            user={user}
            blockedBuddies={blockedBuddies}
            onUnblockBuddy={(buddyId) =>
              setBlockedIds((prev) => prev.filter((id) => id !== buddyId))
            }
            onUpdateUser={(patch) => setUser((prev) => ({ ...prev, ...patch }))}
            onNavigate={(s) => navigate(s)}
            onLogout={() => {
              setHistory([]);
              navigate('login', false);
            }}
          />
        )}

        {showBottomBar && (
          <BottomTabBar
            active={screen as 'home' | 'komunitas' | 'sesi-saya' | 'profil'}
            onSelect={(tab) => {
              if (tab === 'sesi-saya') setSesiTab('upcoming');
              navigate(tab, false);
            }}
          />
        )}

        {reviewTargetSession && (
          <RatingReviewSheet
            session={reviewTargetSession}
            onSubmit={handleSubmitReview}
            onDismiss={handleDismissReview}
          />
        )}
      </main>
    </div>
  );
}
