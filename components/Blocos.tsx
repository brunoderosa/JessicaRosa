import React from 'react';
import { Link } from 'react-router-dom';
import { IconeMarca, Mais, Recibo, Seta } from './Icones';
import { pageHref } from '../lib/seo';
import { RoutePath } from '../types';

/** Título com a segunda parte em itálico rosé, sem mudar o texto. */
export const Realce: React.FC<{ texto: string }> = ({ texto }) => {
  const m =
    texto.match(/^(.*?:)(\s.+)$/) ?? texto.match(/^(.*?,)(\s.+)$/) ?? texto.match(/^(.*? em casa)(\s.+)$/) ?? texto.match(/^(.*?)(\s(?:na|no|em)\s.+)$/);
  return m ? <>{m[1]}<em>{m[2]}</em></> : <>{texto}</>;
};

export const Trilha: React.FC<{ itens: { nome: string; para?: string }[] }> = ({ itens }) => (
  <nav aria-label="Você está em" className="trilha">
    {itens.map((i, n) => (
      <React.Fragment key={i.nome}>
        {n > 0 && <span aria-hidden="true">/</span>}
        {i.para ? <Link to={i.para}>{i.nome}</Link> : <span className="aqui">{i.nome}</span>}
      </React.Fragment>
    ))}
  </nav>
);

export const BotaoWhats: React.FC<{ href: string; id?: string; children: React.ReactNode }> = ({ href, id, children }) => (
  <a className="btn" id={id} href={href} target="_blank" rel="noopener noreferrer">
    <IconeMarca nome="whatsapp" />
    {children}
  </a>
);

export const Perguntas: React.FC<{ itens: { q: string; a: string }[] }> = ({ itens }) => (
  <div>
    {itens.map((i) => (
      <details key={i.q}>
        <summary>{i.q}<Mais /></summary>
        <p>{i.a}</p>
      </details>
    ))}
  </div>
);

/** Destaque do recibo para reembolso do plano de saúde. */
export const Reembolso: React.FC = () => (
  <aside className="reemb">
    <span className="ic"><Recibo /></span>
    <div>
      <h3>Seu plano reembolsa fisioterapia?</h3>
      <p>O atendimento é particular, e você recebe recibo para pedir o reembolso, de acordo com as regras do seu plano.</p>
      <div className="txtlinks"><Link to={pageHref(RoutePath.Refund)}>Veja como pedir <Seta /></Link></div>
    </div>
  </aside>
);

export const Chamada: React.FC<{ titulo: React.ReactNode; texto: React.ReactNode; href: string; botao: string }> = ({ titulo, texto, href, botao }) => (
  <div className="cta r">
    <div>
      <p className="ctat">{titulo}</p>
      <p>{texto}</p>
    </div>
    <BotaoWhats href={href}>{botao}</BotaoWhats>
  </div>
);

export const Etiquetas: React.FC<{ rotulo: string; links: { nome: string; para: string }[] }> = ({ rotulo, links }) => (
  <nav aria-label={rotulo} className="veja">
    <span>{rotulo}</span>
    <ul className="bai">
      {links.map((l) => (
        <li key={l.para}><Link to={l.para}>{l.nome}</Link></li>
      ))}
    </ul>
  </nav>
);

export const LinhaLink: React.FC<{ para: string; children: React.ReactNode }> = ({ para, children }) => (
  <Link className="lin" to={para}>{children}<Seta /></Link>
);
