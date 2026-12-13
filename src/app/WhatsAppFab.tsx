'use client';
import { t } from './translations';
import { useLang } from './LangProvider';
import { WHATSAPP_NUMBER } from './products';

export default function WhatsAppFab() {
  const { lang } = useLang();
  return (
    <a className="fab no-print" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label={t[lang].contactWa}>
      💬
    </a>
  );
}
