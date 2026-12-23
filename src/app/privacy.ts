import { WHATSAPP_NUMBER } from './products';

type Section = { h: string; p: string };
export const privacy: Record<'en' | 'ar', { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'Who we are', p: 'MONEEB GLOBAL – Sudan Agro is an independent web app for ordering Sudanese agricultural products, equipment, fertilizers and land services. It is built for the Pi Network ecosystem and is not an official Pi Core Team product.' },
      { h: 'Information we collect', p: 'Pi sign-in: the Pi SDK gives us your Pi username and a user ID, used to authenticate you, verify payments and link them to your orders. Orders: when you place a paid order we store the details you type in the order form (name, phone, country, city, product, quantity, notes) together with the order total, the Pi payment ID and transaction ID, and the shipment stage, so that we can fulfil and track your order. Tracking: anyone who has a tracking code can see the product, quantity and shipment stage of that order, but not your personal details. Quotes: if you contact us on WhatsApp, that conversation takes place on WhatsApp. Accounts: if you register as a buyer or supplier we store your profile (name, company, country, city, phone, email, business type, crops and regions) together with the verification decisions our team makes about your account, so that we can run the marketplace. Preferences: your chosen language is saved in your browser. Our hosting provider may keep standard technical logs.' },
      { h: 'Pi payments', p: 'Payments are made in Pi inside Pi Browser and processed by the Pi Network. We never ask for or see your passphrase or private keys. Our server verifies each payment with the Pi Platform API (user, amount and order) before approving and completing it.' },
      { h: 'Retention', p: 'We keep order records for as long as needed to deliver your order and for accounting. After delivery you can ask us to delete your personal details (name, phone and address data).' },
      { h: 'Sharing', p: 'We do not sell your data. Information is shared only with the services needed to run the app: Pi Network (sign-in and payments), Supabase (our database), a messaging service used to notify our team of new paid orders (Telegram), and our hosting provider.' },
      { h: 'Your choices', p: 'You can browse the whole site without signing in. To place a paid order you must sign in with Pi. To ask about, correct or delete your data, contact us on WhatsApp.' },
      { h: 'Contact', p: `WhatsApp: +${WHATSAPP_NUMBER}` },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: ديسمبر 2026',
    sections: [
      { h: 'من نحن', p: 'MONEEB GLOBAL – Sudan Agro تطبيق ويب مستقل لطلب المنتجات الزراعية السودانية والمعدات والأسمدة وخدمات الأراضي. صُمم لمنظومة شبكة Pi وليس منتجاً رسمياً من فريق Pi الأساسي.' },
      { h: 'المعلومات التي نجمعها', p: 'تسجيل الدخول عبر Pi: يزوّدنا Pi SDK باسم المستخدم ومعرّفه، ونستخدمهما للتحقق منك وتأكيد المدفوعات وربطها بطلباتك. الطلبات: عند إتمام طلب مدفوع نخزّن البيانات التي تكتبها في نموذج الطلب (الاسم والهاتف والدولة والمدينة والمنتج والكمية والملاحظات) مع إجمالي الطلب ومعرّف دفعة Pi ومعرّف المعاملة ومرحلة الشحن، لنتمكن من تنفيذ طلبك وتتبعه. التتبع: كل من يملك رمز التتبع يرى المنتج والكمية ومرحلة الشحن لذلك الطلب فقط، ولا يرى بياناتك الشخصية. عرض الأسعار: إن راسلتنا عبر واتساب فالمحادثة تجري على واتساب. الحسابات: إن سجّلتَ كمشترٍ أو مورّد نخزّن ملفك الشخصي (الاسم والشركة والدولة والمدينة والهاتف والبريد ونوع النشاط والمحاصيل والمناطق) مع قرارات التوثيق التي يتخذها فريقنا بشأن حسابك، لنتمكن من تشغيل السوق. التفضيلات: تُحفظ لغتك المختارة في متصفحك. وقد يحتفظ مزوّد الاستضافة بسجلات تقنية اعتيادية.' },
      { h: 'مدفوعات Pi', p: 'تتم المدفوعات بعملة Pi داخل متصفح Pi وتعالجها شبكة Pi. لا نطلب عبارة الاسترداد (passphrase) أو المفاتيح الخاصة ولا نراها أبداً. يتحقق خادمنا من كل دفعة عبر Pi Platform API (المستخدم والمبلغ والطلب) قبل الموافقة عليها وإتمامها.' },
      { h: 'مدة الاحتفاظ', p: 'نحتفظ بسجلات الطلبات للمدة اللازمة لتسليم طلبك وللمحاسبة. وبعد التسليم يمكنك أن تطلب حذف بياناتك الشخصية (الاسم والهاتف والعنوان).' },
      { h: 'المشاركة', p: 'لا نبيع بياناتك. تُشارك المعلومات فقط مع الخدمات اللازمة لتشغيل التطبيق: شبكة Pi (الدخول والمدفوعات) وSupabase (قاعدة بياناتنا) وخدمة مراسلة لإبلاغ فريقنا بالطلبات المدفوعة الجديدة (Telegram) ومزوّد الاستضافة.' },
      { h: 'خياراتك', p: 'يمكنك تصفح الموقع كاملاً دون تسجيل الدخول. ولإتمام طلب مدفوع يجب تسجيل الدخول عبر Pi. وللاستفسار عن بياناتك أو تصحيحها أو حذفها تواصل معنا عبر واتساب.' },
      { h: 'التواصل', p: `واتساب: +${WHATSAPP_NUMBER}` },
    ],
  },
};
