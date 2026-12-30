import { useEffect } from 'react';

/**
 * Efeitos discretos do Início. Cada um só funciona se a página tiver a classe dele no <html>:
 * fx-foto, fx-cards, fx-numeros, fx-rosa e fx-zap (os dois últimos são só CSS, em index.css).
 */
const root = () => document.documentElement;
const on = (name: string) => root().classList.contains(`fx-${name}`);

export const useEffects = () => {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    // Foto do topo: aproxima e desliza de leve ao rolar. Parada no topo, fica igual à original.
    const photo = document.querySelector<HTMLElement>('[data-fx-foto]');
    let frame = 0;
    const move = () => {
      frame = 0;
      if (!photo) return;
      const p = on('foto') ? Math.min(1, Math.max(0, window.scrollY / 700)) : 0;
      photo.style.setProperty('--fp', p.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(move); };

    // Cards: inclinam de leve na direção do mouse.
    let card: HTMLElement | null = null;
    const release = () => {
      card?.style.removeProperty('--rx');
      card?.style.removeProperty('--ry');
      card?.classList.remove('is-tilting');
      card = null;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const next = on('cards') ? (e.target as Element).closest?.<HTMLElement>('.card-lift') ?? null : null;
      if (next !== card) release();
      if (!next) return;
      card = next;
      const r = next.getBoundingClientRect();
      next.classList.add('is-tilting');
      next.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2)}deg`);
      next.style.setProperty('--rx', `${((0.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2)}deg`);
    };

    // Números: contam de zero até o valor quando aparecem na tela.
    const numbers = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
    const running = new Map<HTMLElement, number>();
    const show = (el: HTMLElement, value: number) => {
      const decimals = Number(el.dataset.decimals ?? 0);
      el.textContent = value.toFixed(decimals).replace('.', ',');
    };
    const finish = (el: HTMLElement) => {
      cancelAnimationFrame(running.get(el) ?? 0);
      running.delete(el);
      show(el, Number(el.dataset.count));
    };
    const count = (el: HTMLElement) => {
      cancelAnimationFrame(running.get(el) ?? 0);
      const target = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, now - start) / 1500);
        show(el, target * (1 - (1 - t) ** 3));
        if (t < 1) running.set(el, requestAnimationFrame(tick));
        else finish(el);
      };
      tick(start);
    };
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => entries.forEach((e) => {
          if (!e.isIntersecting || !on('numeros')) return;
          io?.unobserve(e.target);
          count(e.target as HTMLElement);
        }), { threshold: 0.6 })
      : null;
    const watch = () => numbers.forEach((el) => { finish(el); io?.unobserve(el); io?.observe(el); });
    watch();

    // Ligar ou desligar um efeito vale na hora
    const classes = new MutationObserver(() => { move(); release(); watch(); });
    classes.observe(root(), { attributes: true, attributeFilter: ['class'] });

    move();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('pointerleave', release);
    return () => {
      cancelAnimationFrame(frame);
      running.forEach((id) => cancelAnimationFrame(id));
      io?.disconnect();
      classes.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onPointer);
      document.removeEventListener('pointerleave', release);
    };
  }, []);
};
