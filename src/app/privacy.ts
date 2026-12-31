type Section = { h: string; p: string };
export const privacy: Record<'en' | 'ar' | 'tr' | 'zh' | 'fr', { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'Who we are', p: 'MONEEB GLOBAL – Sudan Agro is an independent web app for ordering Sudanese agricultural products, equipment, fertilizers and land services. It is built for the Pi Network ecosystem and is not an official Pi Core Team product.' },
      { h: 'Information we collect', p: 'Pi sign-in: the Pi SDK gives us your Pi username and a user ID, used to authenticate you, verify payments and link them to your orders. Orders: when you place a paid order we store the details you type in the order form (name, phone, country, city, product, quantity, notes) together with the order total, the Pi payment ID and transaction ID, and the shipment stage, so that we can fulfil and track your order. Tracking: anyone who has a tracking code can see the product, quantity and shipment stage of that order, but not your personal details. Quotes: if you request a quote, we store your request details. Accounts: if you register as a buyer or supplier we store your profile (name, company, country, city, phone, email, business type, crops and regions) together with the verification decisions our team makes about your account, so that we can run the marketplace. Preferences: your chosen language is saved in your browser. Our hosting provider may keep standard technical logs.' },
      { h: 'Pi payments', p: 'Payments are made in Pi inside Pi Browser and processed by the Pi Network. We never ask for or see your passphrase or private keys. Our server verifies each payment with the Pi Platform API (user, amount and order) before approving and completing it.' },
      { h: 'Retention', p: 'We keep order records for as long as needed to deliver your order and for accounting. After delivery you can ask us to delete your personal details (name, phone and address data).' },
      { h: 'Sharing', p: 'We do not sell your data. Information is shared only with the services needed to run the app: Pi Network (sign-in and payments), Supabase (our database), a messaging service used to notify our team of new paid orders (Telegram), and our hosting provider.' },
      { h: 'Your choices', p: 'You can browse the whole site without signing in. To place a paid order you must sign in with Pi. To ask about, correct or delete your data, use the quote request form within the app.' },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: ديسمبر 2026',
    sections: [
      { h: 'من نحن', p: 'MONEEB GLOBAL – Sudan Agro تطبيق ويب مستقل لطلب المنتجات الزراعية السودانية والمعدات والأسمدة وخدمات الأراضي. صُمم لمنظومة شبكة Pi وليس منتجاً رسمياً من فريق Pi الأساسي.' },
      { h: 'المعلومات التي نجمعها', p: 'تسجيل الدخول عبر Pi: يزوّدنا Pi SDK باسم المستخدم ومعرّفه، ونستخدمهما للتحقق منك وتأكيد المدفوعات وربطها بطلباتك. الطلبات: عند إتمام طلب مدفوع نخزّن البيانات التي تكتبها في نموذج الطلب (الاسم والهاتف والدولة والمدينة والمنتج والكمية والملاحظات) مع إجمالي الطلب ومعرّف دفعة Pi ومعرّف المعاملة ومرحلة الشحن، لنتمكن من تنفيذ طلبك وتتبعه. التتبع: كل من يملك رمز التتبع يرى المنتج والكمية ومرحلة الشحن لذلك الطلب فقط، ولا يرى بياناتك الشخصية. عرض الأسعار: إن أرسلت طلب عرض سعر فنحن نخزّن تفاصيل طلبك. الحسابات: إن سجّلتَ كمشترٍ أو مورّد نخزّن ملفك الشخصي (الاسم والشركة والدولة والمدينة والهاتف البريد ونوع النشاط والمحاصيل والمناطق) مع قرارات التوثيق التي يتخذها فريقنا بشأن حسابك، لنتمكن من تشغيل السوق. التفضيلات: تُحفظ لغتك المختارة في متصفحك. وقد يحتفظ مزوّد الاستضافة بسجلات تقنية اعتيادية.' },
      { h: 'مدفوعات Pi', p: 'تتم المدفوعات بعملة Pi داخل متصفح Pi وتعالجها شبكة Pi. لا نطلب عبارة الاسترداد (passphrase) أو المفاتيح الخاصة ولا نراها أبداً. يتحقق خادمنا من كل دفعة عبر Pi Platform API (المستخدم والمبلغ والطلب) قبل الموافقة عليها وإتمامها.' },
      { h: 'مدة الاحتفاظ', p: 'نحتفظ بسجلات الطلبات للمدة اللازمة لتسليم طلبك وللمحاسبة. وبعد التسليم يمكنك أن تطلب حذف بياناتك الشخصية (الاسم والهاتف والعنوان).' },
      { h: 'المشاركة', p: 'لا نبيع بياناتك. تُشارك المعلومات فقط مع الخدمات اللازمة لتشغيل التطبيق: شبكة Pi (الدخول والمدفوعات) وSupabase (قاعدة بياناتنا) وخدمة مراسلة لإبلاغ فريقنا بالطلبات المدفوعة الجديدة (Telegram) ومزوّد الاستضافة.' },
      { h: 'خياراتك', p: 'يمكنك تصفح الموقع كاملاً دون تسجيل الدخول. ولإتمام طلب مدفوع يجب تسجيل الدخول عبر Pi. وللاستفسار عن بياناتك أو تصحيحها أو حذفها، استخدم نموذج طلب عرض السعر داخل التطبيق.' },
    ],
  },
  tr: {
    title: 'Gizlilik Politikası',
    updated: 'Son güncelleme: Aralık 2026',
    sections: [
      { h: 'Kim olduğumuz', p: 'MONEEB GLOBAL – Sudan Agro, Sudan ürünleri, ekipman, gübre ve arazi hizmetleri sipariş vermek için geliştirilmiş bağımsız bir web uygulamasıdır. Pi Network ekosistemi için yapılmıştır ve Pi Core Team\'in resmi bir ürünü değildir.' },
      { h: 'Topladığımız bilgiler', p: 'Pi girişi: Pi SDK, size bağlı olarak Pi kullanıcı adınızı ve bir kullanıcı kimliğini verir; bu bilgiler kimliğinizi doğrulamak, ödemeleri doğrulamak ve bunları siparişlerinize bağlamak için kullanılır. Siparişler: ödeme yapılmış bir sipariş verdiğinizde, sipariş formunda girdiğiniz detayları (ad, telefon, ülke, şehir, ürün, miktar, notlar), sipariş toplamı, Pi ödeme kimliği ve işlem kimliğiyle birlikte gönderim aşamasıyla beraber saklarız, böylece siparişinizi yerine getirip takip edebiliriz. Takip: bir takip koduna sahip olan herkes o siparişin ürününü, miktarını ve gönderim aşamasını görebilir, ancak kişisel detaylarınızı göremez. Teklifler: bir teklif talebinde bulunursanız, talebinizin detaylarını saklarız. Hesaplar: alıcı veya tedarikçi olarak kayıt olursanız, profilinizi (ad, şirket, ülke, şehir, telefon, e-posta, iş türü, ürünler ve bölgeler) ve hesabınız hakkında ekibimizin verdiği onaylama kararlarını beraberle saklarız, böylece pazar yeri işletilebilir. Tercihler: seçtiğiniz dil tarayıcınızda kaydedilir. Barındırma sağlayıcımız standart teknik günlükleri tutabilir.' },
      { h: 'Pi ödemeleri', p: 'Ödemeler Pi Browser içinde Pi ile yapılır ve Pi Network tarafından işlenir. Hiçbir zaman şifrenizi (passphrase) veya özel anahtarlarınızı istemeyiz veya görmüyoruz. Sunucumuz, her ödemeyi onaylamadan ve tamamlamadan önce Pi Platform API (kullanıcı, tutar ve sipariş) üzerinden doğrular.' },
      { h: 'Bekleme süresi', p: 'Siparişinizi teslim etmek ve muhasebe için gerekli olduğu sürece sipariş kayıtlarını tutarız. Teslimattan sonra kişisel detaylarınız (ad, telefon ve adres verilerini) silmenizi talep edebilirsiniz.' },
      { h: 'Paylaşım', p: 'Verilerinizi satmıyoruz. Uygulamayı çalıştırmak için gereken hizmetlerle yalnızca bilgi paylaşılır: Pi Network (giriş ve ödemeler), Supabase (veritabanımız), ekibimize yeni ödeme yapılmış siparişleri bildirmek için kullanılan bir mesajlaşma hizmeti (Telegram) ve barındırma sağlayıcımız.' },
      { h: 'Seçiminiz', p: 'Giriş yapmadan sitesi tamamen gezinebilirsiniz. Ödeme yapılmış bir sipariş vermek için Pi ile giriş yapmalısınız. Verileriniz hakkında bilgi almak, düzeltmek veya silmek için, uygulama içinde teklif talebi formunu kullanın.' },
    ],
  },
  zh: {
    title: '隐私政策',
    updated: '最后更新：2026年12月',
    sections: [
      { h: '我们是谁', p: 'MONEEB GLOBAL – Sudan Agro 是一个独立的网页应用，用于订购苏丹农产品、设备、化肥和土地服务。它为 Pi Network 生态构建，并非 Pi Core Team 的官方产品。' },
      { h: '我们收集的信息', p: 'Pi 登录：Pi SDK 会提供您的 Pi 用户名和用户 ID，用于验证您的身份、验证付款并将其关联到您的订单。订单：当您下达付费订单时，我们会保存您在订单表单中输入的详细信息（姓名、电话、国家、城市、产品、数量、备注），连同订单总额、Pi 付款 ID 和交易 ID，以及货运阶段，以便我们能够履行并追踪您的订单。追踪：任何持有追踪码的人都可以看到该订单的产品、数量和货运阶段，但无法看到您的个人详细信息。报价：如果您请求报价，我们会保存您的请求详情。账户：如果您注册为买家或供应商，我们会保存您的个人档案（姓名、公司、国家、城市、电话、电子邮件、业务类型、作物和地区），连同我们团队对您账户所做的验证决定，以便我们能够运营市场。偏好：您选择的语言保存在您的浏览器中。我们的托管提供商可能会保留标准技术日志。' },
      { h: 'Pi 付款', p: '付款在 Pi Browser 中以 Pi 支付，并由 Pi Network 处理。我们绝不会索要或查看您的助记词 (passphrase) 或私钥。我们的服务器会在批准和完成每笔付款前，通过 Pi Platform API（用户、金额和订单）验证每笔付款。' },
      { h: '保留期限', p: '我们会保留订单记录，时间长度足以交付您的订单并用于会计。交付后，您可以要求我们删除您的个人详细信息（姓名、电话和地址数据）。' },
      { h: '共享', p: '我们不会出售您的数据。信息仅与运行应用所需的服务共享：Pi Network（登录和付款）、Supabase（我们的数据库）、用于通知我们团队新付费订单的消息服务（Telegram）以及我们的托管提供商。' },
      { h: '您的选择', p: '您可以在不登录的情况下浏览整个网站。下达付费订单前，您必须使用 Pi 登录。如需询问、更正或删除您的数据，请在应用内使用报价请求表单。' },
    ],
  },
  fr: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      { h: 'Qui nous sommes', p: 'MONEEB GLOBAL – Sudan Agro est une application web indépendante pour commander des produits agricoles soudanais, des équipements, des engrais et des services fonciers. Elle est conçue pour l\'écosystème Pi Network et n\'est pas un produit officiel de la Pi Core Team.' },
      { h: 'Informations que nous collectons', p: 'Connexion Pi : le SDK Pi nous donne votre nom d\'utilisateur Pi et un ID utilisateur, utilisés pour vous authentifier, vérifier les paiements et les lier à vos commandes. Commandes : lorsque vous passez une commande payante, nous stockons les détails que vous saisissez dans le formulaire de commande (nom, téléphone, pays, ville, produit, quantité, notes), avec le total de la commande, l\'ID de paiement Pi et l\'ID de transaction, ainsi que le stade de l\'expédition, afin de pouvoir exécuter et suivre votre commande. Suivi : toute personne disposant d\'un code de suivi peut voir le produit, la quantité et le stade de l\'expédition de cette commande, mais pas vos informations personnelles. Devis : si vous demandez un devis, nous stockons les détails de votre demande. Comptes : si vous vous enregistrez en tant qu\'acheteur ou fournisseur, nous stockons votre profil (nom, entreprise, pays, ville, téléphone, e-mail, type d\'activité, produits et régions) avec les décisions de vérification que notre équipe prend concernant votre compte, afin de pouvoir gérer la place de marché. Préférences : votre langue choisie est enregistrée dans votre navigateur. Notre hébergeur peut conserver des journaux techniques standards.' },
      { h: 'Paiements Pi', p: 'Les paiements sont effectués en Pi dans Pi Browser et traités par le Pi Network. Nous ne vous demandons jamais et ne voyons jamais votre phrase secrète (passphrase) ni vos clés privées. Notre serveur vérifie chaque paiement via l\'API Pi Platform (utilisateur, montant et commande) avant de l\'approuver et de le compléter.' },
      { h: 'Conservation', p: 'Nous conservons les registres de commandes aussi longtemps que nécessaire pour livrer votre commande et pour la comptabilité. Après la livraison, vous pouvez nous demander de supprimer vos informations personnelles (nom, téléphone et données d\'adresse).' },
      { h: 'Partage', p: 'Nous ne vendons pas vos données. Les informations sont partagées uniquement avec les services nécessaires au fonctionnement de l\'application : Pi Network (connexion et paiements), Supabase (notre base de données), un service de messagerie utilisé pour notifier à notre équipe les nouvelles commandes payantes (Telegram), et notre hébergeur.' },
      { h: 'Vos choix', p: 'Vous pouvez parcourir l\'ensemble du site sans vous connecter. Pour passer une commande payante, vous devez vous connecter avec Pi. Pour poser des questions, corriger ou supprimer vos données, utilisez le formulaire de demande de devis dans l\'application.' },
    ],
  },
};
