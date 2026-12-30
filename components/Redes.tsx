import React from 'react';
import { IconeMarca, Marca } from './Icones';
import { POSTS_INSTAGRAM } from '../lib/instagram';

export const PERFIS: { nome: string; marca: Marca; arroba: string; href: string }[] = [
  { nome: 'Instagram', marca: 'instagram', arroba: '@fisiojessicarosa', href: 'https://instagram.com/fisiojessicarosa' },
  { nome: 'TikTok', marca: 'tiktok', arroba: '@fisiojessicarosa', href: 'https://www.tiktok.com/@fisiojessicarosa' },
  { nome: 'Facebook', marca: 'facebook', arroba: 'fisiojessicarosa', href: 'https://www.facebook.com/fisiojessicarosa' },
];

/** Botões com o ícone, o nome da rede e o arroba. */
export const BotoesRedes: React.FC = () => (
  <ul className="perfis">
    {PERFIS.map((p) => (
      <li key={p.nome}>
        <a href={p.href} target="_blank" rel="noopener noreferrer">
          <IconeMarca nome={p.marca} tamanho={26} />
          <span><b>{p.nome}</b>{p.arroba}</span>
        </a>
      </li>
    ))}
  </ul>
);

/** Fileira de posts do Instagram, com imagens do próprio site (sem código nem cookies do Instagram). */
export const PostsInstagram: React.FC = () =>
  POSTS_INSTAGRAM.length === 0 ? null : (
    <ul className="insta" tabIndex={0} aria-label="Posts do Instagram">
      {POSTS_INSTAGRAM.map((p) => (
        <li key={p.link}>
          <a href={p.link} target="_blank" rel="noopener noreferrer">
            <img src={p.imagem} alt={p.alt} width={640} height={800} loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  );
