// Google Analytics 4 (G-7R48T916FY). O script e o consentimento padrão ficam no index.html.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type CookieChoice = 'aceito' | 'recusado';
const KEY = 'cookies';

export const getCookieChoice = (): CookieChoice | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'aceito' || v === 'recusado' ? v : null;
  } catch {
    return null;
  }
};

export const setCookieChoice = (choice: CookieChoice) => {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* navegação privada: vale só nesta visita */
  }
  window.gtag?.('consent', 'update', {
    analytics_storage: choice === 'aceito' ? 'granted' : 'denied',
  });
  window.dispatchEvent(new Event('cookies-escolha'));
};

/** Onde fica o botão de WhatsApp clicado, para comparar no relatório. */
const whatsappPlacement = (a: HTMLAnchorElement) => {
  if (a.classList.contains('wa-bar')) return 'barra_celular';
  if (a.classList.contains('wa-float')) return 'botao_flutuante';
  if (a.closest('footer')) return 'rodape';
  if (a.closest('nav, header')) return 'menu';
  return 'conteudo';
};

/** Registra cada clique em link do WhatsApp com a página de origem. */
export const trackWhatsappClicks = () => {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
    if (!a) return;
    window.gtag?.('event', 'clique_whatsapp', {
      pagina: window.location.pathname,
      posicao: whatsappPlacement(a),
      texto_botao: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 80),
    });
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => document.removeEventListener('click', onClick, { capture: true });
};
