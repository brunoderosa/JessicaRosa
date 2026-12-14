import { CONTACT_INFO } from '../constants';

/** Link direto para o WhatsApp da Jessica com uma mensagem pronta. */
export const whatsappLink = (message: string = `Olá Jessica! Vi seu site e gostaria de ${CONTACT_INFO.cta}.`) =>
  `https://wa.me/${CONTACT_INFO.phone}?text=${encodeURIComponent(message)}`;
