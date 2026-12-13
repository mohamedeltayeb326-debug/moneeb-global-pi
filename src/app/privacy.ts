import { WHATSAPP_NUMBER } from './products';

type Section = { h: string; p: string };
export const privacy: Record<'en' | 'ar', { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'Who we are', p: 'MONEEB GLOBAL – Sudan Agro is an independent web app for ordering Sudanese agricultural products, equipment, fertilizers and land services. It is built for the Pi Network ecosystem and is not an official Pi Core Team product.' },
      { h: 'Information we collect', p: 'Pi sign-in: if you sign in with Pi, the Pi SDK gives us your Pi username and a user ID, used only to authenticate you, confirm payments and record your deposit. Order details: the name, phone, country, city, product and quantity you type in the order form are sent to us through WhatsApp only when you choose to send them; the app itself does not store them in a database. Tracking: when you enter a tracking code, we look up the status of that shipment. Preferences: your chosen language is saved in your browser. Our hosting provider may keep standard technical logs.' },
      { h: 'Pi payments', p: 'Payments are made inside Pi Browser and processed by the Pi Network. We never ask for or see your passphrase or private keys. Our server only validates and completes the payment through the Pi Platform API. We keep a record of each deposit in our database (payment ID, transaction ID, amount, product, and your Pi user ID and username) so we can match it to your order. The payment ID and transaction ID are also shown to you and included in the WhatsApp confirmation you choose to send.' },
      { h: 'Sharing', p: 'We do not sell your data. Information is shared only with the services needed to run the app: Pi Network (sign-in and payments), WhatsApp (messages you send us), Supabase (our database: shipment tracking and deposit records) and our hosting provider.' },
      { h: 'Your choices', p: 'You can use the app without signing in with Pi and order through WhatsApp instead. To delete information you sent us, contact us on WhatsApp and we will remove it.' },
      { h: 'Contact', p: `WhatsApp: +${WHATSAPP_NUMBER}` },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: ديسمبر 2026',
    sections: [
      { h: 'من نحن', p: 'MONEEB GLOBAL – Sudan Agro تطبيق ويب مستقل لطلب المنتجات الزراعية السودانية والمعدات والأسمدة وخدمات الأراضي. صُمم لمنظومة شبكة Pi وليس منتجاً رسمياً من فريق Pi الأساسي.' },
      { h: 'المعلومات التي نجمعها', p: 'تسجيل الدخول عبر Pi: عند تسجيل الدخول يزوّدنا Pi SDK باسم المستخدم ومعرّفه، ونستخدمهما فقط للتحقق منك وتأكيد المدفوعات وتسجيل عربونك. بيانات الطلب: الاسم والهاتف والدولة والمدينة والمنتج والكمية التي تكتبها في نموذج الطلب تصلنا عبر واتساب فقط عندما تختار إرسالها، ولا يخزّنها التطبيق في قاعدة بيانات. التتبع: عند إدخال رمز التتبع نبحث عن حالة تلك الشحنة. التفضيلات: تُحفظ لغتك المختارة في متصفحك. وقد يحتفظ مزوّد الاستضافة بسجلات تقنية اعتيادية.' },
      { h: 'مدفوعات Pi', p: 'تتم المدفوعات داخل متصفح Pi وتعالجها شبكة Pi. لا نطلب عبارة الاسترداد (passphrase) أو المفاتيح الخاصة ولا نراها أبداً. يكتفي خادمنا بالتحقق من الدفعة وإتمامها عبر Pi Platform API. نحتفظ بسجل لكل عربون في قاعدة بياناتنا (معرّف الدفعة ومعرّف المعاملة والمبلغ والمنتج ومعرّف مستخدم Pi واسمه) لمطابقته مع طلبك. كما يظهر لك معرّف الدفعة ومعرّف المعاملة ويُضافان إلى رسالة واتساب التي تختار إرسالها.' },
      { h: 'المشاركة', p: 'لا نبيع بياناتك. تُشارك المعلومات فقط مع الخدمات اللازمة لتشغيل التطبيق: شبكة Pi (الدخول والمدفوعات) وواتساب (الرسائل التي ترسلها إلينا) وSupabase (قاعدة بياناتنا: تتبع الشحنات وسجلات العربون) ومزوّد الاستضافة.' },
      { h: 'خياراتك', p: 'يمكنك استخدام التطبيق دون تسجيل الدخول عبر Pi وإرسال طلبك عبر واتساب. ولحذف معلومات أرسلتها إلينا تواصل معنا عبر واتساب وسنحذفها.' },
      { h: 'التواصل', p: `واتساب: +${WHATSAPP_NUMBER}` },
    ],
  },
};
