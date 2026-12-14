import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Check, Clock, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import LazyVideo from '../components/LazyVideo';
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
    <div className="pt-28 md:pt-32 pb-16 bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }} />
      <article className="max-w-3xl mx-auto px-5 sm:px-8">
        <nav aria-label="Você está em" className="text-xs font-bold text-[#6E5A5D] mb-8 flex flex-wrap items-center gap-2">
          <Link to={RoutePath.Home} className="hover:text-primary">Início</Link>
          <span aria-hidden="true">/</span>
          <Link to={`${BLOG_PATH}/`} className="hover:text-primary">Blog</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#2D1A1E]">{p.category}</span>
        </nav>

        <header className="space-y-5 mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[13px] font-bold">{p.category}</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2D1A1E] leading-[1.05] tracking-tight font-serif text-balance">{p.h1}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-bold text-[#6E5A5D]">
            <Link to={`${RoutePath.About}/`} className="hover:text-primary">Por Jessica Rosa, fisioterapeuta · {CONTACT_INFO.crefito}</Link>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <time dateTime={p.published}>{formatDate(p.published)}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1"><Clock size={14} /> {p.readingMinutes} min de leitura</span>
          </div>
        </header>

        <div className="aspect-[16/10] rounded-[1.5rem] overflow-hidden shadow-lg border border-primary/20 p-2 bg-white mb-10">
          <img
            src={p.image.src}
            alt={p.image.alt}
            width={p.image.width}
            height={p.image.height}
            decoding="async"
            className="w-full h-full object-cover rounded-[1.1rem]"
          />
        </div>

        <div className="space-y-5 mb-10">
          {p.intro.map((t, i) => (
            <p key={i} className={`text-[#4A3A3D] leading-relaxed ${i === 0 ? 'text-xl' : 'text-lg'}`}>{t}</p>
          ))}
        </div>

        {p.sections.map((s) => (
          <section key={s.heading} className="mb-12">
            <h2 className="text-3xl font-bold font-serif text-[#2D1A1E] leading-tight mb-5">{s.heading}</h2>
            {s.alert && (
              <div className="rounded-2xl bg-[#FBEFF1] border border-primary/25 p-6 mb-5">
                <p className="flex items-center gap-2 font-bold text-[#2D1A1E] mb-3">
                  <AlertTriangle size={18} className="text-primary shrink-0" /> {s.alert.title}
                </p>
                <ul className="space-y-2">
                  {s.alert.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[#4A3A3D] leading-relaxed">
                      <span className="text-primary font-bold" aria-hidden="true">•</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {s.paragraphs?.map((t, i) => (
              <p key={i} className="text-[#4A3A3D] text-lg leading-relaxed mb-4">{t}</p>
            ))}
            {s.bullets && (
              <ul className="space-y-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[#4A3A3D] text-lg leading-relaxed">
                    <Check size={18} className="text-primary mt-1.5 shrink-0" strokeWidth={3} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.steps && (
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                {s.steps.map((st, i) => (
                  <li key={st.title} className="bg-white rounded-2xl border border-primary/15 shadow-sm p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                      <h3 className="font-bold text-[#2D1A1E] text-lg leading-snug">{st.title}</h3>
                    </div>
                    <p className="text-[#6E5A5D] text-[15px] leading-relaxed">{st.text}</p>
                  </li>
                ))}
              </ol>
            )}
            {s.video && (
              <figure className="mt-6">
                <div className="aspect-video rounded-[1.25rem] overflow-hidden bg-rose-soft border border-primary/10 shadow-sm">
                  <LazyVideo src={s.video.src} poster={s.video.poster} label={`Vídeo ilustrativo: ${s.video.caption}`} width={960} height={540} />
                </div>
                <figcaption className="text-sm text-[#6E5A5D] leading-relaxed mt-3">
                  <span className="font-bold text-[#2D1A1E]">Vídeo ilustrativo.</span> {s.video.caption}
                </figcaption>
              </figure>
            )}
          </section>
        ))}

        <p className="text-sm text-[#6E5A5D] leading-relaxed border-t border-primary/15 pt-6 mb-12">
          Este conteúdo é informativo e não substitui a consulta com o seu médico nem uma avaliação fisioterapêutica
          individual. Siga sempre as orientações da equipe que acompanha você.
        </p>

        {/* Chamada final */}
        <div className="rounded-[1.75rem] bg-[#2D1A1E] p-8 md:p-12 flex flex-col gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-serif italic font-bold text-white leading-tight">Quer ajuda com o seu caso?</p>
            <p className="text-white/70">
              Atendo em casa na Saúde, Vila Mariana, Jabaquara e bairros próximos à Praça da Árvore. Mande uma mensagem
              contando o que você sente.
            </p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-[#2D1A1E] transition-all self-start"
          >
            <MessageCircle size={18} />
            Falar com a Jessica no WhatsApp
          </a>
        </div>

        {/* Páginas relacionadas */}
        <nav aria-label="Saiba mais" className="flex flex-wrap items-center gap-3 mb-14">
          <span className="text-[13px] font-bold tracking-[0.04em] text-primary mr-2">Saiba mais</span>
          {p.related.map((r) => (
            <Link
              key={r}
              to={`${r}/`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 text-sm font-bold text-[#2D1A1E] hover:bg-primary hover:text-white transition-colors"
            >
              {relatedLabel(r)}
              <ArrowRight size={14} />
            </Link>
          ))}
        </nav>
      </article>

      {/* Outros artigos */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#2D1A1E] mb-6">Outros artigos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {others.map((o) => (
            <Link
              key={o.slug}
              to={`${blogPostPath(o.slug)}/`}
              className="group card-lift bg-white rounded-2xl border border-primary/10 p-6 flex flex-col gap-2"
            >
              <span className="text-[13px] font-bold text-primary">{o.category}</span>
              <span className="font-bold font-serif text-xl text-[#2D1A1E] leading-snug group-hover:text-primary transition-colors">{o.h1}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;
