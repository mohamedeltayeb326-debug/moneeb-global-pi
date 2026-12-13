'use client';
import { useState } from 'react';

// صورة بطاقة مع: صورة بديلة إن فشلت الأساسية، ثم مربع بديل أنيق إن فشلتا (بدل أيقونة الصورة المكسورة)
export default function CardImage({ src, alt, fallback }: { src: string; alt: string; fallback?: string }) {
  const [current, setCurrent] = useState(src);
  const [failed, setFailed] = useState(false);

  const onFail = () => {
    if (fallback && current !== fallback) setCurrent(fallback);
    else setFailed(true);
  };

  if (failed) {
    return (
      <div className="img-ph" role="img" aria-label={alt}>
        <span>🌾</span>
        <small>{alt}</small>
      </div>
    );
  }

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      onError={onFail}
      // الصور التي فشلت قبل اكتمال hydration لا يصلها onError
      ref={(el) => { if (el && el.complete && el.naturalWidth === 0) onFail(); }}
    />
  );
}
