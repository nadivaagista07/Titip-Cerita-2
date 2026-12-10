import { Buddy, CommunityPost, SessionBooking, UserProfile } from '../types';

export const ALL_INTERESTS = [
  'Musik',
  'Film & serial',
  'Buku',
  'Kehidupan kampus',
  'Karier',
  'Belajar bahasa',
  'Seni',
  'Game',
  'Olahraga',
  'Journaling',
];

export const DEFAULT_USER: UserProfile = {
  name: 'Alya',
  email: 'alya@email.com',
  birthDate: '2005-05-12',
  age: 21,
  guardianApproved: true,
  joinedLabel: 'Oktober 2026',
  preferredNeed: 'Chat',
  interests: ['Musik', 'Kehidupan kampus', 'Journaling'],
  notificationsEnabled: true,
  anonymousDefault: true,
};

export const BUDDIES: Buddy[] = [
  {
    id: 'nara',
    name: 'Nara',
    mascot: 'purple',
    age: 23,
    language: 'Bahasa Indonesia',
    verified: true,
    rating: '4,9',
    reviewCount: 86,
    sessionCount: 128,
    tagline: 'Cerita pelan-pelan, aku dengarkan.',
    bio: [
      'Aku suka mendengar cerita kecil tentang hari yang panjang. Kita bisa ngobrol soal kampus, musik favorit, atau sekadar duduk bareng sambil belajar.',
      'Nggak perlu menyiapkan topik. Mulai dari yang terasa nyaman buatmu.',
    ],
    interests: ['Musik', 'Kampus', 'Journaling'],
    services: ['Story', 'Chat', 'Study'],
    availableToday: true,
    pricing: {
      Story: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Chat: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Study: [
        { durationLabel: '1 jam', durationMinutes: 60, price: 20000 },
        { durationLabel: '2 jam', durationMinutes: 120, price: 35000 },
      ],
    },
    reviews: [
      {
        id: 'r1',
        author: 'Rani',
        age: 21,
        service: 'Chat',
        rating: 5,
        date: '18 Okt 2026',
        text: 'Nara bikin aku nyaman cerita, tanpa buru-buru.',
        tags: ['Pendengar baik', 'Tidak menghakimi'],
      },
      {
        id: 'r2',
        author: 'Jasten Kaina',
        age: 22,
        service: 'Chat',
        rating: 5,
        date: '26 Des 2025',
        text: 'Awalnya bingung mau mulai dari mana. Nara bikin aku nyaman cerita, tanpa buru-buru.',
        tags: ['Hangat', 'Pendengar baik'],
      },
      {
        id: 'r3',
        author: 'Nama samaran',
        service: 'Study',
        rating: 5,
        date: '10 Okt 2026',
        text: 'Pomodoro bareng Nara bikin skripsi akhirnya gerak dua bab malam ini.',
        tags: ['Membantu fokus'],
      },
    ],
  },
  {
    id: 'dimas',
    name: 'Dimas',
    mascot: 'mint',
    age: 24,
    language: 'Bahasa Indonesia',
    verified: true,
    rating: '4,8',
    reviewCount: 64,
    sessionCount: 96,
    tagline: 'Belajar bareng, satu langkah dulu.',
    bio: [
      'Kalau lagi numpuk tugas atau susah mulai fokus, kita bisa pecah target kecil bareng lewat Pomodoro.',
      'Nggak harus langsung selesai semua—yang penting ada teman yang nemenin.',
    ],
    interests: ['Karier', 'Buku', 'Belajar bahasa'],
    services: ['Study', 'Chat', 'Story'],
    availableToday: true,
    pricing: {
      Story: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Chat: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Study: [
        { durationLabel: '1 jam', durationMinutes: 60, price: 20000 },
        { durationLabel: '2 jam', durationMinutes: 120, price: 35000 },
      ],
    },
    reviews: [
      {
        id: 'r4',
        author: 'Rani Irene',
        age: 20,
        service: 'Study',
        rating: 5,
        date: '02 Jan 2026',
        text: 'Akhirnya tugas selesai. Ada teman fokus bikin belajar terasa lebih ringan.',
        tags: ['Membantu fokus', 'Sabar'],
      },
    ],
  },
  {
    id: 'salsa',
    name: 'Salsa',
    mascot: 'mint',
    age: 22,
    language: 'Bahasa Indonesia',
    verified: true,
    rating: '4,9',
    reviewCount: 51,
    sessionCount: 74,
    tagline: 'Musik, film, dan obrolan sehari-hari.',
    bio: [
      'Aku senang ngobrol santai soal playlist baru, film yang bikin mikir, sampai hari-hari yang rasanya campur aduk.',
      'Kamu bebas cerita sebentar atau panjang, sesuai kenyamananmu.',
    ],
    interests: ['Musik', 'Film & serial', 'Seni'],
    services: ['Chat', 'Story'],
    availableToday: true,
    pricing: {
      Story: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Chat: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Study: [
        { durationLabel: '1 jam', durationMinutes: 60, price: 20000 },
        { durationLabel: '2 jam', durationMinutes: 120, price: 35000 },
      ],
    },
    reviews: [
      {
        id: 'r5',
        author: 'Dina',
        age: 21,
        service: 'Chat',
        rating: 5,
        date: '14 Okt 2026',
        text: 'Salsa nyambung banget diajak ngobrol soal musik dan keseharian.',
        tags: ['Hangat', 'Pendengar baik'],
      },
    ],
  },
  {
    id: 'raka',
    name: 'Raka',
    mascot: 'purple',
    age: 24,
    language: 'Bahasa Indonesia',
    verified: true,
    rating: '4,8',
    reviewCount: 42,
    sessionCount: 56,
    tagline: 'Teman ngobrol tentang dunia kampus.',
    bio: [
      'Pernah ngerasa capek sama organisasi, praktikum, atau bingung habis lulus mau ke mana? Yuk ngobrol santai.',
      'Aku di sini buat dengerin tanpa menggurui.',
    ],
    interests: ['Kampus', 'Game', 'Olahraga'],
    services: ['Chat', 'Study', 'Story'],
    availableToday: true,
    pricing: {
      Story: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Chat: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Study: [
        { durationLabel: '1 jam', durationMinutes: 60, price: 20000 },
        { durationLabel: '2 jam', durationMinutes: 120, price: 35000 },
      ],
    },
    reviews: [
      {
        id: 'r6',
        author: 'Bagas',
        age: 20,
        service: 'Chat',
        rating: 5,
        date: '12 Okt 2026',
        text: 'Enak diajak cerita soal dinamika kuliah dan magang.',
        tags: ['Tidak menghakimi'],
      },
    ],
  },
  {
    id: 'kira',
    name: 'Kira',
    mascot: 'mint',
    age: 23,
    language: 'Bahasa Indonesia',
    verified: true,
    rating: '4,9',
    reviewCount: 39,
    sessionCount: 61,
    tagline: 'Ruang aman untuk bercerita tanpa terburu-buru.',
    bio: [
      'Kadang kita cuma butuh satu orang yang mendengarkan sampai kalimat terakhir tanpa memotong.',
      'Aku juga suka journaling dan membaca buku pelan-pelan.',
    ],
    interests: ['Journaling', 'Buku', 'Seni'],
    services: ['Story', 'Chat'],
    availableToday: false,
    pricing: {
      Story: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Chat: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Study: [
        { durationLabel: '1 jam', durationMinutes: 60, price: 20000 },
        { durationLabel: '2 jam', durationMinutes: 120, price: 35000 },
      ],
    },
    reviews: [
      {
        id: 'r7',
        author: 'Mira',
        age: 23,
        service: 'Story',
        rating: 5,
        date: '09 Okt 2026',
        text: 'Tenang banget pembawaannya, berasa didengar seutuhnya.',
        tags: ['Pendengar baik', 'Tenang'],
      },
    ],
  },
  {
    id: 'bima',
    name: 'Bima',
    mascot: 'purple',
    age: 25,
    language: 'Bahasa Indonesia',
    verified: true,
    rating: '4,8',
    reviewCount: 31,
    sessionCount: 48,
    tagline: 'Teman diskusi tugas, skripsi, dan fokus kerja.',
    bio: [
      'Kita bisa duduk bareng online, pasang timer fokus, dan rayakan progres sekecil apa pun.',
      'Cocok buat yang lagi butuh accountability partner tanpa tekanan.',
    ],
    interests: ['Karier', 'Kampus', 'Musik'],
    services: ['Study', 'Chat'],
    availableToday: true,
    pricing: {
      Story: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Chat: [
        { durationLabel: '30 menit', durationMinutes: 30, price: 15000 },
        { durationLabel: '1 jam', durationMinutes: 60, price: 25000 },
      ],
      Study: [
        { durationLabel: '1 jam', durationMinutes: 60, price: 20000 },
        { durationLabel: '2 jam', durationMinutes: 120, price: 35000 },
      ],
    },
    reviews: [
      {
        id: 'r8',
        author: 'Tio',
        age: 22,
        service: 'Study',
        rating: 5,
        date: '05 Okt 2026',
        text: 'Sesi 2 jam nggak kerasa karena ditemenin dengan santai.',
        tags: ['Membantu fokus'],
      },
    ],
  },
];

