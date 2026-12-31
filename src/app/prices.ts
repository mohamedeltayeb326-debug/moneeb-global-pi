export type PriceItem = {
  name: { ar: string; en: string };
  price: number;
  currency: string; // e.g. 'SDG', 'USD'
  unit: { ar: string; en: string };
  market: string;
  prevPrice: number;
  updatedAt: string; // YYYY-MM-DD
};

export const prices: PriceItem[] = [
  // {
  //   name: { ar: 'سمسم أبيض', en: 'White Sesame' },
  //   price: 765000,
  //   currency: 'SDG',
  //   unit: { ar: 'جوال 45 كجم', en: '45 kg sack' },
  //   market: 'القضارف',
  //   prevPrice: 630000,
  //   updatedAt: '2026-12-27',
  // },
  {
    name: { ar: 'سمسم أبيض درجة أولى', en: 'White Sesame Grade A' },
    price: 1770,
    currency: 'USD',
    unit: { ar: 'طن', en: 'ton' },
    market: 'FOB بورتسودان',
    prevPrice: 1770,
    updatedAt: '2026-12-29',
  },
];

export function changePercent(price: number, prev: number): number | null {
  if (prev === 0) return null;
  if (price === prev) return 0;
  return ((price - prev) / prev) * 100;
}
