'use client';
import { useEffect, useRef, useState } from 'react';

const EXTS = ['jpg', 'jpeg', 'png', 'webp'];

// المحاولات: المسار المطلوب، ثم نفس الاسم بامتدادات أخرى، ثم الصورة البديلة
function candidates(src: string, fallback?: string) {
  const list = [src];
  const m = src.match(/^(.*)\.(\w+)$/);
  if (m) for (const e of EXTS) { const alt = `${m[1]}.${e}`; if (!list.includes(alt)) list.push(alt); }
  if (fallback) list.push(fallback);
  return list;
}

export default function CardImage({ src, alt, fallback }: { src: string; alt: string; fallback?: string }) {
  const [list] = useState(() => candidates(src, fallback));
  const [i, setI] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const handled = useRef('');
  const current = list[i];

  // ننتقل للمحاولة التالية مرة واحدة فقط لكل مسار، حتى لا تُتخطى محاولة إن وصل الحدثان معاً
  const next = () => {
    if (handled.current === current) return;
    handled.current = current;
    setI((n) => n + 1);
  };

  // الصور التي فشلت قبل اكتمال hydration لا يصلها onError، فنفحصها بعد كل تغيير للمحاولة.
  // (لا نستخدم loading="lazy" هنا: الصور الكسولة تُعطي قيمة complete مضللة)
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  if (i >= list.length) {
    return (
      <div className="img-ph" role="img" aria-label={alt}>
        <span>🌾</span>
        <small>{alt}</small>
      </div>
    );
  }

  return <img key={current} ref={ref} src={current} alt={alt} decoding="async" onError={next} />;
}
