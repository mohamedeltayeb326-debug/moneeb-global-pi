import { useLang } from './LangProvider';

// نصوص وحدات السوق الجديدة: عربي وإنجليزي (بقية اللغات تعرض الإنجليزية)
const en = {
  nav: { account: 'My Account', admin: 'Admin' },
  acc: {
    title: 'My Account', signinPrompt: 'Sign in with Pi to create or manage your MONEEB account.', signinBtn: 'Sign in with Pi',
    loading: 'Loading your account…', chooseRole: 'I am a…',
    roleBuyer: 'International buyer', roleBuyerDesc: 'I want to buy Sudanese crops.',
    roleSupplier: 'Supplier / farmer', roleSupplierDesc: 'I want to sell Sudanese crops.',
    fName: 'Full name', fCompany: 'Company / farm name (optional)', fCountry: 'Country', fCity: 'City', fPhone: 'Phone / WhatsApp',
    fEmail: 'Email (optional)', fType: 'Business type', fCrops: 'Crops', fRegions: 'Production regions / locations', fAbout: 'About your business (optional)',
    pName: 'Your full name', pCompany: 'e.g. Gedaref Sesame Cooperative', pCountry: 'e.g. Sudan', pCity: 'e.g. Port Sudan',
    pPhone: 'e.g. +249 9XX XXX XXX', pEmail: 'name@example.com', pRegions: 'e.g. Gedaref, Gezira, Port Sudan', pAbout: 'Tell us about your business',
    selectType: 'Select a type',
    types: { farmer: 'Farmer', cooperative: 'Cooperative', trader: 'Trader', exporter: 'Exporter', importer: 'Importer', distributor: 'Distributor', processor: 'Processor', retailer: 'Retailer' },
    create: 'Create account', save: 'Save profile', editTitle: 'Your profile', roleLocked: 'The role cannot be changed after registration.',
    saved: 'Your profile was saved.', savedReset: 'Saved. Because identity details changed, your identity verification was reset and needs a new review.',
    errorSave: 'We could not save your profile. Please check the fields and try again.',
    required: 'Please fill in the required fields (marked *).', cropsRequired: 'Select at least one crop.',
    statusTitle: 'Verification status', badgeRegistered: 'Registered', badgeIdentity: 'Identity verified', badgeQuality: 'Quality verified',
    badgeSuspended: 'Suspended', qualityRef: 'Inspection reference',
    verifyNote: 'Identity and quality verification are two separate checks, made manually by the MONEEB team. A badge appears only after it has actually been verified.',
    pendingNote: 'Your account is registered. Browsing is open; trading features require identity verification by our team.',
    suspendedNote: 'Your account is suspended. Please contact MONEEB.', signedAs: 'Signed in as',
  },
  adm: {
    title: 'Admin – Accounts', signinPrompt: 'Sign in with Pi as an administrator.', notAuth: 'You are not authorized to view this page.',
    loadErr: 'Could not load accounts.', loading: 'Loading…', empty: 'No accounts match this filter.',
    fAll: 'All', fPending: 'Identity pending', fVerified: 'Identity verified', fSuppliers: 'Suppliers', fBuyers: 'Buyers', fSuspended: 'Suspended',
    thUser: 'Pi user', thRole: 'Role', thName: 'Name / company', thWhere: 'Location', thPhone: 'Phone', thCrops: 'Crops', thIdentity: 'Identity', thQuality: 'Quality', thActions: 'Actions',
    buyer: 'Buyer', supplier: 'Supplier', verifyId: 'Verify identity', revokeId: 'Revoke identity', verifyQ: 'Quality verify', revokeQ: 'Revoke quality',
    suspend: 'Suspend', unsuspend: 'Unsuspend', refPh: 'Inspection report ref.', refNeeded: 'Enter the inspection reference (3+ characters).',
    actionErr: 'The action failed. Please try again.', total: 'accounts',
  },
};
export type MT = typeof en;

