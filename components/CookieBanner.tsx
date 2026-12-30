import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCookieChoice, setCookieChoice } from '../lib/analytics';
import { RoutePath } from '../types';

// Aviso de cookies (LGPD). Só aparece no navegador. Enquanto a pessoa não escolhe, nada é gravado.
// No celular e em telas baixas ele espera a primeira rolagem, para não cobrir a abertura.
const CookieBanner: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const avaliar = () => setOpen(getCookieChoice() === null);
    const aoRolar = () => {
      if (window.scrollY < window.innerHeight * 0.6) return;
      window.removeEventListener('scroll', aoRolar);
      avaliar();
    };
    if (window.matchMedia('(min-width: 1100px) and (min-height: 760px)').matches) avaliar();
    else window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('cookies-escolha', avaliar);
    return () => {
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('cookies-escolha', avaliar);
    };
  }, []);

  if (!open) return null;

  return (
    <div role="dialog" aria-live="polite" aria-label="Aviso de cookies" className="cookies">
      <p>
        Uso cookies só para contar as visitas do site. <Link to={`${RoutePath.Privacy}/`}>Saiba mais</Link>
      </p>
      <div>
        <button type="button" onClick={() => setCookieChoice('recusado')}>Recusar</button>
        <button type="button" onClick={() => setCookieChoice('aceito')}>Aceitar</button>
      </div>
    </div>
  );
};

export default CookieBanner;
