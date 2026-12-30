type Section = { h: string; p: string };
export const terms: Record<'en' | 'ar', { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: 'Terms of Use',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'The platform', p: 'MONEEB GLOBAL – Sudan Agro is an independent web app built for the Pi Network ecosystem and is not an official Pi Core Team product. The platform is only a connector: it links buyers and sellers and hosts the tools needed to make a deal. It is not a seller, buyer or party to the transaction, and it does not sell, buy, manufacture or supply any goods or services itself.' },
      { h: 'Transactions and payment', p: 'Orders and deals are completed inside the app. Payments are made in Pi only, inside Pi Browser, and are processed by the Pi Network. The platform verifies each payment before approving an order. No other payment method is accepted, and the platform does not hold or move money between buyers and sellers.' },
      { h: 'Prices and offers', p: 'Prices shown on the platform are indicative and for reference only. They may change until an offer is confirmed between the parties. The final price, quantity, delivery terms and any other condition are the ones agreed in the confirmed offer, not the prices displayed at the time of browsing.' },
      { h: 'Your phone number', p: 'The phone number you provide is used only to verify your offer with you and to contact you about that specific deal. It is not used for unrelated marketing or shared with anyone else except as required to carry out the transaction.' },
      { h: 'Goods quality and shipping', p: 'Each party is responsible for the quality of the goods it supplies or buys and for the shipping it arranges, unless the parties agree in writing to otherwise. The platform does not inspect, guarantee or take responsibility for the condition, authenticity or delivery of any item unless a written agreement states otherwise.' },
      { h: 'Your account and use', p: 'You are responsible for the accuracy of the information you give and for keeping your account details secure. The platform may stop, suspend or remove any account, order or listing that uses it inappropriately, breaks these terms or harms other users, and may refuse any transaction it considers unsafe.' },
      { h: 'Acceptance and changes', p: 'Using the platform means you accept these terms. If you do not accept them, do not use the app. The platform may update these terms from time to time, and continued use after an update means you accept the revised version.' },
    ],
  },
  ar: {
    title: 'شروط الاستخدام',
    updated: 'آخر تحديث: ديسمبر 2026',
    sections: [
      { h: 'المنصة', p: 'MONEEB GLOBAL – Sudan Agro تطبيق ويب مستقل مصمَّم لمنظومة شبكة Pi وليس منتجاً رسمياً من فريق Pi الأساسي. المنصة وسيط فقط يربط المشتري بالمورد ويستضيف الأدوات اللازمة لإتمام الصفقة. وهي ليست بائعاً أو مشترياً أو طرفاً في المعاملة، ولا تبيع أو تشتري أو تصنع أو تورّد أي سلع أو خدمات بنفسها.' },
      { h: 'المعاملات والمدفوعات', p: 'تُتم الطلبات والصفقات داخل التطبيق. تتم المدفوعات بعملة Pi فقط داخل متصفح Pi وتعالجها شبكة Pi. يتحقق المنصة من كل دفعة قبل موافقة الطلب. لا يُقبل أي وسيلة دفع أخرى، ولا تحتفظ المنصة بمال المشتري أو المورد ولا تنقله بينهما.' },
      { h: 'الأسعار والعروض', p: 'الأسعار المعروضة على المنصة مرجعية وللتوضيح فقط، وقد تتغير حتى يتم تأكيد العرض بين الطرفين. السعر النهائي والكمية وشروط التسليم وبقية الشروط هي ما يتفق عليه في العرض المؤكد، وليس الأسعار المعروضة وقت التصفح.' },
      { h: 'رقم الهاتف', p: 'يُستخدم رقم الهاتف الذي تُديره فقط للتحقق من عرضك معك وللتواصل بخصوص تلك الصفقة تحديداً، ولا يُستخدم لأي تسويق غير ذي صلة ولا يُشارك مع أي شخص آخر إلا عند الحاجة لتنفيذ المعاملة.' },
      { h: 'جودة البضاعة والشحن', p: 'يكون كل طرف مسؤولاً عن جودة السلع التي يورّدها أو يشتريها وعن الشحن الذي ينظمه، ما لم يتفق الطرفان كتابةً على غير ذلك. ولا تفحص المنصة أو تضمن أو تتحمل مسؤولية حالة أي سلع أو أصليته أو تسليمه، ما لم ينص اتفاق مكتوب على غير ذلك.' },
      { h: 'حسابك واستخدامك', p: 'أنت مسؤول عن دقة المعلومات التي تُقدّمها وعن حماية تفاصيل حسابك. للمنصة حق إيقاف أو تعليق أو حذف أي حساب أو طلب أو إعلان يسيء الاستخدام، أو يخالف هذه الشروط، أو يضرُّ بغيرها من المستخدمين، ورفض أي معاملة تراها غير آمنة.' },
      { h: 'القبول والتغييرات', p: 'استخدامك للمنصة يعني قبولك لهذه الشروط. فإن لم تقبلها فلا تستخدم التطبيق. قد تُحدّث المنصة هذه الشروط من وقت لآخر، واستمرارك في الاستخدام بعد التحديث يعني قبولك للنسخة المعدّلة.' },
    ],
  },
};