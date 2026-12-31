export type CropKey = 'white' | 'red' | 'gum' | 'peanuts' | 'hibiscus' | 'baobab';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://moneeb-global-pi-cd76.vercel.app').replace(/\/$/, '');
export const SANDBOX = process.env.NEXT_PUBLIC_PI_SANDBOX !== 'false';
export const MAX_TONS = 5000;

// مرجع التسعير (مكان واحد للتحديث):
// سعر 1 Pi بالدولار (يُحدّث يدوياً من هنا).
export const PI_USD_REFERENCE = 0.055;

// أسعار FOB بورتسودان بالدولار للطن (المرجع).
export const FOB_USD_PER_TON: Record<string, number> = {
  'white-sesame': 1770,
  'red-sesame': 1700,
  'gum-arabic': 3200,
  hibiscus: 3600,
  peanuts: 1600,
};

// سعر Pi للطن = الدولار ÷ PI_USD_REFERENCE، مقرباً لأقرب عدد صحيح.
export const PRICE_PI: Record<string, number> = Object.fromEntries(
  Object.entries(FOB_USD_PER_TON).map(([id, usd]) => [id, Math.round(usd / PI_USD_REFERENCE)])
);

// التبلدي (baobab) بدون سعر ثابت → طلب عرض سعر فقط.
export const isPriced = (id: string) => Object.prototype.hasOwnProperty.call(PRICE_PI, id);
export const orderTotalPi = (id: string, tons: number) => Math.round(PRICE_PI[id] * tons * 1e7) / 1e7;
export const formatPi = (n: number) => `${n.toLocaleString('en-US', { maximumFractionDigits: 7 })} Pi`;

// helper: دولار استرشادي للطن (من FOB)
export const usdPerTon = (id: string): number | null =>
  Object.prototype.hasOwnProperty.call(FOB_USD_PER_TON, id) ? FOB_USD_PER_TON[id] : null;

// المحاصيل المعروضة في الصفحة الرئيسية (السعر من PRICE_PI)
export const crops: { id: string; nameKey: CropKey; img: string }[] = [
  { id: 'white-sesame', nameKey: 'white', img: '/images/white-sesame.jpg' },
  { id: 'red-sesame', nameKey: 'red', img: '/images/red-sesame.jpeg' },
  { id: 'gum-arabic', nameKey: 'gum', img: '/images/gum-arabic.jpeg' },
  { id: 'peanuts', nameKey: 'peanuts', img: '/images/peanuts.jpeg' },
  { id: 'hibiscus', nameKey: 'hibiscus', img: '/images/hibiscus.jpeg' },
  { id: 'baobab', nameKey: 'baobab', img: '/images/baobab.jpg' },
];
