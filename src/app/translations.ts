export type Lang = 'ar' | 'en' | 'tr' | 'zh' | 'fr';

export const langs: { id: Lang; label: string }[] = [
  { id: 'ar', label: 'العربية' },
  { id: 'en', label: 'English' },
  { id: 'tr', label: 'Türkçe' },
  { id: 'zh', label: '中文' },
  { id: 'fr', label: 'Français' },
];

export const t = {
  ar: { home: 'الرئيسية', equipment: 'المعدات', lands: 'أراضي زراعية', order: 'اطلب الآن', prices: 'الأسعار اليوم', click: 'اضغط على أي محصول للطلب', ton: 'طن', white: 'سمسم أبيض', red: 'سمسم أحمر', gum: 'صمغ عربي', peanuts: 'فول سوداني', hibiscus: 'كركديه', baobab: 'باوباب' },
  en: { home: 'Home', equipment: 'Equipment', lands: 'Agricultural Lands', order: 'Order Now', prices: "Today's Prices", click: 'Click any product to order', ton: 'Ton', white: 'White Sesame', red: 'Red Sesame', gum: 'Gum Arabic', peanuts: 'Peanuts', hibiscus: 'Hibiscus', baobab: 'Baobab' },
  tr: { home: 'Anasayfa', equipment: 'Ekipman', lands: 'Tarım Arazileri', order: 'Şimdi Sipariş Ver', prices: 'Bugünün Fiyatları', click: 'Sipariş için herhangi bir ürüne tıklayın', ton: 'Ton', white: 'Beyaz Susam', red: 'Kırmızı Susam', gum: 'Arap Zamkı', peanuts: 'Yer Fıstığı', hibiscus: 'Hibiskus', baobab: 'Baobab' },
  zh: { home: '首页', equipment: '设备', lands: '农业用地', order: '立即订购', prices: '今日价格', click: '点击任意产品订购', ton: '吨', white: '白芝麻', red: '红芝麻', gum: '阿拉伯胶', peanuts: '花生', hibiscus: '芙蓉', baobab: '猴面包' },
  fr: { home: 'Accueil', equipment: 'Équipement', lands: 'Terres Agricoles', order: 'Commander', prices: "Prix d'aujourd'hui", click: 'Cliquez sur un produit pour commander', ton: 'Tonne', white: 'Sésame blanc', red: 'Sésame rouge', gum: 'Gomme arabique', peanuts: 'Arachide', hibiscus: 'Hibiscus', baobab: 'Baobab' },
} as const;