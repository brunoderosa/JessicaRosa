import React from 'react';
import { useLocation } from 'react-router-dom';
import { IconeMarca } from './Icones';
import { whatsappDaPagina } from '../lib/mensagens';

/** No computador, botão redondo que pulsa. No celular, barra larga fixa embaixo. */
const WhatsAppButton: React.FC = () => {
  const { pathname } = useLocation();
  const href = whatsappDaPagina(pathname);
  return (
    <>
      <a href={href} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Falar pelo WhatsApp">
        <IconeMarca nome="whatsapp" tamanho={33} />
      </a>
      <a href={href} target="_blank" rel="noopener noreferrer" className="wa-bar">
        <IconeMarca nome="whatsapp" /> Agendar pelo WhatsApp
      </a>
    </>
  );
};

export default WhatsAppButton;
