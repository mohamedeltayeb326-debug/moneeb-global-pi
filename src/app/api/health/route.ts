import { SITE_URL } from '../../products';
import { PI_API } from '../pi/_lib';
import { db } from '../pi/_db';

export const dynamic = 'force-dynamic';

type PiCheck = { reachable: boolean; keyValid: boolean | null; status?: number };
let cache: { at: number; value: PiCheck } | null = null;

// فحص الإعدادات بدون كشف أي سر: يعرض فقط "موجود/غير موجود" والشبكة الحالية
export async function GET() {
  const sandbox = process.env.NEXT_PUBLIC_PI_SANDBOX !== 'false';
  const key = process.env.PI_API_KEY;

  let pi: PiCheck = { reachable: false, keyValid: null };
  if (key) {
    if (cache && Date.now() - cache.at < 60_000) {
      pi = cache.value; // لا نكرر الاتصال بـ Pi أكثر من مرة في الدقيقة
    } else {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 6000);
        const r = await fetch(`${PI_API}/payments/incomplete_server_payments`, {
          headers: { Authorization: `Key ${key}` },
          cache: 'no-store',
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        pi = {
          reachable: true,
          keyValid: r.status === 401 || r.status === 403 ? false : r.ok ? true : null,
          status: r.status,
        };
      } catch {
        pi = { reachable: false, keyValid: null };
      }
      cache = { at: Date.now(), value: pi };
    }
  }

  let ordersTableReachable: boolean | null = null;
  let ordersError: string | null = null;

  const d = db();
  if (!d) {
    ordersTableReachable = false;
    ordersError = 'db() returned null — check NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY';
  } else {
    try {
      const { error } = await d.from('orders').select('id').limit(1);
      if (error) {
        ordersTableReachable = false;
        ordersError = error.message;
      } else {
        ordersTableReachable = true;
      }
    } catch (err) {
      ordersTableReachable = false;
      ordersError = err instanceof Error ? err.message : String(err);
    }
  }

  return Response.json(
    {
      network: sandbox ? 'TESTNET (sandbox)' : 'MAINNET',
      sandbox,
      piApiKeySet: Boolean(key),
      piApi: pi,
      supabaseUrlSet: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      serviceRoleSet: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      ordersTableReachable,
      ordersError: sandbox ? ordersError : null, // لا نكشف نص الخطأ على Mainnet
      siteUrl: SITE_URL,
      validationKeyUrl: `${SITE_URL}/validation-key.txt`,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}