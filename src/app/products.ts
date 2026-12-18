export type CropKey = 'white' | 'red' | 'gum' | 'peanuts' | 'hibiscus' | 'baobab';

export const WHATSAPP_NUMBER = '905550654473';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://moneeb-global-pi.vercel.app').replace(/\/$/, '');
export const SANDBOX = process.env.NEXT_PUBLIC_PI_SANDBOX !== 'false';
export const MAX_TONS = 5000;

// ⚠️ أسعار تجريبية بعملة Pi لكل طن (placeholder للهاكاثون والاختبار).
// غيّرها هنا إلى أسعارك الحقيقية قبل الإطلاق على Mainnet.
// الخادم يحسب إجمالي الطلب من هذا الجدول فقط، ولا يثق بأي مبلغ يأتي من المتصفح.
export const PRICE_PI: Record<string, number> = {
  'white-sesame': 3.25,
  'red-sesame': 3,
  'gum-arabic': 1.8,
  peanuts: 1.55,
  hibiscus: 1.2,
  baobab: 1.2,
  adasia: 1,
  senna: 1,
  'dried-lemon': 1,
};

export const isPriced = (id: string) => Object.prototype.hasOwnProperty.call(PRICE_PI, id);
export const orderTotalPi = (id: string, tons: number) => Math.round(PRICE_PI[id] * tons * 1e7) / 1e7;
export const formatPi = (n: number) => `${n.toLocaleString('en-US', { maximumFractionDigits: 7 })} Pi`;

// المحاصيل المعروضة في الصفحة الرئيسية (السعر من PRICE_PI)
export const crops: { id: string; nameKey: CropKey; img: string }[] = [
  { id: 'white-sesame', nameKey: 'white', img: '/images/white-sesame.jpg' },
  { id: 'red-sesame', nameKey: 'red', img: '/images/red-sesame.jpeg' },
  { id: 'gum-arabic', nameKey: 'gum', img: '/images/gum-arabic.jpeg' },
  { id: 'peanuts', nameKey: 'peanuts', img: '/images/peanuts.jpeg' },
  { id: 'hibiscus', nameKey: 'hibiscus', img: '/images/hibiscus.jpeg' },
  { id: 'baobab', nameKey: 'baobab', img: '/images/baobab.jpg' },
];
