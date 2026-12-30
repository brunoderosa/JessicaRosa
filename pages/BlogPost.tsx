import React from 'react';
import { Link } from 'react-router-dom';
import { Chamada, Etiquetas, Realce, Trilha } from '../components/Blocos';
import Foto from '../components/Foto';
import { Certo, Seta } from '../components/Icones';
import LazyVideo from '../components/LazyVideo';
import { CONTACT_INFO } from '../constants';
import { BLOG_BY_SLUG, BLOG_PATH, BLOG_POSTS, BlogPost as Post, blogPostPath, formatDate } from '../lib/blog';
import { LANDING_BY_PATH } from '../lib/landing';
import { PAGE_META, SITE_URL } from '../lib/seo';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';

const postUrl = (slug: string) => `${SITE_URL}${blogPostPath(slug)}/`;

const jsonLd = (p: Post) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${postUrl(p.slug)}#artigo`,
      headline: p.h1,
      description: p.description,
      image: `${SITE_URL}${p.image.src}`,
      datePublished: p.published,
      dateModified: p.updated ?? p.published,
      inLanguage: 'pt-BR',
      mainEntityOfPage: postUrl(p.slug),
      author: {
        '@type': 'Person',
        name: 'Jessica Rosa',
        jobTitle: 'Fisioterapeuta',
        identifier: CONTACT_INFO.crefito,
        url: `${SITE_URL}${RoutePath.About}/`,
      },
      publisher: { '@id': `${SITE_URL}/#negocio` },
      isPartOf: { '@id': `${SITE_URL}${BLOG_PATH}/#blog` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${BLOG_PATH}/` },
        { '@type': 'ListItem', position: 3, name: p.h1, item: postUrl(p.slug) },
      ],
    },
  ],
});

/** Nome curto de uma página relacionada (serviço, bairro ou página fixa). */
const relatedLabel = (path: string) => {
  const landing = LANDING_BY_PATH[path];
  if (landing) return landing.kind === 'bairro' ? `Atendimento em ${landing.label}` : landing.label;
  if (path === RoutePath.HowItWorks) return 'Como funciona o atendimento';
  return PAGE_META[path]?.title.split('|')[0].trim() ?? path;
};

const BlogPostPage: React.FC<{ slug: string }> = ({ slug }) => {
  const p = BLOG_BY_SLUG[slug];
  if (!p) return null;
  const wa = whatsappLink(p.whatsappMessage);
  const others = BLOG_POSTS.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }} />
      <section className="pag">
        <article className="artigo">
          <Trilha itens={[{ nome: 'Início', para: '/' }, { nome: 'Blog', para: `${BLOG_PATH}/` }, { nome: p.category }]} />
          <h1><Realce texto={p.h1} /></h1>
          <div className="meta">
            <Link to={`${RoutePath.About}/`}>Por Jessica Rosa, fisioterapeuta, {CONTACT_INFO.crefito}</Link>
            <time dateTime={p.published}>{formatDate(p.published)}</time>
            <span>{p.readingMinutes} min de leitura</span>
          </div>
          <div className="foto">
            <Foto src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 860px) 92vw, 800px" principal />
          </div>
          {p.intro.map((t, i) => <p key={t} className={i === 0 ? 'abre' : undefined}>{t}</p>)}

          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.alert && (
                <div className="alerta">
                  <h3>{s.alert.title}</h3>
                  <ul>{s.alert.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              )}
              {s.paragraphs?.map((t) => <p key={t}>{t}</p>)}
              {s.bullets && (
                <ul className="lista">{s.bullets.map((b) => <li key={b}><Certo /><span>{b}</span></li>)}</ul>
              )}
              {s.steps && (
                <ol className="exs">{s.steps.map((st) => <li key={st.title}><h3>{st.title}</h3><p>{st.text}</p></li>)}</ol>
              )}
              {s.video && (
                <figure>
                  <div><LazyVideo src={s.video.src} poster={s.video.poster} label={`Vídeo ilustrativo: ${s.video.caption}`} width={960} height={540} /></div>
                  <figcaption>Vídeo ilustrativo. {s.video.caption}</figcaption>
                </figure>
              )}
            </section>
          ))}

          <p className="aviso">
            Este conteúdo é informativo e não substitui a consulta com o seu médico nem uma avaliação fisioterapêutica
            individual. Siga sempre as orientações da equipe que acompanha você.
          </p>
        </article>
      </section>

      <section className="semtopo">
        <Chamada
          titulo={<>Quer ajuda <em>com o seu caso?</em></>}
          texto="Atendo em casa na Saúde, Vila Mariana, Jabaquara e bairros próximos à Praça da Árvore. Mande uma mensagem contando o que você sente."
          href={wa}
          botao="Falar com a Jessica"
        />
        <Etiquetas rotulo="Saiba mais" links={p.related.map((r) => ({ nome: relatedLabel(r), para: `${r}/` }))} />
      </section>

      <section className="semtopo outros">
        <h2>Outros <em>artigos</em></h2>
        <ul className="tres">
          {others.map((o) => (
            <li key={o.slug}>
              <Link className="card" to={`${blogPostPath(o.slug)}/`}>
                <i><Foto src={o.image.src} alt={o.image.alt} width={1000} height={563} pequena /></i>
                <div><small>{o.category}</small><h3>{o.h1}</h3><b>Ler artigo<Seta /></b></div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default BlogPostPage;