const ar: MT = {
  nav: { account: 'حسابي', admin: 'الإدارة' },
  acc: {
    title: 'حسابي', signinPrompt: 'سجّل الدخول بـ Pi لإنشاء حسابك في MONEEB أو إدارته.', signinBtn: 'تسجيل الدخول عبر Pi',
    loading: 'جارٍ تحميل حسابك…', chooseRole: 'أنا…',
    roleBuyer: 'مشترٍ دولي', roleBuyerDesc: 'أريد شراء محاصيل سودانية.',
    roleSupplier: 'مورّد / مزارع', roleSupplierDesc: 'أريد بيع محاصيل سودانية.',
    fName: 'الاسم الكامل', fCompany: 'اسم الشركة / المزرعة (اختياري)', fCountry: 'الدولة', fCity: 'المدينة', fPhone: 'الهاتف / واتساب',
    fEmail: 'البريد الإلكتروني (اختياري)', fType: 'نوع النشاط', fCrops: 'المحاصيل', fRegions: 'مناطق الإنتاج / المواقع', fAbout: 'نبذة عن نشاطك (اختياري)',
    pName: 'اسمك الكامل', pCompany: 'مثال: تعاونية القضارف للسمسم', pCountry: 'مثال: السودان', pCity: 'مثال: بورتسودان',
    pPhone: 'مثال: +249 9XX XXX XXX', pEmail: 'name@example.com', pRegions: 'مثال: القضارف، الجزيرة، بورتسودان', pAbout: 'عرّفنا بنشاطك',
    selectType: 'اختر النوع',
    types: { farmer: 'مزارع', cooperative: 'تعاونية', trader: 'تاجر', exporter: 'مُصدِّر', importer: 'مستورد', distributor: 'موزّع', processor: 'مصنّع', retailer: 'تاجر تجزئة' },
    create: 'إنشاء الحساب', save: 'حفظ الملف الشخصي', editTitle: 'ملفك الشخصي', roleLocked: 'لا يمكن تغيير الدور بعد التسجيل.',
    saved: 'تم حفظ ملفك الشخصي.', savedReset: 'تم الحفظ. ولأن بيانات الهوية تغيّرت أُلغي توثيق هويتك ويحتاج مراجعة جديدة.',
    errorSave: 'تعذّر حفظ ملفك الشخصي. راجع الحقول وحاول مرة أخرى.',
    required: 'من فضلك املأ الحقول المطلوبة (المعلَّمة بـ *).', cropsRequired: 'اختر محصولاً واحداً على الأقل.',
    statusTitle: 'حالة التوثيق', badgeRegistered: 'مسجَّل', badgeIdentity: 'هوية موثّقة', badgeQuality: 'جودة موثّقة',
    badgeSuspended: 'موقوف', qualityRef: 'مرجع الفحص',
    verifyNote: 'توثيق الهوية وتوثيق الجودة فحصان منفصلان يجريهما فريق MONEEB يدوياً. ولا تظهر الشارة إلا بعد التحقق الفعلي.',
    pendingNote: 'حسابك مسجَّل. التصفح مفتوح، أما ميزات التداول فتتطلب توثيق هويتك من فريقنا.',
    suspendedNote: 'حسابك موقوف. تواصل مع MONEEB.', signedAs: 'مسجَّل باسم',
  },
  adm: {
    title: 'الإدارة – الحسابات', signinPrompt: 'سجّل الدخول بـ Pi بحساب المسؤول.', notAuth: 'غير مصرّح لك بعرض هذه الصفحة.',
    loadErr: 'تعذّر تحميل الحسابات.', loading: 'جارٍ التحميل…', empty: 'لا توجد حسابات مطابقة.',
    fAll: 'الكل', fPending: 'بانتظار توثيق الهوية', fVerified: 'هوية موثّقة', fSuppliers: 'الموردون', fBuyers: 'المشترون', fSuspended: 'الموقوفون',
    thUser: 'حساب Pi', thRole: 'الدور', thName: 'الاسم / الشركة', thWhere: 'الموقع', thPhone: 'الهاتف', thCrops: 'المحاصيل', thIdentity: 'الهوية', thQuality: 'الجودة', thActions: 'الإجراءات',
    buyer: 'مشترٍ', supplier: 'مورّد', verifyId: 'توثيق الهوية', revokeId: 'سحب توثيق الهوية', verifyQ: 'توثيق الجودة', revokeQ: 'سحب توثيق الجودة',
    suspend: 'إيقاف', unsuspend: 'رفع الإيقاف', refPh: 'مرجع تقرير الفحص', refNeeded: 'اكتب مرجع الفحص (3 أحرف على الأقل).',
    actionErr: 'فشل الإجراء. حاول مرة أخرى.', total: 'حساب',
  },
};

export function useMt(): MT {
  const { lang } = useLang();
  return lang === 'ar' ? ar : en;
}
