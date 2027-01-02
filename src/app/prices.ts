export type PriceItem = {
  name: Record<'ar' | 'en' | 'tr' | 'zh' | 'fr', string>;
  price: number;
  currency: string; // e.g. 'SDG', 'USD'
  unit: Record<'ar' | 'en' | 'tr' | 'zh' | 'fr', string>;
  market: Record<'ar' | 'en' | 'tr' | 'zh' | 'fr', string>;
  prevPrice: number;
  updatedAt: string; // YYYY-MM-DD
};

export const prices: PriceItem[] = [
  {
    name: { ar: 'سمسم أبيض درجة أولى', en: 'White Sesame Grade A', tr: 'Beyaz Susam 1. Sınıf', zh: '白芝麻 一级', fr: 'Sésame blanc Grade A' },
    price: 1770,
    currency: 'USD',
    unit: { ar: 'طن', en: 'ton', tr: 'ton', zh: '吨', fr: 'tonne' },
    market: { ar: 'FOB بورتسودان', en: 'FOB Port Sudan', tr: 'FOB Port Sudan', zh: 'FOB 苏丹港', fr: 'FOB Port-Soudan' },
    prevPrice: 1770,
    updatedAt: '2026-12-29',
  },
];

export function changePercent(price: number, prev: number): number | null {
  if (prev === 0) return null;
  if (price === prev) return 0;
  return ((price - prev) / prev) * 100;
}
