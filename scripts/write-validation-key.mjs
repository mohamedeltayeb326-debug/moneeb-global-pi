// يكتب public/validation-key.txt من متغير البيئة PI_VALIDATION_KEY أثناء البناء.
// الغرض: أن يخدم نشران من نفس الكود (Testnet و Mainnet) مفتاحي تحقق مختلفين.
// إن لم يوجد المتغير يبقى الملف الموجود في المستودع كما هو (مشروع Mainnet).
import { mkdirSync, writeFileSync } from 'node:fs';

const key = process.env.PI_VALIDATION_KEY;
if (key && key.trim()) {
  mkdirSync('public', { recursive: true });
  writeFileSync('public/validation-key.txt', key.trim());
  console.log('validation-key.txt written from PI_VALIDATION_KEY');
} else {
  console.log('PI_VALIDATION_KEY not set: keeping public/validation-key.txt from the repo');
}
