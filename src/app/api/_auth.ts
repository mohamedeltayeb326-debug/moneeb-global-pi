import { piCall } from './pi/_lib';

export type AuthUser = { uid: string; username: string; isAdmin: boolean };

// قائمة المسؤولين من متغير البيئة ADMIN_PI_USERNAMES (أسماء Pi مفصولة بفواصل). لا تُخزَّن في قاعدة البيانات.
const adminNames = () =>
  (process.env.ADMIN_PI_USERNAMES ?? '').split(',').map((s) => s.trim().replace(/^@/, '').toLowerCase()).filter(Boolean);

// يتحقق من هوية المستخدم عبر Pi (/me) من ترويسة Authorization: Bearer <accessToken>.
// الهوية تأتي من Pi فقط؛ لا نثق بأي uid يرسله المتصفح.
export async function authenticate(req: Request): Promise<AuthUser | null> {
  const header = req.headers.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token || token.length > 4000) return null;
  const me = await piCall('/me', { bearer: token });
  if (!me.ok || typeof me.data?.uid !== 'string' || typeof me.data?.username !== 'string') return null;
  return { uid: me.data.uid, username: me.data.username, isAdmin: adminNames().includes(me.data.username.toLowerCase()) };
}
