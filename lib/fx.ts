import { useEffect, type RefObject } from 'react';

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Efeitos ligados à rolagem: cada elemento com data-fx recebe a variável CSS --p,
 * que vai de 0 (entrou na tela) a 1 (passou do meio). Sem JavaScript o CSS usa --p = 1.
 */
export const useScrollFx = () => {
  useEffect(() => {
    if (reduced()) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-fx]'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // lê tudo antes de escrever, para não forçar novo cálculo de layout a cada elemento
      const values = els.map((el) => {
        const r = el.getBoundingClientRect();
        const start = vh * 0.88;
        const end = vh * 0.5;
        return Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
      });
      els.forEach((el, i) => el.style.setProperty('--p', values[i].toFixed(3)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
};

/** Profundidade no topo: o fundo se move um pouco com o mouse (só em computador). */
export const usePointerDepth = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
    };
  }, [ref]);
};
