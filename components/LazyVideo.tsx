import React, { useEffect, useRef } from 'react';

// Vídeo curto, sem som e em loop. Só baixa quando aparece na tela.
const LazyVideo: React.FC<{ src: string; poster: string; label: string; width?: number; height?: number; lazyPoster?: boolean }> = ({
  src,
  poster,
  label,
  width = 404,
  height = 720,
  lazyPoster = false,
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
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!v.poster) v.poster = poster;
        if (!v.src) v.src = src;
        if (!reduce) v.play().catch(() => {});
      } else {
        v.pause();
      }
    }, { rootMargin: '200px' });
    io.observe(v);
    return () => io.disconnect();
  }, [src, poster]);

  return (
    <video
      ref={ref}
      poster={lazyPoster ? undefined : poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      width={width}
      height={height}
      className="w-full h-full object-cover"
    />
  );
};

export default LazyVideo;
