import React, { useEffect, useRef } from 'react';

// Vídeo curto, sem som e em loop. Só baixa quando aparece na tela.
const LazyVideo: React.FC<{ src: string; poster: string; label: string }> = ({ src, poster, label }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window)) {
      v.src = src;
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!v.src) v.src = src;
        if (!reduce) v.play().catch(() => {});
      } else {
        v.pause();
      }
    }, { rootMargin: '200px' });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      width={404}
      height={720}
      className="w-full h-full object-cover"
    />
  );
};

export default LazyVideo;
