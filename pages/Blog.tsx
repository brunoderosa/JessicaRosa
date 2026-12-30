import React from 'react';
import { Link } from 'react-router-dom';
import { Trilha } from '../components/Blocos';
import Foto from '../components/Foto';
import { Seta } from '../components/Icones';
import { BLOG_PATH, BLOG_POSTS, blogPostPath, formatDate } from '../lib/blog';
import { SITE_URL } from '../lib/seo';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}${BLOG_PATH}/#blog`,
  name: 'Blog da Jessica Rosa',
  url: `${SITE_URL}${BLOG_PATH}/`,
  inLanguage: 'pt-BR',
  publisher: { '@id': `${SITE_URL}/#negocio` },
  blogPost: BLOG_POSTS.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.h1,
    url: `${SITE_URL}${blogPostPath(p.slug)}/`,
    datePublished: p.published,
  })),
};

const Blog: React.FC = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <section className="pag">
      <Trilha itens={[{ nome: 'Início', para: '/' }, { nome: 'Blog' }]} />
      <h1>Dicas de fisioterapia e <em>Pilates em casa</em></h1>
      <p className="intro">
        Textos curtos para você entender melhor o seu corpo e se cuidar no dia a dia. As orientações são gerais e não
        substituem uma avaliação individual.
      </p>
      <ul className="posts lista-posts">
        {BLOG_POSTS.map((p, i) => (
          <li key={p.slug}>
            <Link className="card" to={`${blogPostPath(p.slug)}/`}>
              <i><Foto src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 900px) 92vw, 620px" principal={i === 0} /></i>
              <div>
                <small>{p.category}<span>{p.readingMinutes} min de leitura</span><span><time dateTime={p.published}>{formatDate(p.published)}</time></span></small>
                <h2>{p.h1}</h2>
                <p>{p.excerpt}</p>
                <b>Ler artigo<Seta /></b>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default Blog;
