import { catalog } from './catalog';
import { t, type Dict, type Lang } from './translations';

const cropKeys: Record<string, keyof Dict> = {
  'white-sesame': 'white', 'red-sesame': 'red', 'gum-arabic': 'gum', peanuts: 'peanuts',
  hibiscus: 'hibiscus', baobab: 'baobab', adasia: 'adasia', senna: 'senna', 'dried-lemon': 'driedLemon',
};

export const cropIds = Object.keys(cropKeys);
export const equipmentIds = ['tractor', 'harvester', 'pump'];
export const fertilizerIds = ['urea', 'npk', 'dap'];
export const landIds = ['buy-land', 'rent-land', 'sell-land', 'agri-investment'];
export const allProductIds = [...cropIds, ...equipmentIds, ...fertilizerIds, ...landIds];

export function nameOf(id: string, lang: Lang): string {
  if (cropKeys[id]) return t[lang][cropKeys[id]];
  for (const s of ['equipment', 'fertilizers', 'lands'] as const) {
    const item = catalog[lang][s].items[id];
    if (item) return item.name;
  }
  return id;
}
