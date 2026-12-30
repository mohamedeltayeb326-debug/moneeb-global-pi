'use client';
import { terms } from '../terms';
import { useLang } from '../LangProvider';

export default function TermsPage() {
  const { lang } = useLang();
  const t = terms[lang === 'ar' ? 'ar' : 'en'];
  return (
    <div className="container narrow section prose">
      <h1 style={{ color: 'var(--g800)' }}>{t.title}</h1>
      <p className="muted small">{t.updated}</p>
      {t.sections.map((s) => (
        <section key={s.h}><h2>{s.h}</h2><p>{s.p}</p></section>
      ))}
    </div>
  );
}