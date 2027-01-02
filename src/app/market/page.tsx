'use client';
import { useEffect, useState } from 'react';
import { useLang } from '../LangProvider';
import { useMt } from '../market-i18n';
import { translateRegion, translateQuality, translatePackaging } from '../marketData';
import { crops, formatPi } from '../products';
import { cropIds, nameOf } from '../productNames';
import CardImage from '../CardImage';

type Listing = {
  id: string; crop: string; title: string | null; region: string; quantity: number; unit: 'ton' | 'kg';
  minOrder: number | null; qualitySpecs: string | null; moisturePurity: string | null; packaging: string | null;
  indicativePricePi: number | null; availability: 'available' | 'limited' | 'sold_out';
  supplier: { country: string; identityVerified: boolean; qualityVerified: boolean; qualityRef: string | null };
};

const cropImage = (id: string) => crops.find((c) => c.id === id)?.img ?? `/images/${id}.jpg`;

// "6% · 98%" → { moisture: '6', purity: '98' } | رفض التوقف: null → تُعرض كنص حر
const moistureSplit = (v: string | null | undefined): { moisture: string; purity: string } | null => {
  if (!v) return null;
  const m = v.match(/^\s*(\d+(?:[.,]\d+)?)\s*%\s*[·•]\s*(\d+(?:[.,]\d+)?)\s*%\s*$/);
  if (!m) return null;
  return { moisture: m[1].replace(',', '.'), purity: m[2].replace(',', '.') };
};

export default function MarketPage() {
  const { lang } = useLang();
  const m = useMt().mk;
  const [crop, setCrop] = useState('');
  const [region, setRegion] = useState('');
  const [list, setList] = useState<Listing[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setState('loading');
      try {
        const qs = new URLSearchParams();
        if (crop) qs.set('crop', crop);
        if (region.trim()) qs.set('region', region.trim());
        const r = await fetch(`/api/market?${qs}`);
        if (cancelled) return;
        if (!r.ok) { setState('error'); return; }
        setList(((await r.json()).listings as Listing[]) ?? []);
        setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    }, 250);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [crop, region]);

  const unitLabel = (u: string) => (u === 'kg' ? m.kg : m.ton);

  return (
    <div className="container section">
      <div className="page-head"><h1>{m.title}</h1><p className="muted">{m.sub}</p></div>

      <div className="checks" style={{ justifyContent: 'center', marginBottom: 12 }}>
        <button type="button" className={`check ${crop === '' ? 'on' : ''}`} onClick={() => setCrop('')}>{m.allCrops}</button>
        {cropIds.map((id) => (<button type="button" key={id} className={`check ${crop === id ? 'on' : ''}`} onClick={() => setCrop(id)}>{nameOf(id, lang)}</button>))}
      </div>
      <div className="center" style={{ marginBottom: 20 }}>
        <input className="mini-input" style={{ width: 'min(360px, 100%)', padding: 10 }} value={region} onChange={(e) => setRegion(e.target.value)} placeholder={m.regionPh} aria-label={m.regionPh} />
      </div>

      {state === 'loading' && <p className="center muted">{m.loading}</p>}
      {state === 'error' && <p className="center">{m.loadErr}</p>}
      {state === 'ready' && list.length === 0 && <p className="center muted">{crop ? m.emptyCrop : m.empty}</p>}

      <div className="grid">
        {state === 'ready' && list.map((l) => (
          <div key={l.id} className="card">
            <div className="card-img"><CardImage src={cropImage(l.crop)} alt={nameOf(l.crop, lang)} /></div>
            <div className="card-body">
              <h3>{l.title || nameOf(l.crop, lang)}</h3>
              <p className="muted small" style={{ margin: 0 }}>{m.illustrative}</p>
              <p style={{ margin: '4px 0' }}>
                <span className={`pill ${l.availability === 'sold_out' ? 'pill-bad' : l.availability === 'limited' ? 'pill-gold' : 'pill-ok'}`}>{m.avail[l.availability]}</span>
              </p>
              <p style={{ margin: '4px 0' }}>
                {l.supplier.identityVerified && <span className="pill pill-ok">✓ {m.verifiedId}</span>}{' '}
                {l.supplier.qualityVerified && <span className="pill pill-gold">★ {m.verifiedQ}{l.supplier.qualityRef ? ` (${l.supplier.qualityRef})` : ''}</span>}
                {l.supplier.identityVerified && <span className="pill" style={{ fontSize: 11, fontWeight: 600 }} title={m.identityNote}>{m.identityNote}</span>}
              </p>
              <p className="small" style={{ margin: 0 }}><b>{m.region}:</b> {translateRegion(l.region, lang) || l.supplier.country}</p>
              <p className="small" style={{ margin: 0 }}><b>{m.qty}:</b> {l.quantity} {unitLabel(l.unit)}{l.minOrder ? ` · ${m.minOrder}: ${l.minOrder} ${unitLabel(l.unit)}` : ''}</p>
              {l.packaging && <p className="small" style={{ margin: 0 }}><b>{m.packaging}:</b> {translatePackaging(l.packaging, lang)}</p>}
              {l.supplier.qualityVerified && l.qualitySpecs && <p className="small" style={{ margin: 0 }}><b>{m.quality}:</b> {translateQuality(l.qualitySpecs, lang)}</p>}
              {l.supplier.qualityVerified && l.moisturePurity && (() => {
                const parts = moistureSplit(l.moisturePurity);
                return parts
                  ? (<><p className="small" style={{ margin: 0 }}><b>{m.moisture}:</b> {parts.moisture}%</p><p className="small" style={{ margin: 0 }}><b>{m.purity}:</b> {parts.purity}%</p></>)
                  : <p className="small" style={{ margin: 0 }}><b>{m.moisture}:</b> {l.moisturePurity}</p>;
              })() }
              <div className="card-foot">
                <span className="price">{l.indicativePricePi != null ? <>{formatPi(l.indicativePricePi)} <small style={{ whiteSpace: 'nowrap' }}>{m.per} {unitLabel(l.unit)} · {m.indicative}</small></> : <small>{m.noPrice}</small>}</span>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => window.location.href = `/order?product=${l.crop}`}>
                  {l.indicativePricePi != null ? m.request : m.requestQuote}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