export const INITIAL_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Langit kecil',
    mascot: 'purple',
    timeAgo: '12 menit lalu',
    tag: '#KehidupanKampus',
    content:
      'Hari ini akhirnya berani presentasi, walau tangan masih gemetar. Ternyata langkah kecil juga tetap langkah, ya.',
    hugs: 24,
    cheers: 18,
    meToo: 12,
    replies: [
      {
        id: 'rep-1',
        author: 'Awan teduh',
        mascot: 'mint',
        timeAgo: '8 menit lalu',
        text: 'Bangga banget sama kamu! Berani maju walau gemetar itu butuh tenaga besar.',
      },
      {
        id: 'rep-2',
        author: 'Kopi sore',
        mascot: 'purple',
        timeAgo: '4 menit lalu',
        text: 'Selamat ya! Semoga malam ini bisa istirahat dengan lega.',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'Ruang jeda',
    mascot: 'mint',
    timeAgo: '45 menit lalu',
    tag: '#PelanPelanAja',
    content:
      'Buat yang hari ini belum produktif: istirahat bukan berarti tertinggal. Lagi belajar bilang ini ke diri sendiri juga.',
    hugs: 31,
    cheers: 21,
    meToo: 19,
    replies: [
      {
        id: 'rep-3',
        author: 'Daun pagi',
        mascot: 'mint',
        timeAgo: '30 menit lalu',
        text: 'Makasih sudah ngingetin. Hari ini aku juga lagi belajar berhenti menyalahkan diri.',
      },
    ],
  },
  {
    id: 'post-3',
    author: 'Senja tenang',
    mascot: 'purple',
    timeAgo: '2 jam lalu',
    tag: '#MusikMalam',
    content:
      'Lagi muter lagu yang sama dari kemarin sambil ngerapihin meja belajar. Rasanya pelan-pelan pikiran ikut rapi.',
    hugs: 14,
    cheers: 11,
    meToo: 9,
    saved: true,
    replies: [
      {
        id: 'rep-4',
        author: 'Langit kecil',
        mascot: 'purple',
        timeAgo: '1 jam lalu',
        text: 'Beres-beres meja kadang jadi cara paling lembut buat mulai ulang.',
      },
    ],
  },
];

