import React from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../lib/whatsapp';

// Computador: botão redondo flutuante. Celular: barra fixa na parte de baixo da tela.
const WhatsAppButton: React.FC = () => (
  <>
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar avaliação pelo WhatsApp"
      title="Fale no WhatsApp"
      className="wa-float fixed bottom-6 right-6 z-50 bg-[#177A40] text-white p-3.5 rounded hover:bg-[#10602F] transition-colors flex items-center justify-center"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="wa-bar">
      <MessageCircle size={22} aria-hidden="true" /> Agendar avaliação pelo WhatsApp
    </a>
  </>
);

export default WhatsAppButton;
