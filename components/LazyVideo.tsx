import React, { useEffect, useRef } from 'react';

// Vídeo curto, sem som e em loop. A capa e o vídeo só baixam quando chegam perto da tela.
const LazyVideo: React.FC<{ src: string; poster: string; label: string; width?: number; height?: number }> = ({
  src,
  poster,
  label,
  width = 404,
  height = 720,
}) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window)) {
      v.poster = poster;
      v.src = src;
      return;
    }
    const capa = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      v.poster = poster;
      capa.disconnect();
    }, { rootMargin: '900px' });
    capa.observe(v);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!v.src) v.src = src;
        if (reduce) v.controls = true;
        else v.play().catch(() => {});
      } else {
        v.pause();
      }
    }, { rootMargin: '60px' });
    io.observe(v);
    return () => {
      capa.disconnect();
      io.disconnect();
    };
  }, [src, poster]);

  return <video ref={ref} muted loop playsInline preload="none" aria-label={label} width={width} height={height} />;
};

export default LazyVideo;
