import LazyVideo from '../components/LazyVideo';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Clock, MapPin, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { LANDING_BY_PATH, LandingPage } from '../lib/landing';
import { pageHref, SITE_URL } from '../lib/seo';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';

const pageUrl = (path: string) => `${SITE_URL}${path}/`;

const jsonLd = (page: LandingPage) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${pageUrl(page.path)}#servico`,
      name: page.h1,
      serviceType: page.serviceType,
      description: page.description,
      url: pageUrl(page.path),
      provider: { '@id': `${SITE_URL}/#negocio` },
      areaServed: page.areaServed.map((name) => ({ '@type': 'Place', name: `${name}, São Paulo` })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl(page.path)}#faq`,
      mainEntity: page.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: pageUrl(page.path) },
      ],
    },
  ],
});

const Landing: React.FC<{ path: string }> = ({ path }) => {
  const page = LANDING_BY_PATH[path];
  if (!page) return null;
  const wa = whatsappLink(page.whatsappMessage);

  return (
    <div className="pt-28 md:pt-32 pb-16 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page)).replace(/</g, '\\u003c') }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trilha */}
        <nav aria-label="Você está em" className="text-xs font-bold text-[#6E5A5D] mb-8 flex flex-wrap items-center gap-2">
          <Link to={RoutePath.Home} className="hover:text-primary">Início</Link>
          <span aria-hidden="true">/</span>
          <Link to={pageHref(RoutePath.Services)} className="hover:text-primary">
            {page.kind === 'servico' ? 'Serviços' : 'Atendimento em casa'}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#2D1A1E]">{page.label}</span>
        </nav>

        {/* Topo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-[13px] font-bold tracking-[0.04em]">
              {page.kind === 'servico' ? <Sparkles size={16} /> : <MapPin size={16} />}
              <span>{page.eyebrow}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[#2D1A1E] leading-[0.95] tracking-tight font-serif text-balance">
              {page.h1}
            </h1>
            {page.intro.map((p, i) => (
              <p key={i} className="text-lg text-[#6E5A5D] leading-relaxed font-medium">
                {p}
              </p>
            ))}
            <ul className="flex flex-wrap gap-3 pt-1">
              {page.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-primary/15 shadow-sm">
                  <Check size={14} className="text-primary" strokeWidth={3} />
                  <span className="text-xs font-bold text-[#2D1A1E]">{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#3D2B2E] text-white px-8 py-4 rounded-xl font-bold hover:bg-primary transition-all shadow-xl"
              >
                <MessageCircle size={18} />
                Agendar pelo WhatsApp
              </a>
              <span className="text-xs font-bold text-[#6E5A5D]">
                Jessica Rosa · Fisioterapeuta · {CONTACT_INFO.crefito}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            {page.image ? (
              <div className="aspect-[4/3] rounded-[1.75rem] overflow-hidden shadow-lg border border-primary/20 p-2 bg-white">
                <img
                  src={page.image.src}
                  alt={page.image.alt}
                  width={1400}
                  height={1050}
                  decoding="async"
                  className="w-full h-full object-cover rounded-[1.25rem]"
                />
              </div>
            ) : (
              <div className="rounded-[1.75rem] bg-[#2D1A1E] text-white p-10 shadow-xl space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                    <MapPin size={26} />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold tracking-[0.04em] text-primary">Atendimento em casa</p>
                    <p className="text-2xl font-serif italic font-bold">{page.label}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-primary mt-1 shrink-0" />
                  <p className="text-white/80 text-sm leading-relaxed">
                    Segunda a sexta, das 7h às 20h.<br />Sábado, das 7h às 12h.<br />
                    Mensagens no WhatsApp respondidas todos os dias.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <ShieldCheck size={20} className="text-primary mt-1 shrink-0" />
                  <p className="text-white/80 text-sm leading-relaxed">
                    Fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo. {CONTACT_INFO.crefito}.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {page.areaServed.map((a) => (
                    <span key={a} className="text-[13px] font-bold px-3 py-1 rounded-full border border-white/15 text-white/80">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Atendimentos reais: texto ao lado dos vídeos no computador */}
        {page.videos && page.videos.length > 0 && (
          <section className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif tracking-tight">
                Como é <span className="text-primary italic">na prática</span>
              </h2>
              <p className="text-[#6E5A5D] text-lg leading-relaxed">
                Trechos de atendimentos em casa, mostrados com autorização dos pacientes. Os exercícios usam o espaço e os
                móveis da própria casa, com o material que eu levo.
              </p>
              <ul className="space-y-2">
                {page.videos.map((v) => (
                  <li key={v.src} className="flex gap-3 text-[#4A3A3D] text-[15px] leading-relaxed">
                    <Check size={16} className="text-primary mt-1 shrink-0" strokeWidth={3} />
                    <span>{v.caption}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(page.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-bold hover:underline pt-1"
              >
                Quero saber se serve para o meu caso <ArrowRight size={16} />
              </a>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-6">
              {page.videos.map((v) => (
                <div key={v.src} className="aspect-[9/16] max-h-[560px] w-full rounded-[1.25rem] overflow-hidden bg-rose-soft border border-primary/10 shadow-sm">
                  <LazyVideo src={v.src} poster={v.poster} label={v.caption} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Seções */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {page.sections.map((s) => (
            <section key={s.heading} className="bg-white p-8 rounded-[1.25rem] border border-primary/10 shadow-sm">
              <h2 className="text-2xl font-bold font-serif italic text-[#2D1A1E] mb-4 leading-tight">{s.heading}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="text-[#6E5A5D] text-[15px] leading-relaxed mb-3 last:mb-0">{p}</p>
              ))}
              {s.bullets && (
                <ul className="space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[#6E5A5D] text-[15px] leading-relaxed">
                      <Check size={16} className="text-primary mt-1 shrink-0" strokeWidth={3} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Perguntas frequentes */}
        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif tracking-tight mb-8 text-center">
            Perguntas <span className="text-primary italic">frequentes</span>
          </h2>
          <div className="space-y-3">
            {page.faq.map((item) => (
              <details key={item.q} className="group bg-white rounded-2xl border border-primary/15 px-6 py-5 shadow-sm">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-[#2D1A1E]">
                  {item.q}
                  <ChevronDown size={18} className="text-primary shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-[#6E5A5D] leading-relaxed mt-3">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Chamada final */}
        <div className="rounded-[1.75rem] bg-[#2D1A1E] p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-serif italic font-bold text-white leading-tight">Vamos conversar sobre o seu caso?</p>
            <p className="text-white/70">Mande uma mensagem pelo WhatsApp com o que você sente e os horários que funcionam para você.</p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-[#2D1A1E] transition-all shrink-0"
          >
            <MessageCircle size={18} />
            Falar com a Jessica
          </a>
        </div>

        {/* Páginas relacionadas */}
        <nav aria-label="Veja também" className="flex flex-wrap items-center gap-3">
          <span className="text-[13px] font-bold tracking-[0.04em] text-primary mr-2">Veja também</span>
          {page.related.map((r) => {
            const rel = LANDING_BY_PATH[r];
            if (!rel) return null;
            return (
              <Link
                key={r}
                to={`${r}/`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 text-sm font-bold text-[#2D1A1E] hover:bg-primary hover:text-white transition-colors"
              >
                {rel.kind === 'bairro' ? `Atendimento em ${rel.label}` : rel.label}
                <ArrowRight size={14} />
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Landing;
