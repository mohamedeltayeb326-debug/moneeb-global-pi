'use client';
import Link from 'next/link';
import { t } from './translations';
import { useLang } from './LangProvider';

export default function NotFound() {
  const { lang } = useLang();
  const tr = t[lang];
  return (
    <div className="container narrow section center">
      <h1 style={{ fontSize: 64, margin: 0, color: 'var(--g700)' }}>404</h1>
      <h2>{tr.nfT}</h2>
      <p className="muted">{tr.nfD}</p>
      <Link href="/" className="btn btn-primary">{tr.home}</Link>
    </div>
  );
}
