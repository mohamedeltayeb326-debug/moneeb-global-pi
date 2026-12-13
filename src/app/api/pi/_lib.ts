// PI_API_BASE_URL للاختبار المحلي فقط؛ الافتراضي هو واجهة Pi الرسمية
export const PI_API = process.env.PI_API_BASE_URL || 'https://api.minepi.com/v2';

export const hasKey = () => Boolean(process.env.PI_API_KEY);

// استدعاء Pi Platform API: بمفتاح الخادم (Key) أو بتوكن المستخدم (Bearer) للتحقق من هويته
export async function piCall(path: string, opts: { method?: string; body?: unknown; bearer?: string } = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: opts.bearer ? `Bearer ${opts.bearer}` : `Key ${process.env.PI_API_KEY}`,
  };
  const res = await fetch(`${PI_API}${path}`, {
    method: opts.method ?? 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export const bad = (error: string, status: number) => Response.json({ error }, { status });
