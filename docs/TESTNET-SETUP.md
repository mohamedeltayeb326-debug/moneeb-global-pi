# إعداد نشر Testnet (Pi Sandbox) — دليل خطوة بخطوة

> المبدأ: **تطبيق Pi واحد لكل شبكة**، والشبكة لا تتغير بعد التسجيل. نستخدم نفس المستودع لنشرين: Mainnet (المشروع الأول) و Testnet (مشروع Vercel ثانٍ).
> رابط التطبيق الموثّق في Pi لا يجوز أن يتكرر بين تطبيقين، لذلك لكل شبكة رابط خاص بها.

## 1) مشروع Vercel الثاني (Testnet)
1. Vercel ← **Add New ← Project** ← استورد نفس المستودع، وسمّه مثلاً `moneeb-global-testnet`.
2. **Build Command** (Override): `node scripts/write-validation-key.mjs && next build`
3. متغيرات البيئة (أولاً، قبل تسجيل Pi):
   - `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (نفس قيم المشروع الأول)
   - `NEXT_PUBLIC_PI_SANDBOX` = `true`
4. **Deploy**، ثم انسخ رابطه (مثل `https://moneeb-global-testnet.vercel.app`) وأضف `NEXT_PUBLIC_SITE_URL` بهذا الرابط.

## 2) تسجيل تطبيق Testnet في Pi Developer Console
1. أنشئ تطبيقاً جديداً واختر شبكة **Testnet**. الاسم والوصف بالإنجليزية، والشعار `public/images/logo.png`.
2. رابط التطبيق = رابط مشروع Testnet من الخطوة 1.
3. انسخ **مفتاح التحقق** و**Server API Key**.

## 3) إكمال الإعداد
في مشروع Vercel الثاني أضف:
- `PI_VALIDATION_KEY` = مفتاح التحقق كما هو
- `PI_API_KEY` = Server API Key لتطبيق Testnet

ثم **Redeploy** وافتح:
- `https://رابط-testnet/validation-key.txt` ← يجب أن يظهر مفتاح التحقق.
- ثم اضغط التحقق من الرابط في الـ Console.

## 4) تأكد من الحالة: `/api/health`
افتح `https://رابط-testnet/api/health`. المطلوب:
```
"network": "TESTNET (sandbox)"
"piApiKeySet": true
"piApi": { "reachable": true, "keyValid": true }
"serviceRoleSet": true
"ordersTableReachable": true
```
- `keyValid: false` → المفتاح خاطئ أو من تطبيق آخر.
- `ordersTableReachable: false` → لم يُشغَّل `supabase/schema.sql` أو مفتاح service_role خاطئ.
- `piApi.keyValid: null` → لم نستطع الحكم (تحقق من الـ Console).
يظهر أيضاً شريط **TESTNET** برتقالي بجانب الشعار في رأس الموقع.

## 5) اختبار الدفع (من الجوال)
1. في Pi Browser: **Pi Utilities ← Authorize Sandbox**.
2. افتح رابط Testnet (يظهر شريط أسود وأصفر في الأعلى).
3. **Sign in with Pi** ← اطلب سمسماً أبيض كمية `1` ← وافق على الدفع (Test-Pi).
4. يظهر رمز التتبع (`SD-XXXXXXXX`) ← افتح صفحة التتبع.
5. في Supabase ← Table Editor: `orders` حالته `paid`، و`pi_payments` حالته `completed`.

## مشاكل شائعة
| العَرَض | السبب المحتمل |
|---|---|
| زر الدخول لا يستجيب بعد 30 ثانية | الصفحة مفتوحة خارج Pi Browser/Sandbox، أو لم تُفعَّل Authorize Sandbox |
| `unauthorized` عند إنشاء الطلب | `PI_API_KEY` ناقص أو لتطبيق آخر |
| `server_not_configured` | `SUPABASE_SERVICE_ROLE_KEY` أو `PI_API_KEY` غير مضبوط في هذا المشروع |
| فشل التحقق من الرابط في الـ Console | `/validation-key.txt` لا يعرض المفتاح الصحيح (راجع `PI_VALIDATION_KEY` وأمر البناء) |
| الدفع يتعلق بعد الموافقة | راجع سجلات Vercel Functions لمسارات `/api/pi/*` |
