export type Lang = 'ar' | 'en' | 'tr' | 'zh' | 'fr';

export const langs: { id: Lang; label: string }[] = [
  { id: 'ar', label: 'العربية' },
  { id: 'en', label: 'English' },
  { id: 'tr', label: 'Türkçe' },
  { id: 'zh', label: '中文' },
  { id: 'fr', label: 'Français' },
];

export const t = {
  ar: {
    home: 'الرئيسية', equipment: 'المعدات', lands: 'أراضي زراعية', order: 'اطلب الآن',
    prices: 'الأسعار اليوم', click: 'اضغط على أي محصول للطلب', ton: 'طن',
    heroTitle: 'محاصيل سودانية أصلية', heroSub: 'جودة تصدير عالمية - من المزرعة إلى بورسودان للعالم',
    track: 'واتساب مباشر', orderNowBtn: 'اطلب محصولك الآن',
    mainCrops: 'محاصيلنا الرئيسية',
    white: 'سمسم أبيض', red: 'سمسم أحمر', gum: 'صمغ عربي', peanuts: 'فول سوداني', hibiscus: 'كركديه', baobab: 'باوباب',
  },
  en: {
    home: 'Home', equipment: 'Equipment', lands: 'Agricultural Lands', order: 'Order Now',
    prices: "Today's Prices", click: 'Click any product to order', ton: 'Ton',
    heroTitle: 'Original Sudanese Crops', heroSub: 'Global export quality - from the farm to Port Sudan to the world',
    track: '【entity-WhatsApp¦canonical_name=WhatsApp】 Direct', orderNowBtn: 'Order Your Crop Now',
    mainCrops: 'Our Main Crops',
    white: 'White Sesame', red: 'Red Sesame', gum: 'Gum Arabic', peanuts: 'Peanuts', hibiscus: 'Hibiscus', baobab: 'Baobab',
  },
  tr: {
    home: 'Anasayfa', equipment: 'Ekipman', lands: 'Tarım Arazileri', order: 'Şimdi Sipariş Ver',
    prices: 'Bugünün Fiyatları', click: 'Sipariş için herhangi bir ürüne tıklayın', ton: 'Ton',
    heroTitle: 'Orijinal Sudan Ürünleri', heroSub: 'Küresel ihracat kalitesi - Çiftlikten Port Sudan üzerinden dünyaya',
    track: '【entity-WhatsApp¦canonical_name=WhatsApp】 Direkt', orderNowBtn: 'Ürününü Şimdi Sipariş Ver',
    mainCrops: 'Ana Ürünlerimiz',
    white: 'Beyaz Susam', red: 'Kırmızı Susam', gum: 'Arap Zamkı', peanuts: 'Yer Fıstığı', hibiscus: 'Hibiskus', baobab: 'Baobab',
  },
  zh: {
    home: '首页', equipment: '设备', lands: '农业用地', order: '立即订购',
    prices: '今日价格', click: '点击任意产品订购', ton: '吨',
    heroTitle: '正宗苏丹农产品', heroSub: '全球出口品质 - 从农场经苏丹港走向世界',
    track: '【entity-WhatsApp¦canonical_name=WhatsApp】 直达', orderNowBtn: '立即订购您的产品',
    mainCrops: '我们的主要产品',
    white: '白芝麻', red: '红芝麻', gum: '阿拉伯胶', peanuts: '花生', hibiscus: '芙蓉', baobab: '猴面包',
  },
  fr: {
    home: 'Accueil', equipment: 'Équipement', lands: 'Terres Agricoles', order: 'Commander',
    prices: "Prix d'aujourd'hui", click: 'Cliquez sur un produit pour commander', ton: 'Tonne',
    heroTitle: 'Produits Soudanais Authentiques', heroSub: 'Qualité export mondiale - de la ferme à Port Soudan vers le monde',
    track: 'WhatsApp Direct', orderNowBtn: 'Commandez Votre Produit',
    mainCrops: 'Nos Principaux Produits',
    white: 'Sésame blanc', red: 'Sésame rouge', gum: 'Gomme arabique', peanuts: 'Arachide', hibiscus: 'Hibiscus', baobab: 'Baobab',
  },
} as const;