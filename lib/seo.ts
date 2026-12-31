import { useEffect } from 'react';
import { RoutePath } from '../types';
import { LANDING_PAGES } from './landing';
import { BLOG_POSTS, blogPostPath } from './blog';

export const SITE_URL = 'https://fisiojessicarosa.com.br';

export interface PageMeta {
  title: string;
  description: string;
}

export const PAGE_META: Record<string, PageMeta> = {
  [RoutePath.Home]: {
    title: 'Jessica Rosa | Fisioterapia e Pilates em Casa na Zona Sul de SP',
    description:
      'Fisioterapia domiciliar e Pilates em casa na Saúde, Vila Mariana, Jabaquara e região. Jessica Rosa, fisioterapeuta pós-graduada pela São Camilo, CREFITO-3 384266-F.',
  },
  [RoutePath.About]: {
    title: 'Sobre Jessica Rosa | Fisioterapeuta Domiciliar, CREFITO-3 384266-F',
    description:
      'Conheça Jessica Rosa, fisioterapeuta pós-graduada em Ortopedia e Traumatologia pela São Camilo, com atendimento em casa na zona sul de São Paulo.',
  },
  [RoutePath.Services]: {
    title: 'Fisioterapia Ortopédica, Geriátrica e Pilates em Casa | Jessica Rosa',
    description:
      'Fisioterapia ortopédica e geriátrica, Mat Pilates, drenagem linfática pós-operatória e massagem relaxante no conforto da sua casa, na Saúde, Vila Mariana e região.',
  },
  [RoutePath.Contact]: {
    title: 'Agende sua Avaliação em Casa | Jessica Rosa Fisioterapia',
    description:
      'Agende pelo WhatsApp uma avaliação de fisioterapia ou Pilates em casa. Atendimento de segunda a sexta, das 7h às 20h, e aos sábados, das 7h às 12h, na zona sul de São Paulo.',
  },
  [RoutePath.HowItWorks]: {
    title: 'Como Funciona a Fisioterapia em Casa | Perguntas Frequentes | Jessica Rosa',
    description:
      'Como agendar, o que ter em casa, material do Pilates, horários, bairros atendidos e reembolso do plano: tire suas dúvidas sobre o atendimento domiciliar da Jessica Rosa.',
  },
  [RoutePath.Reviews]: {
    title: 'Avaliações no Google | Jessica Rosa Fisioterapia em Casa',
    description:
      'Jessica Rosa tem nota 5,0 com mais de 50 avaliações no Google. Veja o que os pacientes dizem sobre o atendimento de fisioterapia e Pilates em casa na zona sul de SP.',
  },
  [RoutePath.Privacy]: {
    title: 'Política de Privacidade e Cookies | Jessica Rosa Fisioterapia',
    description:
      'Como o site fisiojessicarosa.com.br usa cookies do Google Analytics, quais dados são coletados e como recusar ou mudar sua escolha.',
  },
  [RoutePath.Refund]: {
    title: 'Reembolso de Fisioterapia pelo Plano de Saúde | Jessica Rosa',
    description:
      'Como pedir ao plano de saúde o reembolso da fisioterapia particular em casa: o que perguntar, quais documentos separar e como enviar o recibo.',
  },
  [RoutePath.Blog]: {
    title: 'Blog | Dicas de Fisioterapia e Pilates em Casa | Jessica Rosa',
    description:
      'Artigos da fisioterapeuta Jessica Rosa sobre exercícios para idosos, recuperação de cirurgias, dor nas costas e fisioterapia em casa na zona sul de São Paulo.',
  },
  ...Object.fromEntries(BLOG_POSTS.map((p) => [blogPostPath(p.slug), { title: p.title, description: p.description }])),
  ...Object.fromEntries(
    LANDING_PAGES.map((p) => [p.path, { title: p.title, description: p.description }])
  ),
};

/** "/sobre/" e "/sobre" são a mesma página. */
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

/** Endereço oficial para links internos, com barra no final (evita o redirecionamento do GitHub Pages). */
export const pageHref = (path: string) => (path === '/' ? '/' : `${normalizePath(path)}/`);

/** Atualiza título, descrição e canonical ao navegar no navegador. */
export const usePageMeta = (path: string) => {
  useEffect(() => {
    const key = normalizePath(path);
    const meta = PAGE_META[key];
    if (!meta) return;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    const url = `${SITE_URL}${key === '/' ? '/' : `${key}/`}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
  }, [path]);
};
