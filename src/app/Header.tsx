'use client';
import { useState } from 'react';
import Link from 'next/link';
import { t, langs, type Lang } from './translations';
import { useLang } from './LangProvider';
import { usePi } from './PiProvider';
import { SANDBOX } from './products';
import { useAccount } from './AccountProvider';
import { useMt } from './market-i18n';

export default function Header() {
  const { lang, setLang } = useLang();
  const { user, ready, busy, signIn } = usePi();
  const { isAdmin } = useAccount();
  const m = useMt();
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const tr = t[lang];
  const close = () => setOpen(false);
  const isPiBrowser = typeof navigator !== 'undefined' && /PiBrowser/i.test(navigator.userAgent || '');


  const links: [string, string][] = [
    ['/', tr.home], ['/equipment', tr.equipment], ['/fertilizers', tr.fertilizers],
    ['/lands', tr.lands], ['/market', m.nav.market], ['/buy-requests', m.nav.buyRequests], ['/listings', tr.myListings], ['/account', m.nav.account],
  ];

  const onSignIn = async () => setHint(!(await signIn()));

  return (
    <header className="site-header no-print">
      <div className="container bar">
      <div className="brand-wrap">
        <Link href="/" className="brand" onClick={close}>
          <img src="/images/logo.png" alt="Sudan Agro" width={44} height={44} />
          <span>MONEEB GLOBAL<small>Sudan Agro</small></span>
        </Link>
        {SANDBOX && <span className="net-badge" title="Pi Testnet (sandbox)">TESTNET</span>}
      </div>

        <nav className={`nav ${open ? 'open' : ''}`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={close}>{label}</Link>
          ))}
          {isAdmin && <Link href="/admin" onClick={close}>{m.nav.admin}</Link>}
          <Link href="/order" className="btn btn-gold btn-sm" onClick={close}>{tr.order}</Link>
        </nav>

        <div className="tools">
          {user ? (
            <span className="pi-chip" title={tr.signedAs}>π @{user.username}</span>
          ) : (
            <>
              <button className="btn btn-pi btn-sm" onClick={onSignIn} disabled={!isPiBrowser || !ready || busy} title={isPiBrowser ? '' : tr.openPi}>π {tr.signIn}</button>
              {!isPiBrowser && <span className="pi-locked" style={{ marginInlineStart: 6, fontSize: 12, opacity: 0.85 }}>{tr.signInLocked}</span>}
            </>
          )}
          <select className="lang-select" aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {langs.map((l) => (<option key={l.id} value={l.id}>{l.label}</option>))}
          </select>
        </div>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
      {hint && !user && <div className="hint-bar">{tr.openPi}</div>}
    </header>
  );
}
