'use client';
import { useState } from 'react';
import { useLang } from './LangProvider';
import { prices, changePercent, type PriceItem } from './prices';

const ticker: Record<string, { label: string; updated: string }> = {
  ar: { label: 'أسعار استرشادية / Indicative prices', updated: 'آخر تحديث' },
  en: { label: 'Indicative prices', updated: 'Last updated' },
  tr: { label: 'Gösterge niteliğinde fiyatlar', updated: 'Son güncelleme' },
  zh: { label: '仅供参考价格', updated: '最后更新' },
  fr: { label: 'Prix indicatifs', updated: 'Dernière mise à jour' },
};

const fmt = (n: number) => n.toLocaleString('en-US');

function Item({ item, lang }: { item: PriceItem; lang: 'ar' | 'en' }) {
  const pct = changePercent(item.price, item.prevPrice);
  const up = pct !== null && pct > 0;
  const down = pct !== null && pct < 0;
  const arrow = pct === null || pct === 0 ? '—' : up ? '▲' : '▼';
  const pctText = pct === null || pct === 0 ? '' : ` ${Math.abs(pct).toFixed(2)}%`;

  return (
    <span className="ticker-item">
      <span className="ticker-name">{item.name[lang]}</span>
      <span className="ticker-price">
        {fmt(item.price)} {item.currency}
      </span>
      <span className="ticker-unit">{item.unit[lang]}</span>
      <span className="ticker-market">• {item.market}</span>
      <span className={`ticker-change ${up ? 'up' : down ? 'down' : 'flat'}`}>
        {arrow}
        {pctText}
      </span>
    </span>
  );
}

export default function Ticker() {
  const { lang } = useLang();
  const t = ticker[lang];
  const isAr = lang === 'ar';
  const langKey = isAr ? 'ar' : 'en';
  const [paused, setPaused] = useState(false);
  const latest = prices.reduce((max, p) => (p.updatedAt > max ? p.updatedAt : max), prices[0].updatedAt);

  return (
    <div
      className={`ticker${paused ? ' is-paused' : ''}`}
      dir={isAr ? 'rtl' : 'ltr'}
      data-dir={isAr ? 'rtl' : 'ltr'}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="ticker-label">{t.label}</span>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {prices.map((item) => (
                <Item key={`${copy}-${item.updatedAt}-${item.price}`} item={item} lang={langKey} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <span className="ticker-date">
        {t.updated}: {latest}
      </span>
    </div>
  );
}
