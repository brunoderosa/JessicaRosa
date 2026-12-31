import React from 'react';
import { Link } from 'react-router-dom';
import { IconeMarca, Marca } from './Icones';
import LogoFull from './LogoFull';
import { PERFIS } from './Redes';
import { CONTACT_INFO } from '../constants';
import { NEIGHBORHOOD_LANDINGS } from '../lib/landing';
import { pageHref } from '../lib/seo';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';

const NAVEGACAO = [
  { nome: 'Início', para: RoutePath.Home },
  { nome: 'Sobre mim', para: RoutePath.About },
  { nome: 'Serviços', para: RoutePath.Services },
  { nome: 'Como funciona', para: RoutePath.HowItWorks },
  { nome: 'Reembolso do plano', para: RoutePath.Refund },
  { nome: 'Avaliações', para: RoutePath.Reviews },
  { nome: 'Blog', para: RoutePath.Blog },
  { nome: 'Contato', para: RoutePath.Contact },
];

const ESPECIALIDADES = [
  { nome: 'Fisioterapia domiciliar', para: '/fisioterapia-domiciliar/' },
  { nome: 'Fisioterapia ortopédica', para: '/servicos/#ortopedica' },
  { nome: 'Fisioterapia pós-operatória', para: '/fisioterapia-pos-operatoria/' },
  { nome: 'Fisioterapia para idosos', para: '/fisioterapia-para-idosos/' },
  { nome: 'Mat Pilates em casa', para: '/pilates-em-casa/' },
  { nome: 'Drenagem linfática', para: '/drenagem-linfatica/' },
  { nome: 'Massagem relaxante', para: '/servicos/#massagem' },
];

const REDES: { nome: string; marca: Marca; href: string }[] = [{ nome: 'WhatsApp', marca: 'whatsapp', href: whatsappLink() }, ...PERFIS];

const Footer: React.FC = () => (
  <footer className="rodape">
    <div className="fm">
      <Link className="logo" to="/" aria-label="Jessica Rosa, fisioterapeuta, início"><LogoFull /></Link>
      <p>Fisioterapia, Mat Pilates e terapias manuais no conforto da sua casa.</p>
      <p>Jessica Rosa, {CONTACT_INFO.crefito}</p>
      <div className="redes">
        {REDES.map((r) => (
          <a key={r.nome} href={r.href} aria-label={r.nome} target="_blank" rel="noopener noreferrer"><IconeMarca nome={r.marca} /></a>
        ))}
      </div>
    </div>
    <div>
      <p className="tit">Navegação</p>
      <ul>{NAVEGACAO.map((l) => <li key={l.para}><Link to={pageHref(l.para)}>{l.nome}</Link></li>)}</ul>
    </div>
    <div>
      <p className="tit">Especialidades</p>
      <ul>{ESPECIALIDADES.map((l) => <li key={l.para}><Link to={l.para}>{l.nome}</Link></li>)}</ul>
    </div>
    <div>
      <p className="tit">Atendimento</p>
      <ul>
        <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp (11) 99250-1384</a></li>
        <li><a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></li>
        <li className="tx">Segunda a sexta, das 7h às 20h<br />Sábado, das 7h às 12h</li>
        <li className="tx">{CONTACT_INFO.location}</li>
      </ul>
    </div>
    <div className="fb">
      <p className="tit">Atendo em casa</p>
      <ul>{NEIGHBORHOOD_LANDINGS.map((p) => <li key={p.path}><Link to={`${p.path}/`}>{p.label}</Link></li>)}</ul>
    </div>
    <div className="fd">
      <p>© {new Date().getFullYear()} Jessica Rosa. Todos os direitos reservados.</p>
      <Link to={pageHref(RoutePath.Privacy)}>Privacidade e cookies</Link>
    </div>
  </footer>
);

export default Footer;
