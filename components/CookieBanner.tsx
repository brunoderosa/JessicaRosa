import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCookieChoice, setCookieChoice } from '../lib/analytics';
import { RoutePath } from '../types';

// Aviso de cookies (LGPD). Só aparece no navegador, depois que a página carrega.
const CookieBanner: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(getCookieChoice() === null);
    const reopen = () => setOpen(getCookieChoice() === null);
    window.addEventListener('cookies-escolha', reopen);
    return () => window.removeEventListener('cookies-escolha', reopen);
  }, []);

  if (!open) return null;

  return (
    <div role="dialog" aria-live="polite" aria-label="Aviso de cookies" className="cookie-banner">
      <p className="text-[13px] md:text-sm text-[#3D2B2E] leading-snug md:leading-relaxed">
        Uso cookies do Google Analytics só para contar visitas e ver quais páginas ajudam mais. Nenhum dado de saúde é coletado.{' '}
        <Link to={`${RoutePath.Privacy}/`} className="text-primary font-bold underline">Saiba mais</Link>
      </p>
      <div className="flex gap-3 shrink-0">
        <button type="button" onClick={() => setCookieChoice('recusado')} className="flex-1 md:flex-none px-5 py-2.5 rounded-xl border border-[#3D2B2E]/25 text-sm font-bold text-[#3D2B2E] hover:bg-rose-soft">
          Recusar
        </button>
        <button type="button" onClick={() => setCookieChoice('aceito')} className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-[#3D2B2E] text-white text-sm font-bold hover:bg-primary">
          Aceitar
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