export const INITIAL_SESSIONS: SessionBooking[] = [
  {
    id: 'ses-upcoming-1',
    orderId: 'TC20102601',
    buddyId: 'nara',
    buddyName: 'Nara',
    buddyMascot: 'purple',
    service: 'Chat',
    durationLabel: '30 menit',
    durationMinutes: 30,
    dateLabel: '20 Okt 2026',
    timeSlot: '19.00–19.30 WIB',
    price: 15000,
    paymentMethodLabel: 'GoPay',
    status: 'upcoming',
    remainingSeconds: 30 * 60,
    messages: [
      {
        id: 'm-up-1',
        sender: 'buddy',
        text: 'Hai Alya, aku Nara. Makasih sudah datang. Mau mulai dari kabarmu hari ini?',
        time: '19.00',
      },
    ],
  },
  {
    id: 'ses-upcoming-2',
    orderId: 'TC21102604',
    buddyId: 'dimas',
    buddyName: 'Dimas',
    buddyMascot: 'mint',
    service: 'Study',
    durationLabel: '1 jam',
    durationMinutes: 60,
    dateLabel: '21 Okt 2026',
    timeSlot: '20.00–21.00 WIB',
    price: 20000,
    paymentMethodLabel: 'QRIS',
    status: 'upcoming',
    remainingSeconds: 60 * 60,
    messages: [
      {
        id: 'm-up-2',
        sender: 'buddy',
        text: 'Kita fokus 25 menit dulu, lalu istirahat 5 menit. Target kecilmu malam ini apa?',
        time: '20.00',
      },
    ],
  },
  {
    id: 'ses-active-1',
    orderId: 'TC20102600',
    buddyId: 'nara',
    buddyName: 'Nara',
    buddyMascot: 'purple',
    service: 'Chat',
    durationLabel: '30 menit',
    durationMinutes: 30,
    dateLabel: '20 Okt 2026',
    timeSlot: '19.00–19.30 WIB',
    price: 15000,
    paymentMethodLabel: 'GoPay',
    status: 'active',
    remainingSeconds: 24 * 60 + 18,
    messages: [
      {
        id: 'm-1',
        sender: 'buddy',
        text: 'Hai Alya, aku Nara. Makasih sudah datang. Mau mulai dari kabarmu hari ini?',
        time: '19.00',
      },
      {
        id: 'm-2',
        sender: 'user',
        text: 'Hari ini rasanya penuh banget. Banyak tugas, tapi bingung mau mulai dari mana.',
        time: '19.01',
        read: true,
      },
      {
        id: 'm-3',
        sender: 'buddy',
        text: 'Kedengarannya melelahkan. Aku di sini, kok. Bagian mana yang paling ingin kamu ceritakan dulu?',
        time: '19.04',
      },
    ],
  },
  {
    id: 'ses-completed-1',
    orderId: 'TC15102602',
    buddyId: 'nara',
    buddyName: 'Nara',
    buddyMascot: 'purple',
    service: 'Chat',
    durationLabel: '30 menit',
    durationMinutes: 30,
    dateLabel: '20 Okt 2026',
    timeSlot: '19.00–19.30 WIB',
    price: 15000,
    paymentMethodLabel: 'GoPay',
    status: 'completed',
    remainingSeconds: 0,
    messages: [
      {
        id: 'm-c-1',
        sender: 'buddy',
        text: 'Terima kasih sudah berbagi cerita hari ini, Alya. Pelan-pelan ya.',
        time: '19.28',
      },
    ],
    review: {
      rating: 5,
      tags: ['Pendengar baik', 'Tidak menghakimi'],
      comment:
        'Makasih sudah mendengarkan tanpa buru-buru. Aku jadi lebih lega dan tahu mau mulai dari mana.',
      anonymous: true,
    },
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote: '“Awalnya bingung mau mulai dari mana. Nara bikin aku nyaman cerita, tanpa buru-buru.”',
    name: 'Jasten Kaina',
    date: '2025-12-26',
    initials: 'JK',
    bgColor: '#E5ECF8',
  },
  {
    id: 't2',
    quote: '“Akhirnya tugas selesai. Ada teman fokus bikin belajar terasa lebih ringan.”',
    name: 'Rani Irene',
    date: '2026-01-02',
    initials: 'RI',
    bgColor: '#F3E7E4',
  },
];

