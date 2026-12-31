'use client';
import Link from 'next/link';
import { t } from './translations';
import { PRICE_PI, SANDBOX, crops, formatPi, usdPerTon } from './products';
import { useLang } from './LangProvider';
import CardImage from './CardImage';
import Ticker from './Ticker';

export default function Home() {
  const { lang } = useLang();
  const tr = t[lang];
  const faq = [[tr.q1, tr.a1], [tr.q2, tr.a2], [tr.q3, tr.a3], [tr.q4, tr.a4]];
  const steps = [[tr.s1t, tr.s1d], [tr.s2t, tr.s2d], [tr.s3t, tr.s3d], [tr.s4t, tr.s4d]];

  return (
    <>
      <Ticker />
      <section className="hero">
        <div className="container">
          <span className="badge">π {tr.heroBadge}</span>
          <h1>{tr.heroTitle}</h1>
          <p className="lead">{tr.heroSub}</p>
          <div className="cta-row">
            <Link href="/order" className="btn btn-gold">{tr.orderNowBtn}</Link>
            <Link href="/track" className="btn btn-ghost">{tr.trackBtn}</Link>
          </div>
          <div className="chips">
            <span className="chip">{tr.f1}</span><span className="chip">{tr.f2}</span><span className="chip">{tr.f3}</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">{tr.mainCrops}</h2>
        <div className="grid">
          {crops.map((c) => (
            <div key={c.id} className="card">
              <div className="card-img"><CardImage src={c.img} alt={tr[c.nameKey]} /></div>
              <div className="card-body">
                <h3>{tr[c.nameKey]}</h3>
                <div className="card-foot">
                  <span className="price">{PRICE_PI[c.id] != null ? <>{formatPi(PRICE_PI[c.id])} <small>{tr.ton}</small></> : <small>{tr.quoteHint}</small>}</span>
                  {usdPerTon(c.id) != null && <span className="small muted" style={{ display: 'block', marginTop: 2 }}>{tr.usdIndicative.replace('${usd}', String(usdPerTon(c.id)))}</span>}
                  <Link href={`/order?product=${c.id}`} className="btn btn-primary btn-sm">{tr.order}</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="center muted small" style={{ marginTop: 14 }}>{tr.priceNote}</p>
        {SANDBOX && <p className="center small sandbox" style={{ maxWidth: 480, margin: '8px auto 0' }}>{tr.sandboxNote}</p>}
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="section-title">{tr.howTitle}</h2>
          <div className="steps">
            {steps.map(([title, desc], i) => (
              <div key={i} className="step">
                <div className="step-num">{i + 1}</div>
                <h3>{title}</h3>
                <p className="muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="pi-banner">
          <h2>π {tr.piTitle}</h2>
          <p>{tr.piDesc}</p>
          <p className="small">🔒 {tr.piNote}</p>
        </div>
      </section>

      <section className="section container narrow faq">
        <h2 className="section-title">{tr.faqT}</h2>
        {faq.map(([q, a], i) => (
          <details key={i}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>
    </>
  );
}
