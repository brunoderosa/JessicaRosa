import React from 'react';

interface FotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Largura que a foto ocupa na tela, para o navegador escolher o arquivo mais leve. */
  sizes?: string;
  /** Primeira foto da página: carrega já, com prioridade. */
  principal?: boolean;
  /** Usa só a versão pequena (cartões). */
  pequena?: boolean;
}

// Cada foto tem uma versão menor ao lado: "-1000.webp" nas capas do blog, "-800.webp" nas outras.
const Foto: React.FC<FotoProps> = ({ src, alt, width, height, sizes = '(max-width: 900px) 92vw, 600px', principal, pequena }) => {
  const menor = src.includes('/blog-') ? 1000 : 800;
  const srcMenor = src.replace(/\.webp$/, `-${menor}.webp`);
  return (
    <img
      {...(pequena ? { src: srcMenor } : { src, srcSet: `${srcMenor} ${menor}w, ${src} ${width}w`, sizes })}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      {...(principal ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
    />
  );
};

export default Foto;
