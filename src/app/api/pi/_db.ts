import { randomInt } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null | undefined;

// عميل Supabase بمفتاح service_role: على الخادم فقط، ولا يصل إلى المتصفح أبداً
export function db(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return client;
}

export type Order = {
  id: string;
  status: 'pending' | 'paid' | 'cancelled';
  pi_uid: string;
  total_pi: number | string;
  payment_id: string | null;
  product: string;
  tracking_code: string | null;
};

export const asText = (v: unknown, max = 120) => (typeof v === 'string' ? v.slice(0, max) : null);
export const sameAmount = (a: unknown, b: unknown) => Math.abs(Number(a) - Number(b)) < 1e-7;

export async function getOrder(by: { id?: string; payment_id?: string }): Promise<Order | null> {
  const d = db();
  if (!d) return null;
  let q = d.from('orders').select('*');
  if (by.id) q = q.eq('id', by.id);
  if (by.payment_id) q = q.eq('payment_id', by.payment_id);
  const { data, error } = await q.limit(1);
  if (error) { console.error('orders select failed:', error.message); return null; }
  return (data?.[0] as Order) ?? null;
}

// رمز تتبع بأحرف واضحة (بدون 0/O/1/I)
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function newTrackingCode() {
  let s = '';
  for (let i = 0; i < 8; i++) s += ALPHABET[randomInt(ALPHABET.length)];
  return `SD-${s}`;
}

// يحوّل الطلب إلى paid ويولّد رمز التتبع في عملية UPDATE واحدة (ذرّية).
// الشرط status=pending يجعلها آمنة عند التكرار، وإن تكرر الرمز (23505) نعيد المحاولة برمز جديد.
export async function markPaid(orderId: string, txid: string, paymentId: string) {
  const d = db();
  if (!d) return { ok: false as const, reason: 'no_db' as const };
  for (let attempt = 0; attempt < 6; attempt++) {
    const { data, error } = await d
      .from('orders')
      .update({ status: 'paid', tracking_code: newTrackingCode(), txid, payment_id: paymentId, paid_at: new Date().toISOString() })
      .eq('id', orderId)
      .eq('status', 'pending')
      .select();
    if (!error) {
      return data?.[0] ? { ok: true as const, order: data[0] as Order } : { ok: false as const, reason: 'not_pending' as const };
    }
    if (error.code !== '23505') { console.error('markPaid failed:', error.message); break; }
  }
  return { ok: false as const, reason: 'db_error' as const };
}

export type PaymentRow = {
  payment_id: string;
  status: 'approved' | 'completed' | 'cancelled';
  order_id?: string | null;
  pi_uid?: string | null;
  pi_username?: string | null;
  amount?: number | null;
  memo?: string | null;
  product?: string | null;
  txid?: string | null;
  approved_at?: string;
  completed_at?: string;
};

// سجل التدقيق في pi_payments؛ فشله لا يوقف الدفع (يُسجَّل الخطأ فقط)
export async function recordPayment(row: PaymentRow) {
  const d = db();
  if (!d) return;
  const clean = Object.fromEntries(Object.entries(row).filter(([, v]) => v !== undefined));
  try {
    const { error } = await d.from('pi_payments').upsert(clean, { onConflict: 'payment_id' });
    if (error) console.error('pi_payments upsert failed:', error.message);
  } catch (e) {
    console.error('pi_payments upsert error:', e);
  }
}
