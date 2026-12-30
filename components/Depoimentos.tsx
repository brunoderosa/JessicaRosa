import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import { pageHref } from '../lib/seo';
import { GOOGLE_REVIEWS } from '../pages/Reviews';
import { RoutePath } from '../types';

const ORDEM = [4, 1, 0, 2, 3, 5];
const NOTA = '/images/nota-5-google-3d.webp';
// Pedaço da imagem que mostra cada estrela (esquerda e direita, em % da largura).
const ESTRELAS = [[0, 19.7], [19.4, 38.6], [38.2, 58], [58, 78.2], [78.2, 100]];
const VELOCIDADE = 26; // px por segundo

const Cartao: React.FC<{ n: number; copia?: boolean }> = ({ n, copia }) => {
  const r = GOOGLE_REVIEWS[n];
  return (
    <li aria-hidden={copia || undefined}>
      <span className="est" aria-hidden="true">★★★★★</span>
      <span>{r.text}</span>
      <small>{r.name}<em>avaliação no Google</em></small>
    </li>
  );
};

/** Avaliações da página inicial: nota em 3D e uma fileira que desliza devagar e pausa quando a pessoa interage. */
const Depoimentos: React.FC = () => {
  const secao = useRef<HTMLElement>(null);
  const fila = useRef<HTMLUListElement>(null);
  const [animada, setAnimada] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAnimada(true);
    const olho = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return;
      secao.current?.classList.add('acesa');
      olho.disconnect();
    }, { threshold: 0.35 });
    if (secao.current) olho.observe(secao.current.querySelector('.n5')!);
    return () => olho.disconnect();
  }, []);

  useEffect(() => {
    const el = fila.current;
    if (!el || !animada) return;
    let quadro = 0;
    let antes = 0;
    let pos = el.scrollLeft;
    let segura = false;
    let espera = 0;
    const andar = (t: number) => {
      const dt = Math.min(50, t - antes);
      antes = t;
      if (segura || t < espera || Math.abs(el.scrollLeft - pos) > 3) {
        pos = el.scrollLeft;
      } else {
        pos += (VELOCIDADE * dt) / 1000;
        el.scrollLeft = pos;
      }
      // A segunda metade é uma cópia: ao chegar nela, volta ao começo sem a pessoa perceber.
      const metade = (el.children[ORDEM.length] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
      if (!segura && pos >= metade) {
        pos -= metade;
        el.scrollLeft = pos;
      }
      quadro = requestAnimationFrame(andar);
    };
    const fim = new AbortController();
    const op = { signal: fim.signal, passive: true };
    const pausar = () => { segura = true; };
    const seguir = () => { segura = false; espera = performance.now() + 2500; };
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pausar(); }, op);
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') seguir(); }, op);
    el.addEventListener('touchstart', pausar, op);
    el.addEventListener('touchend', seguir, op);
    el.addEventListener('touchcancel', seguir, op);
    // Só no foco pelo teclado: um clique ou toque também foca, e a fileira ficaria parada.
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) pausar(); }, op);
    el.addEventListener('blur', seguir, op);
    // Só anda enquanto a fileira está na tela.
    const olho = new IntersectionObserver((e) => {
      cancelAnimationFrame(quadro);
      if (e[e.length - 1].isIntersecting) {
        antes = performance.now();
        quadro = requestAnimationFrame(andar);
      }
    });
    olho.observe(el);
    return () => {
      fim.abort();
      olho.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [animada]);

  return (
    <section className="aval" id="avaliacoes" ref={secao}>
      <div className="avt r">
        <div className="n5">
          <img className="num" src={NOTA} width={536} height={400} loading="lazy" decoding="async" alt="Nota 5,0 no Google, com cinco estrelas" />
          {ESTRELAS.map(([a, b], i) => (
            <img key={a} className="es" src={NOTA} width={536} height={400} loading="lazy" decoding="async" alt="" style={{ '--i': i, clipPath: `inset(66% ${100 - b}% 0 ${a}%)`, transformOrigin: `${(a + b) / 2}% 83%` } as React.CSSProperties} />
          ))}
        </div>
        <div>
          <h2>O que dizem <em>os pacientes</em></h2>
          <p>Mais de 50 avaliações no Google, escritas pelos próprios pacientes.</p>
        </div>
      </div>
      <ul className="fila" ref={fila} tabIndex={0} aria-label="Avaliações do Google">
        {ORDEM.map((n) => <Cartao key={n} n={n} />)}
        {animada && ORDEM.map((n) => <Cartao key={`c${n}`} n={n} copia />)}
      </ul>
      <div className="acao">
        <a className="gg" href={CONTACT_INFO.googleMapsReviewUrl} target="_blank" rel="noopener noreferrer">Ler todas no Google</a>
        <Link className="lnk" to={pageHref(RoutePath.Reviews)}>Ver a página de avaliações</Link>
      </div>
    </section>
  );
};

export default Depoimentos;
