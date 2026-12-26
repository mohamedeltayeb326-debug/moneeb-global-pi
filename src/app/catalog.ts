import type { Lang } from './translations';

type Item = { name: string; desc: string };
type Section = { title: string; subtitle: string; items: Record<string, Item> };
type Catalog = {
  orderNow: string;
  backHome: string;
  priceOnRequest: string;
  byAgreement: string;
  imageSoon: string;
  equipment: Section;
  fertilizers: Section;
  lands: Section;
};

export const catalog: Record<Lang, Catalog> = {
  ar: {
    orderNow: 'اطلب الآن', backHome: 'العودة للمحاصيل الرئيسية',
    priceOnRequest: 'السعر عند الطلب', byAgreement: 'حسب الاتفاق', imageSoon: 'صورة قريباً',
    equipment: {
      title: 'المعدات الزراعية',
      subtitle: 'معدات أصلية مع ضمان، توصيل من بورتسودان إلى كل ولايات السودان',
      items: {
        tractor: { name: 'تراكتور زراعي', desc: 'تراكتور قوي للحرث في أراضي القضارف والجزيرة، مع ضمان وصيانة في السودان' },
        harvester: { name: 'حصادة سمسم', desc: 'حصادة حديثة للسمسم والذرة، توفر الوقت والعمالة في موسم الحصاد' },
        pump: { name: 'مضخة مياه', desc: 'مضخة مياه بالطاقة الشمسية، لري الأراضي في الشمالية ونهر النيل' },
      },
    },
    fertilizers: {
      title: 'الأسمدة',
      subtitle: 'أسمدة أصلية معتمدة، توصيل من بورتسودان إلى كل ولايات السودان',
      items: {
        urea: { name: 'يوريا 46%', desc: 'سماد نيتروجيني عالي الجودة، يزيد إنتاج السمسم والذرة في القضارف والجزيرة' },
        npk: { name: 'NPK 15-15-15', desc: 'سماد مركب متوازن، مناسب للكركديه والفول السوداني والخضروات' },
        dap: { name: 'داب DAP', desc: 'سماد فوسفاتي للجذور، يقوي النبات في بداية الموسم في أراضي السودان' },
      },
    },
    lands: {
      title: 'الأراضي الزراعية',
      subtitle: 'أراضي موثقة بأوراق رسمية، معاينة قبل الشراء، من بورتسودان إلى كل ولايات السودان',
      items: {
        'buy-land': { name: 'شراء أرض زراعية', desc: "عقارات زراعية معروضة للبيع. أخبرنا بالمحصول والمساحة والمنطقة التي تبحث عنها." },
        'rent-land': { name: 'إيجار أرض زراعية', desc: "أراضٍ زراعية للإيجار لموسم أو لمدة أطول، بحسب محصولك ومنطقتك." },
        'sell-land': { name: 'بيع أرض زراعية', desc: "اعرض أرضك الزراعية للبيع أمام مشترين جادين." },
        'agri-investment': { name: 'استثمار زراعي', desc: "فرص شراكة واستثمار في الزراعة السودانية." },
      },
    },
  },
  en: {
    orderNow: 'Order Now', backHome: 'Back to main crops',
    priceOnRequest: 'Price on request', byAgreement: 'By agreement', imageSoon: 'Photo coming soon',
    equipment: {
      title: 'Agricultural Equipment',
      subtitle: 'Genuine equipment with warranty, delivered from Port Sudan to every state in Sudan',
      items: {
        tractor: { name: 'Agricultural Tractor', desc: 'Powerful tractor for ploughing in Gedaref and Gezira, with warranty and maintenance in Sudan' },
        harvester: { name: 'Sesame Harvester', desc: 'Modern harvester for sesame and sorghum, saving time and labour during the harvest season' },
        pump: { name: 'Water Pump', desc: 'Solar-powered water pump for irrigating land in Northern State and River Nile State' },
      },
    },
    fertilizers: {
      title: 'Fertilizers',
      subtitle: 'Certified genuine fertilizers, delivered from Port Sudan to every state in Sudan',
      items: {
        urea: { name: 'Urea 46%', desc: 'High-quality nitrogen fertilizer that boosts sesame and sorghum yields in Gedaref and Gezira' },
        npk: { name: 'NPK 15-15-15', desc: 'Balanced compound fertilizer, suitable for hibiscus, peanuts and vegetables' },
        dap: { name: 'DAP', desc: "Phosphate fertilizer for roots, strengthens plants at the start of the season in Sudan's soils" },
      },
    },
    lands: {
      title: 'Agricultural Lands',
      subtitle: 'Land with official documentation, inspection before purchase, from Port Sudan to every state in Sudan',
      items: {
        'buy-land': { name: 'Buy Agricultural Land', desc: "Agricultural land available for purchase. Tell us the crop, size and region you are looking for." },
        'rent-land': { name: 'Rent Agricultural Land', desc: "Agricultural land for lease for a season or longer, matched to your crop and region." },
        'sell-land': { name: 'Sell Agricultural Land', desc: "List your agricultural land for sale to serious buyers." },
        'agri-investment': { name: 'Agricultural Investment', desc: "Partnership and investment opportunities in Sudanese agriculture." },
      },
    },
  },
  tr: {
    orderNow: 'Şimdi Sipariş Ver', backHome: 'Ana ürünlere dön',
    priceOnRequest: 'Fiyat talep üzerine', byAgreement: 'Anlaşmaya göre', imageSoon: 'Fotoğraf yakında',
    equipment: {
      title: 'Tarım Ekipmanları',
      subtitle: "Garantili orijinal ekipman, Port Sudan'dan Sudan'ın tüm eyaletlerine teslimat",
      items: {
        tractor: { name: 'Tarım Traktörü', desc: "Gedaref ve Cezire arazilerinde sürüm için güçlü traktör; Sudan'da garanti ve bakım hizmetiyle" },
        harvester: { name: 'Susam Hasat Makinesi', desc: 'Susam ve sorgum için modern hasat makinesi; hasat mevsiminde zaman ve işgücünden tasarruf sağlar' },
        pump: { name: 'Su Pompası', desc: 'Kuzey ve Nil Nehri eyaletlerinde arazi sulaması için güneş enerjili su pompası' },
      },
    },
    fertilizers: {
      title: 'Gübreler',
      subtitle: "Sertifikalı orijinal gübreler, Port Sudan'dan Sudan'ın tüm eyaletlerine teslimat",
      items: {
        urea: { name: 'Üre %46', desc: "Gedaref ve Cezire'de susam ve sorgum verimini artıran yüksek kaliteli azotlu gübre" },
        npk: { name: 'NPK 15-15-15', desc: 'Dengeli kompoze gübre; hibiskus, yer fıstığı ve sebzeler için uygundur' },
        dap: { name: 'DAP', desc: 'Kökler için fosfatlı gübre; Sudan topraklarında sezon başında bitkiyi güçlendirir' },
      },
    },
    lands: {
      title: 'Tarım Arazileri',
      subtitle: "Resmi belgelerle tescilli araziler, satın almadan önce inceleme; Port Sudan'dan Sudan'ın tüm eyaletlerine",
      items: {
        'buy-land': { name: 'Tarım Arazisi Satın Al', desc: "Satılık tarım arazileri. Aradığınız ürünü, büyüklüğü ve bölgeyi bize bildirin." },
        'rent-land': { name: 'Tarım Arazisi Kirala', desc: "Bir sezon veya daha uzun süre için kiralık tarım arazileri; ürününüze ve bölgenize göre." },
        'sell-land': { name: 'Tarım Arazisi Sat', desc: "Tarım arazinizi ciddi alıcılara satışa çıkarın." },
        'agri-investment': { name: 'Tarımsal Yatırım', desc: "Sudan tarımında ortaklık ve yatırım fırsatları." },
      },
    },
  },
  zh: {
    orderNow: '立即订购', backHome: '返回主要农产品',
    priceOnRequest: '价格面议', byAgreement: '双方协商', imageSoon: '图片即将上线',
    equipment: {
      title: '农业设备',
      subtitle: '正品设备,提供质保,从苏丹港配送至苏丹各州',
      items: {
        tractor: { name: '农用拖拉机', desc: '适用于加达里夫和杰济拉农田耕作的大马力拖拉机,在苏丹提供质保和维修服务' },
        harvester: { name: '芝麻收割机', desc: '适用于芝麻和高粱的新型收割机,在收获季节节省时间和人力' },
        pump: { name: '水泵', desc: '太阳能水泵,用于北方州和尼罗河州的农田灌溉' },
      },
    },
    fertilizers: {
      title: '化肥',
      subtitle: '正品认证化肥,从苏丹港配送至苏丹各州',
      items: {
        urea: { name: '尿素 46%', desc: '优质氮肥,可提高加达里夫和杰济拉的芝麻和高粱产量' },
        npk: { name: 'NPK 15-15-15', desc: '均衡复合肥,适用于玫瑰茄、花生和蔬菜' },
        dap: { name: 'DAP(磷酸二铵)', desc: '根部磷肥,在苏丹农田的生长季初期增强植株' },
      },
    },
    lands: {
      title: '农业用地',
      subtitle: '持有正式文件的土地,购买前可实地查看,覆盖从苏丹港到苏丹各州',
      items: {
        'buy-land': { name: '购买农业用地', desc: "出售中的农业用地。请告诉我们您需要的作物、面积和地区。" },
        'rent-land': { name: '租赁农业用地', desc: "可租赁一季或更长时间的农业用地,按您的作物和地区匹配。" },
        'sell-land': { name: '出售农业用地', desc: "向有意向的买家出售您的农业用地。" },
        'agri-investment': { name: '农业投资', desc: "苏丹农业领域的合作与投资机会。" },
      },
    },
  },
  fr: {
    orderNow: 'Commander', backHome: 'Retour aux produits principaux',
    priceOnRequest: 'Prix sur demande', byAgreement: 'Selon accord', imageSoon: 'Photo bientôt disponible',
    equipment: {
      title: 'Équipements agricoles',
      subtitle: "Équipements d'origine garantis, livrés depuis Port-Soudan dans tous les États du Soudan",
      items: {
        tractor: { name: 'Tracteur agricole', desc: "Tracteur puissant pour le labour à Gedaref et Al-Jazira, avec garantie et entretien au Soudan" },
        harvester: { name: 'Moissonneuse de sésame', desc: "Moissonneuse moderne pour le sésame et le sorgho, qui fait gagner du temps et de la main-d'œuvre pendant la récolte" },
        pump: { name: 'Pompe à eau', desc: "Pompe à eau solaire pour l'irrigation des terres de l'État du Nord et de l'État du Nil" },
      },
    },
    fertilizers: {
      title: 'Engrais',
      subtitle: 'Engrais authentiques certifiés, livrés depuis Port-Soudan dans tous les États du Soudan',
      items: {
        urea: { name: 'Urée 46 %', desc: 'Engrais azoté de haute qualité qui augmente le rendement du sésame et du sorgho à Gedaref et Al-Jazira' },
        npk: { name: 'NPK 15-15-15', desc: "Engrais composé équilibré, adapté à l'hibiscus, à l'arachide et aux légumes" },
        dap: { name: 'DAP', desc: 'Engrais phosphaté pour les racines, il fortifie les plantes en début de saison dans les terres du Soudan' },
      },
    },
    lands: {
      title: 'Terres agricoles',
      subtitle: "Terres avec titres officiels, visite avant l'achat, de Port-Soudan à tous les États du Soudan",
      items: {
        'buy-land': { name: 'Acheter une terre agricole', desc: "Terres agricoles disponibles à l'achat. Indiquez-nous la culture, la superficie et la région recherchées." },
        'rent-land': { name: 'Louer une terre agricole', desc: "Terres agricoles à louer pour une saison ou plus, selon votre culture et votre région." },
        'sell-land': { name: 'Vendre une terre agricole', desc: "Proposez votre terre agricole à la vente auprès d'acheteurs sérieux." },
        'agri-investment': { name: 'Investissement agricole', desc: "Opportunités de partenariat et d'investissement dans l'agriculture soudanaise." },
      },
    },
  },
};
