export type CropKey = 'white' | 'red' | 'gum' | 'peanuts' | 'hibiscus' | 'baobab';

export const WHATSAPP_NUMBER = '905550654473';

// مبلغ عربون الحجز بعملة Pi — يُقرأ من متغير بيئة واحد في المتصفح وفي الخادم
export const PI_DEPOSIT = Number(process.env.NEXT_PUBLIC_PI_DEPOSIT) || 1;

// مصدر واحد للأسعار الاسترشادية
export const crops: { id: string; nameKey: CropKey; img: string; price: number }[] = [
  { id: 'white-sesame', nameKey: 'white', img: '/images/white-sesame.jpg', price: 32500 },
  { id: 'red-sesame', nameKey: 'red', img: '/images/red-sesame.jpg', price: 30000 },
  { id: 'gum-arabic', nameKey: 'gum', img: '/images/gum-arabic.jpeg', price: 18000 },
  { id: 'peanuts', nameKey: 'peanuts', img: '/images/peanuts.jpeg', price: 15500 },
  { id: 'hibiscus', nameKey: 'hibiscus', img: '/images/hibiscus.jpeg', price: 12000 },
  { id: 'baobab', nameKey: 'baobab', img: '/images/baobab.jpg', price: 12000 },
];

export const formatPrice = (n: number) => `${n.toLocaleString('en-US')} SDG`;
