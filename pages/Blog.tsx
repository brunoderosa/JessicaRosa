import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { BLOG_PATH, BLOG_POSTS, blogPostPath, formatDate } from '../lib/blog';
import { SITE_URL } from '../lib/seo';
import { RoutePath } from '../types';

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
  <div className="pt-28 md:pt-32 pb-16 bg-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <div className="max-w-6xl mx-auto px-5 sm:px-8">
      <nav aria-label="Você está em" className="text-xs font-bold text-[#6E5A5D] mb-8 flex flex-wrap items-center gap-2">
        <Link to={RoutePath.Home} className="hover:text-primary">Início</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#2D1A1E]">Blog</span>
      </nav>

      <header className="max-w-3xl mb-12 space-y-5">
        <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-[13px] font-bold tracking-[0.04em]">
          <BookOpen size={16} />
          <span>Blog</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-[#2D1A1E] leading-[1.02] tracking-tight font-serif text-balance">
          Dicas de fisioterapia e <span className="text-primary italic">Pilates em casa</span>
        </h1>
        <p className="text-lg text-[#6E5A5D] leading-relaxed">
          Textos curtos para você entender melhor o seu corpo e se cuidar no dia a dia. As orientações são gerais e não
          substituem uma avaliação individual.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {BLOG_POSTS.map((p) => (
          <Link
            key={p.slug}
            to={`${blogPostPath(p.slug)}/`}
            className="group card-lift bg-white rounded-[1.5rem] border border-primary/10 shadow-sm overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-rose-soft">
              <img
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-7 flex flex-col gap-3 flex-grow">
              <div className="flex flex-wrap items-center gap-3 text-[13px] font-bold text-[#6E5A5D]">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">{p.category}</span>
                <span className="inline-flex items-center gap-1"><Clock size={14} /> {p.readingMinutes} min de leitura</span>
              </div>
              <h2 className="text-2xl font-bold font-serif text-[#2D1A1E] leading-tight group-hover:text-primary transition-colors">
                {p.h1}
              </h2>
              <p className="text-[#6E5A5D] text-[15px] leading-relaxed flex-grow">{p.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-primary font-bold text-[15px] pt-1">
                Ler artigo <ArrowRight size={16} />
              </span>
              <span className="sr-only">Publicado em {formatDate(p.published)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default Blog;
