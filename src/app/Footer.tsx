'use client';
import Link from 'next/link';
import { t } from './translations';
import { useLang } from './LangProvider';
import { WHATSAPP_NUMBER } from './products';

export default function Footer() {
  const { lang } = useLang();
  const tr = t[lang];
  return (
    <footer className="site-footer no-print">
      <div className="container foot">
        <div>
          <strong>MONEEB GLOBAL – Sudan Agro</strong>
          <p>{tr.footTag}</p>
          <p className="small">{tr.footDisc}</p>
        </div>
        <div className="foot-links">
          <Link href="/order">{tr.order}</Link>
          <Link href="/track">{tr.trackShip}</Link>
          <Link href="/privacy">{tr.privacy}</Link>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
      <div className="container small copy">{tr.footRights.replace('{y}', String(new Date().getFullYear()))}</div>
    </footer>
  );
}
