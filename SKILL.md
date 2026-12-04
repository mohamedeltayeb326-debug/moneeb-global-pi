# SKILL.md — MONEEB GLOBAL / Sudan Agro

## ما هو هذا المشروع؟
- مشروع: منصة تجارة المحاصيل السودانية MONEEB GLOBAL / Sudan Agro
- التقنيات: Next.js 15 + React 19 + TypeScript + Tailwind CSS + Supabase + Pi Network
- اللغة: العربية، اتجاه RTL
- المجلد الرئيسي: moneeb global على سطح المكتب
- السيرفر المحلي: http://localhost:3001 (أو 3000 لو كان فارغاً)

## قواعد النسخ واللصق — مهم جداً
1. لا تنسخ الكود أبداً من الموبايل. انسخ فقط من الكمبيوتر، من موقع meta.ai في المتصفح.
2. لا تستخدم المفكرة Notepad لكتابة الأكواد. استخدم VS Code فقط.
3. في VS Code، تأكد أن لوحة المفاتيح ENG عند كتابة الأوامر، وليست عربي.
4. في VS Code، استخدم Command Prompt وليس PowerShell، لكتابة `npm run dev`.
5. عند نسخ كود من المحادثة، اضغط Ctrl + A ثم Delete لمسح الكود القديم كله، ثم الصق الكود الجديد كاملاً.
6. بعد أي تعديل في `.env.local` أو `tsconfig.json`، يجب إيقاف السيرفر بـ Ctrl + C ثم تشغيله من جديد بـ `npm run dev`.

## قواعد أسماء الملفات
1. لا يوجد أي ملف ينتهي بـ `.txt`. لو ظهر `.txt` في نهاية أي ملف، احذفه فوراً.
2. في ويندوز، فعّل دائماً: View > Show > File name extensions، حتى ترى الامتداد الحقيقي.
3. أسماء الملفات الصحيحة:
      - package.json
      - next.config.ts
      - tsconfig.json
      - tailwind.config.ts
      - postcss.config.mjs
      - .env.example
      - .env.local
      - src/app/globals.css
      - src/app/layout.tsx
      - src/app/page.tsx
      - src/app/login/page.tsx
      - src/app/admin/products/page.tsx
      - src/lib/supabase/client.ts

## قاعدة الاستيراد — لا تستخدم @/
- لا تستخدم أبداً: `from '@/lib/supabase/client'`
- استخدم المسار النسبي حسب عمق الملف:
    - في `src/app/page.tsx`: `from '../lib/supabase/client'`
    - في `src/app/login/page.tsx`: `from '../../lib/supabase/client'`
    - في `src/app/admin/products/page.tsx`: `from '../../../lib/supabase/client'`

## ملف tsconfig.json
- يجب أن يكون فيه:
```json
"paths": {
  "@/*": ["./src/*"]
}