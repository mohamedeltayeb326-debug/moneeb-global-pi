import { authenticate } from '../../_auth';
import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';

// GET /api/admin/buy-offers – admin list of offers with request and supplier details
export async function GET(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  if (!user.isAdmin) return bad('forbidden', 403);

  // List offers joined with buy request product/quantity/target price and supplier username
  const { data, error } = await d
    .from('buy_offers')
    .select('*, buy_requests(product, quantity, unit, target_price_usd_per_ton), accounts!inner(pi_username)')
    .order('created_at', { ascending: false })
    .limit(500);

  if (error) {
    console.error('admin buy offers failed:', error.message);
    return bad('db_error', 500);
  }
  return Response.json({ offers: data ?? [] }, { headers: { 'Cache-Control': 'no-store' } });
}
