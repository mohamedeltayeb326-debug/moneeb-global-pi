import { createClient } from '@supabase/supabase-js';

export type PaymentRow = {
  payment_id: string;
  status: 'approved' | 'completed' | 'cancelled';
  pi_uid?: string | null;
  pi_username?: string | null;
  amount?: number | null;
  memo?: string | null;
  product?: string | null;
  txid?: string | null;
  approved_at?: string;
  completed_at?: string;
};

// تسجيل الدفعة في جدول pi_payments بمفتاح service_role (يعمل على الخادم فقط).
// فشل التسجيل لا يوقف الدفع: يُسجَّل الخطأ في سجلات الخادم ويستمر المسار.
export async function recordPayment(row: PaymentRow) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.warn('pi_payments: SUPABASE_SERVICE_ROLE_KEY is not set; payment was not recorded');
    return;
  }
  const clean = Object.fromEntries(Object.entries(row).filter(([, v]) => v !== undefined));
  try {
    const db = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await db.from('pi_payments').upsert(clean, { onConflict: 'payment_id' });
    if (error) console.error('pi_payments upsert failed:', error.message);
  } catch (e) {
    console.error('pi_payments upsert error:', e);
  }
}

export const asText = (v: unknown, max = 120) => (typeof v === 'string' ? v.slice(0, max) : null);
