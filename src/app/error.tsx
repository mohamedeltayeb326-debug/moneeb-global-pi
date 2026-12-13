'use client';
import { t } from './translations';
import { useLang } from './LangProvider';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { lang } = useLang();
  const tr = t[lang];
  return (
    <div className="container narrow section center">
      <h2>{tr.errT}</h2>
      <p className="muted">{tr.errD}</p>
      <button className="btn btn-primary" onClick={reset}>{tr.retry}</button>
    </div>
  );
}
