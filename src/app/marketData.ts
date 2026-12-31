// ترجمة قيم بيانات السوق المعروفة (المناطق، التعبئة، الجودة) للغات الخمس.
// أي قيمة غير معروفة تُعرض كما هي.
import type { Lang } from './translations';

export const REGIONS = [
  'القضارف', 'الجزيرة', 'الخرطوم', 'بورتسودان', 'الأبيض', 'كسلا', 'سنار',
  'النيل الأبيض', 'النيل الأزرق', 'دارفور', 'كردفان', 'الشمالية', 'نهر النيل',
];

export const QUALITIES = ['درجة أولى', 'درجة ثانية', 'درجة ثالثة'];

export const BAG_SIZES = [25, 50, 100];

const regionMap: Record<string, Record<Lang, string>> = {
  'القضارف': { ar: 'القضارف', en: 'Gedaref', tr: 'Gedaref', zh: '加达里夫', fr: 'Gedaref' },
  'الجزيرة': { ar: 'الجزيرة', en: 'Gezira', tr: 'Gezira', zh: '杰济拉', fr: 'Gezira' },
  'الخرطوم': { ar: 'الخرطوم', en: 'Khartoum', tr: 'Hartum', zh: '喀土穆', fr: 'Khartoum' },
  'بورتسودان': { ar: 'بورتسودان', en: 'Port Sudan', tr: 'Port Sudan', zh: '苏丹港', fr: 'Port-Soudan' },
  'الأبيض': { ar: 'الأبيض', en: 'El Obeid', tr: 'El Obeid', zh: '欧拜伊德', fr: 'El Obeid' },
  'كسلا': { ar: 'كسلا', en: 'Kassala', tr: 'Kassala', zh: '卡萨拉', fr: 'Kassala' },
  'سنار': { ar: 'سنار', en: 'Sennar', tr: 'Sennar', zh: '森纳尔', fr: 'Sennar' },
  'النيل الأبيض': { ar: 'النيل الأبيض', en: 'White Nile', tr: 'Beyaz Nil', zh: '白尼罗', fr: 'Nil Blanc' },
  'النيل الأزرق': { ar: 'النيل الأزرق', en: 'Blue Nile', tr: 'Mavi Nil', zh: '青尼罗', fr: 'Nil Bleu' },
  'دارفور': { ar: 'دارفور', en: 'Darfur', tr: 'Darfur', zh: '达尔富尔', fr: 'Darfour' },
  'كردفان': { ar: 'كردفان', en: 'Kordofan', tr: 'Kordofan', zh: '科尔多凡', fr: 'Kordofan' },
  'الشمالية': { ar: 'الشمالية', en: 'Northern', tr: 'Kuzey', zh: '北部', fr: 'Nord' },
  'نهر النيل': { ar: 'نهر النيل', en: 'River Nile', tr: 'Nil Nehri', zh: '尼罗河', fr: 'Nil' },
};

const qualityMap: Record<string, Record<Lang, string>> = {
  'درجة أولى': { ar: 'درجة أولى', en: 'Grade A', tr: '1. Sınıf', zh: '一级', fr: 'Grade A' },
  'درجة ثانية': { ar: 'درجة ثانية', en: 'Grade B', tr: '2. Sınıf', zh: '二级', fr: 'Grade B' },
  'درجة ثالثة': { ar: 'درجة ثالثة', en: 'Grade C', tr: '3. Sınıf', zh: '三级', fr: 'Grade C' },
};

export function translateRegion(v: string, lang: Lang): string {
  return regionMap[v]?.[lang] ?? v;
}

export function translateQuality(v: string, lang: Lang): string {
  return qualityMap[v]?.[lang] ?? v;
}

// التعبئة: "أكياس NN كلجم" / "أكياس NN كجم"
export function translatePackaging(v: string, lang: Lang): string {
  const m = v.match(/أكياس\s*(\d+)\s*(كلجم|كجم)/);
  if (!m) return v;
  const n = m[1];
  switch (lang) {
    case 'ar': return `أكياس ${n} كجم`;
    case 'en': return `${n} kg bags`;
    case 'tr': return `${n} kg torba`;
    case 'zh': return `${n} 公斤袋`;
    case 'fr': return `sacs de ${n} kg`;
    default: return v;
  }
}

export function translateMarketValue(kind: 'region' | 'quality' | 'packaging', v: string, lang: Lang): string {
  if (kind === 'region') return translateRegion(v, lang);
  if (kind === 'quality') return translateQuality(v, lang);
  return translatePackaging(v, lang);
}

export function packagingForSize(n: number): string {
  return `أكياس ${n} كجم`;
}