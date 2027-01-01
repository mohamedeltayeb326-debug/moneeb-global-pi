'use client';
import { useCallback, useEffect, useState } from 'react';
import { usePi } from '../../PiProvider';
import { useLang } from '../../LangProvider';
import { t } from '../../translations';

type Offer = {
  id: string; buy_request_id: string; supplier_uid: string; price_usd_per_ton: number; quantity_offered: number; delivery_duration: string; notes: string | null; status: string; created_at: string;
  buy_requests?: { product: string; quantity: number; unit: string; target_price_usd_per_ton: number | null } | null;
  accounts?: { pi_username: string } | null;
};

export default function AdminBuyOffersPage() {
  const { lang } = useLang();
  const tr = t[lang];
  const { token } = usePi();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const tk = token();
    if (!tk) return;
    setLoading(true);
    try {
      const r = await fetch('/api/admin/buy-offers', { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
      if (r.ok) setOffers((await r.json()).offers ?? []);
    } finally { setLoading(false); }
  }, [token]);

  useEffect(() => { void load(); }, [load]);

  const act = async (id: string, action: 'approve' | 'reject') => {
    const tk = token();
    if (!tk) return;
    const reason = action === 'reject' ? prompt('Reason (min 3 chars)') || '' : '';
    if (action === 'reject' && reason.trim().length < 3) return;
    await fetch(`/api/admin/buy-offers/${id}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
      body: JSON.stringify({ action, reason }),
    });
    void load();
  };

  if (loading) return <div className="container section center muted">…</div>;

  return (
    <div className="container section">
      <h2>{tr.buyOffersAdmin}</h2>
      <div className="tbl-wrap">
        {offers.map((o) => (
          <article key={o.id} className="br-card">
            <div className="br-kv"><span className="k">{tr.productLabel}</span><span className="v">{o.buy_requests?.product}</span></div>
            <div className="br-kv"><span className="k">{tr.targetPriceLabel}</span><span className="v">{o.buy_requests?.target_price_usd_per_ton ?? '—'}</span></div>
            <div className="br-kv"><span className="k">{tr.offerPriceLabel}</span><span className="v">{o.price_usd_per_ton} USD/ton</span></div>
            <div className="br-kv"><span className="k">{tr.quantityOfferedLabel}</span><span className="v">{o.quantity_offered}</span></div>
            <div className="br-kv"><span className="k">{tr.deliveryLabel}</span><span className="v">{o.delivery_duration}</span></div>
            <div className="br-kv"><span className="k">{tr.supplierUsernameLabel}</span><span className="v">@{o.accounts?.pi_username}</span></div>
            <div className="br-kv"><span className="k">{tr.statusLabel}</span><span className="v">{o.status}</span></div>
            {o.status === 'pending' && (
              <div className="cta-row">
                <button className="btn btn-gold" onClick={() => act(o.id, 'approve')}>{tr.approve}</button>
                <button className="btn btn-outline" onClick={() => act(o.id, 'reject')}>{tr.reject}</button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
