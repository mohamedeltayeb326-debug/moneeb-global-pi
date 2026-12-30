// حد محاولات في الذاكرة (in-memory rate limiter) حسب IP.
// لا يعتمد على أي مكتبة خارجية، ولا يُعدّل منطق العمل نفسه.
// عند تجاوز الحد يُعاد 429 برسالة عامة.

interface Entry {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Entry>();

const now = () => Date.now();

export function rateLimit(key: string, limit: number, windowMs: number): { allowed: boolean; remaining: number } {
  const entry = buckets.get(key);
  const t = now();
  if (!entry || t > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: t + windowMs });
    return { allowed: true, remaining: Math.max(limit - 1, 0) };
  }
  if (entry.count >= limit) {
    return { allowed: false, remaining: 0 };
  }
  entry.count++;
  return { allowed: true, remaining: Math.max(limit - entry.count, 0) };
}

export function clientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for') ?? '';
  const first = xff.split(',')[0]?.trim();
  return first || 'unknown';
}
