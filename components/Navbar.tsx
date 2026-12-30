import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LogoFull from './LogoFull';
import { whatsappDaPagina } from '../lib/mensagens';
import { normalizePath, pageHref } from '../lib/seo';
import { RoutePath } from '../types';

// Na página inicial o menu rola até a etapa; nas outras, abre a página completa do assunto.
const ITENS = [
  { nome: 'Serviços', etapa: 'servicos', pagina: RoutePath.Services },
  { nome: 'Quem sou', etapa: 'quem-sou', pagina: RoutePath.About },
  { nome: 'Na prática', etapa: 'na-pratica' },
  { nome: 'Avaliações', etapa: 'avaliacoes', pagina: RoutePath.Reviews },
  { nome: 'Como funciona', etapa: 'como-funciona', pagina: RoutePath.HowItWorks },
  { nome: 'Blog', etapa: 'blog', pagina: RoutePath.Blog },
  { nome: 'Contato', etapa: 'contato', pagina: RoutePath.Contact },
];

const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [etapa, setEtapa] = useState('');
  const rota = normalizePath(pathname);
  const inicio = rota === '/';

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 30);
    const aoMudar = (e: Event) => setEtapa((e as CustomEvent<string>).detail);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('etapa', aoMudar);
    return () => {
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('etapa', aoMudar);
    };
  }, []);

  useEffect(() => setAberto(false), [pathname]);

  const rolarAte = (e: React.MouseEvent, id: string, atual = false) => {
    // Já está na página do item: só fecha o menu e volta ao topo.
    if (atual && !inicio) {
      setAberto(false);
      window.scrollTo({ top: 0 });
      return;
    }
    if (!inicio || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const alvo = document.getElementById(id);
    if (!alvo) return;
    e.preventDefault();
    setAberto(false);
    alvo.scrollIntoView();
  };

  return (
    <header className={`topo${rolou ? ' on' : ''}${aberto ? ' ab' : ''}`}>
      <Link className="logo" to="/" aria-label="Jessica Rosa, fisioterapeuta, início" onClick={(e) => rolarAte(e, 'inicio')}>
        <LogoFull />
      </Link>
      <button className="mb" type="button" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
        <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d={aberto ? 'M5 5l16 16M21 5L5 21' : 'M3 9h20M3 17h20'} />
        </svg>
      </button>
      <nav className={`menu${aberto ? ' on' : ''}`} aria-label="Menu principal">
        {ITENS.map((i) => {
          const atual = inicio ? etapa === i.etapa : !!i.pagina && (rota === i.pagina || rota.startsWith(`${i.pagina}/`));
          return (
            <Link
              key={i.etapa}
              to={i.pagina ? pageHref(i.pagina) : `/#${i.etapa}`}
              className={atual ? 'at' : undefined}
              aria-current={atual ? (inicio ? 'true' : 'page') : undefined}
              onClick={(e) => rolarAte(e, i.etapa, !!i.pagina && rota === i.pagina)}
            >
              {i.nome}
            </Link>
          );
        })}
        <a className="ag" href={whatsappDaPagina(pathname)} target="_blank" rel="noopener noreferrer">Agendar avaliação</a>
      </nav>
    </header>
  );
};

export default Navbar;
