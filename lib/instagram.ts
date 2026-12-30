// Posts reais do Instagram da Jessica, com a imagem salva em public/images/instagram (4:5, 640x800, WebP).
// Enquanto a lista estiver vazia, a fileira de posts não aparece no site.
export interface PostInstagram {
  imagem: string;
  /** O que a imagem mostra, para leitores de tela e para o Google. */
  alt: string;
  link: string;
}

export const POSTS_INSTAGRAM: PostInstagram[] = [];