export const WEEK_DAYS = [
  { day: 'Min', date: '18', label: '18 Okt 2026' },
  { day: 'Sen', date: '19', label: '19 Okt 2026' },
  { day: 'Sel', date: '20', label: '20 Okt 2026' },
  { day: 'Rab', date: '21', label: '21 Okt 2026' },
  { day: 'Kam', date: '22', label: '22 Okt 2026' },
  { day: 'Jum', date: '23', label: '23 Okt 2026' },
  { day: 'Sab', date: '24', label: '24 Okt 2026' },
];

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatIndonesianDate(isoDate: string): string {
  if (!isoDate) return '12 Mei 2005';
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (!year || monthIdx < 0 || monthIdx > 11 || !day) return isoDate;
  return `${day} ${months[monthIdx]} ${year}`;
}

export function calculateAgeFromIso(isoDate: string): number {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return 21;
  const birthYear = Number(parts[0]);
  const birthMonth = Number(parts[1]);
  const birthDay = Number(parts[2]);
  // Reference year 2026 matching the design dates (12 Mei 2005 -> 21 tahun, 12 Mei 2009 -> 17 tahun)
  const refYear = 2026;
  const refMonth = 10;
  const refDay = 20;
  let age = refYear - birthYear;
  if (refMonth < birthMonth || (refMonth === birthMonth && refDay < birthDay)) {
    age -= 1;
  }
  return Math.max(0, age);
}
