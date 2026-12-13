'use client';
import { privacy } from '../privacy';
import { useLang } from '../LangProvider';

export default function PrivacyPage() {
  const { lang } = useLang();
  const p = privacy[lang === 'ar' ? 'ar' : 'en'];
  return (
    <div className="container narrow section prose">
      <h1 style={{ color: 'var(--g800)' }}>{p.title}</h1>
      <p className="muted small">{p.updated}</p>
      {p.sections.map((s) => (
        <section key={s.h}><h2>{s.h}</h2><p>{s.p}</p></section>
      ))}
    </div>
  );
}
