import React from 'react';
import { BotaoWhats, Chamada, Etiquetas, Perguntas, Realce, Reembolso, Trilha } from '../components/Blocos';
import Foto from '../components/Foto';
import { Certo } from '../components/Icones';
import LazyVideo from '../components/LazyVideo';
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page)).replace(/</g, '\\u003c') }}
      />
      <section className="pag">
        <Trilha
          itens={[
            { nome: 'Início', para: '/' },
            { nome: page.kind === 'servico' ? 'Serviços' : 'Atendimento em casa', para: pageHref(RoutePath.Services) },
            { nome: page.label },
          ]}
        />
        <div className="duo">
          <div>
            <span className="olho">{page.eyebrow}</span>
            <h1><Realce texto={page.h1} /></h1>
            {page.intro.map((p) => <p key={p} className="intro">{p}</p>)}
            <ul className="marcas">
              {page.highlights.map((h) => <li key={h}><Certo />{h}</li>)}
            </ul>
            <div className="acao">
              <BotaoWhats href={wa}>Agendar pelo WhatsApp</BotaoWhats>
              <small>Jessica Rosa, fisioterapeuta<br />{CONTACT_INFO.crefito}</small>
            </div>
          </div>
          {page.image ? (
            <div className="foto p43">
              <Foto src={page.image.src} alt={page.image.alt} width={1400} height={1050} sizes="(max-width: 900px) 92vw, 560px" principal />
            </div>
          ) : (
            <div className="ficha">
              <h2>Atendimento em casa</h2>
              <dl>
                <dt>Onde</dt>
                <dd>{page.areaServed.join(', ')}</dd>
                <dt>Quando</dt>
                <dd>Segunda a sexta, das 7h às 20h.<br />Sábado, das 7h às 12h.<br />Mensagens no WhatsApp respondidas todos os dias.</dd>
                <dt>Quem atende</dt>
                <dd>Fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo. {CONTACT_INFO.crefito}.</dd>
              </dl>
            </div>
          )}
        </div>
      </section>

      {page.videos && page.videos.length > 0 && (
        <section>
          <div className="reais">
            <div className="r">
              <h2>Como é <em>na prática</em></h2>
              <p>
                Trechos de atendimentos em casa, mostrados com autorização dos pacientes. Os exercícios usam o espaço e os
                móveis da própria casa, com o material que eu levo.
              </p>
              <ul className="lista">
                {page.videos.map((v) => <li key={v.src}><Certo /><span>{v.caption}</span></li>)}
              </ul>
              <a className="lnk" href={wa} target="_blank" rel="noopener noreferrer">Quero saber se serve para o meu caso</a>
            </div>
            <div className="par r">
              {page.videos.map((v) => <div key={v.src}><LazyVideo src={v.src} poster={v.poster} label={v.caption} /></div>)}
            </div>
          </div>
        </section>
      )}

      <section className="semtopo">
        <div className="tres">
          {page.sections.map((s) => (
            <div key={s.heading} className="bloco r">
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.bullets && (
                <ul className="lista">
                  {s.bullets.map((b) => <li key={b}><Certo /><span>{b}</span></li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="semtopo">
        <div className="duv">
          <div className="lado">
            <h2>Perguntas <em>frequentes</em></h2>
            <Reembolso />
          </div>
          <Perguntas itens={page.faq} primeiraAberta />
        </div>
      </section>

      <section className="semtopo">
        <Chamada
          titulo={<>Vamos conversar <em>sobre o seu caso?</em></>}
          texto="Mande uma mensagem pelo WhatsApp com o que você sente e os horários que funcionam para você."
          href={wa}
          botao="Falar com a Jessica"
        />
        <Etiquetas
          rotulo="Veja também"
          links={page.related
            .map((r) => LANDING_BY_PATH[r])
            .filter(Boolean)
            .map((rel) => ({ para: `${rel.path}/`, nome: rel.kind === 'bairro' ? `Atendimento em ${rel.label}` : rel.label }))}
        />
      </section>
    </>
  );
};

export default Landing;
