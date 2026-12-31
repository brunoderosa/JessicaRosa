import { BLOG_POSTS, blogPostPath } from './blog';
import { LANDING_BY_PATH } from './landing';
import { whatsappLink } from './whatsapp';
import { RoutePath } from '../types';

const PAGINAS: Record<string, string> = {
  [RoutePath.Home]: 'Olá Jessica! Vi seu site e gostaria de mais informações sobre o atendimento de fisioterapia em casa.',
  [RoutePath.Services]: 'Olá Jessica! Vi os serviços no seu site e gostaria de saber qual é indicado para mim.',
  [RoutePath.HowItWorks]: 'Olá Jessica! Vi no seu site como funciona e gostaria de agendar uma avaliação em casa.',
  [RoutePath.Refund]: 'Olá Jessica! Vi no seu site a página sobre reembolso do plano e gostaria de saber mais sobre o atendimento em casa.',
  [RoutePath.Reviews]: 'Olá Jessica! Vi as avaliações no seu site e gostaria de agendar uma avaliação em casa.',
};

/** Link do WhatsApp com a mensagem pronta da página em que a pessoa está (serviço, bairro ou artigo). */
export const whatsappDaPagina = (pathname: string) => {
  const rota = pathname.replace(/\/+$/, '') || '/';
  const artigo = BLOG_POSTS.find((p) => blogPostPath(p.slug) === rota);
  return whatsappLink(LANDING_BY_PATH[rota]?.whatsappMessage ?? artigo?.whatsappMessage ?? PAGINAS[rota]);
};
