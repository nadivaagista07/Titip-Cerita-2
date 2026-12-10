export type ServiceType = 'Story' | 'Chat' | 'Study';

export type ScreenName =
  | 'splash'
  | 'login'
  | 'register'
  | 'onboarding-age'
  | 'onboarding-need'
  | 'onboarding-interests'
  | 'home'
  | 'find-buddy'
  | 'buddy-profile'
  | 'komunitas'
  | 'booking'
  | 'payment'
  | 'payment-va'
  | 'payment-qris'
  | 'payment-success'
  | 'chat-room'
  | 'study-room'
  | 'professional-help'
  | 'sesi-saya'
  | 'profil';

export type MascotVariant = 'purple' | 'mint';

export type PaymentMethod = 'ewallet' | 'bank' | 'qris';

export type SessionStatus = 'upcoming' | 'active' | 'completed';

export interface UserProfile {
  name: string;
  email: string;
  birthDate: string; // ISO YYYY-MM-DD
  age: number;
  guardianApproved: boolean;
  joinedLabel: string;
  preferredNeed: ServiceType;
  interests: string[];
  notificationsEnabled: boolean;
  anonymousDefault: boolean;
}

export interface ServicePricingOption {
  durationLabel: string;
  durationMinutes: number;
  price: number;
}

export interface BuddyReview {
  id: string;
  author: string;
  age?: number;
  service: ServiceType;
  rating: number;
  date: string;
  text: string;
  tags?: string[];
}

export interface Buddy {
  id: string;
  name: string;
  mascot: MascotVariant;
  age: number;
  language: string;
  verified: boolean;
  rating: string;
  reviewCount: number;
  sessionCount: number;
  tagline: string;
  bio: string[];
  interests: string[];
  services: ServiceType[];
  availableToday: boolean;
  pricing: Record<ServiceType, ServicePricingOption[]>;
  reviews: BuddyReview[];
}

export interface CommunityReply {
  id: string;
  author: string;
  mascot: MascotVariant;
  timeAgo: string;
  text: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  mascot: MascotVariant;
  timeAgo: string;
  tag: string;
  content: string;
  hugs: number;
  cheers: number;
  meToo: number;
  hugged?: boolean;
  cheered?: boolean;
  meTooed?: boolean;
  saved?: boolean;
  replies: CommunityReply[];
}

export interface ChatMessage {
  id: string;
  sender: 'buddy' | 'user';
  text: string;
  time: string;
  read?: boolean;
}

export interface SessionBooking {
  id: string;
  orderId: string;
  buddyId: string;
  buddyName: string;
  buddyMascot: MascotVariant;
  service: ServiceType;
  durationLabel: string;
  durationMinutes: number;
  dateLabel: string;
  timeSlot: string;
  price: number;
  paymentMethodLabel: string;
  status: SessionStatus;
  remainingSeconds: number;
  messages: ChatMessage[];
  review?: {
    rating: number;
    tags: string[];
    comment: string;
    anonymous: boolean;
  };
}

export interface DraftBooking {
  buddyId: string;
  service: ServiceType;
  durationIndex: number;
  dateIndex: number;
  timeSlot: string;
  paymentMethod: PaymentMethod;
  ewalletProvider: 'GoPay' | 'OVO' | 'DANA';
}
