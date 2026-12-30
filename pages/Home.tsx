import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ExternalLink, BadgeCheck, GraduationCap, CalendarDays, Home as HomeIcon } from 'lucide-react';
import { SERVICES_DATA, CONTACT_INFO, NEIGHBORHOODS } from '../constants';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';
import { NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_LANDING } from '../lib/landing';
import { pageHref } from '../lib/seo';
import { usePointerDepth, useScrollFx } from '../lib/fx';
import { ROSE_LINE_PATH } from '../components/LogoFull';
import LazyVideo from '../components/LazyVideo';
import { GOOGLE_REVIEWS } from './Reviews';

// Vila da Saúde fica na página "Saúde e Bosque da Saúde"
const NEARBY_PAGE: Record<string, string> = {
  'Vila da Saúde': '/fisioterapia-domiciliar-saude',
};

const neighborhoodPage = (bairro: string) =>
  NEIGHBORHOOD_LANDINGS.find((p) => p.label.includes(bairro) || p.path === NEARBY_PAGE[bairro]);

const TRUST = [
  { icon: BadgeCheck, title: 'CREFITO-3 384266-F', text: 'Registro profissional' },
  { icon: GraduationCap, title: 'Pós em Ortopedia', text: 'e Traumatologia · São Camilo' },
  { icon: CalendarDays, title: 'Fisioterapeuta desde 2023', text: 'Seg–Sex 7h–20h · Sáb 7h–12h' },
  { icon: HomeIcon, title: 'Vai até você', text: 'Atendimento individual em casa' },
];

const STEPS = [
  { title: 'Você manda uma mensagem', text: 'Pelo WhatsApp, conte o que está sentindo, seu bairro e os horários em que pode ser atendido.' },
  { title: 'Avaliação na sua casa', text: 'Jessica avalia seus movimentos no seu ambiente e define com você os objetivos.' },
  { title: 'Plano e acompanhamento', text: 'Sessões individuais, com orientações para os outros dias e o plano revisto conforme a evolução.' },
];

// Vídeos reais de atendimentos, sem rosto e com autorização dos pacientes
const CLIPS = [
  { name: 'step-idosa', caption: 'Subir e descer do step com apoio' },
  { name: 'equilibrio-com-cone', caption: 'Equilíbrio com cone' },
  { name: 'panturrilha-espuma', caption: 'Panturrilha sobre a espuma' },
  { name: 'pos-operatorio-caneleira-cone', caption: 'Treino com caneleira e cone' },
];

const QUOTE = 'Meu objetivo não é apenas tratar uma dor, mas devolver a liberdade do movimento a cada paciente.'.split(' ');

const PETALS = Array.from({ length: 9 }, (_, i) => i);

const Rose: React.FC<{ className?: string; viewBox?: string }> = ({ className, viewBox = '0 0 303 636' }) => (
  <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false">
    <path d={ROSE_LINE_PATH} pathLength={1} fillRule="evenodd" />
  </svg>
);

const Stars = () => (
  <span className="fx-stars" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>★</span>)}
  </span>
);

const Home: React.FC = () => {
  const whatsappHref = whatsappLink('Olá Jessica! Vi seu site e gostaria de mais informações sobre o atendimento de fisioterapia em casa.');
  const hero = useRef<HTMLElement>(null);
  useScrollFx();
  usePointerDepth(hero);

  return (
    <div className="home">
      {/* Topo */}
      <section ref={hero} className="hero">
        <Rose className="hero-rose" />
        <div className="petals" aria-hidden="true">
          {PETALS.map((i) => <i key={i} />)}
        </div>
        <div className="wrap hero-grid">
          <div className="hero-photo">
            <img
              src="/images/jessica-rosa-fisioterapeuta-recorte.webp" width={476} height={1010}
              alt="Jessica Rosa, fisioterapeuta"
              fetchPriority="high"
            />
          </div>
          <div className="hero-text">
            <p className="hero-tag">Fisioterapia em casa · Zona Sul de SP</p>
            <h1>
              <span className="line"><span>Fisioterapia e Pilates</span></span>{' '}
              <span className="line"><em>no conforto da sua casa.</em></span>
            </h1>
            <p className="hero-lead">
              <strong>Fisioterapia</strong>, <strong>Mat Pilates</strong> e <strong>Terapias Manuais</strong> com a fisioterapeuta Jessica Rosa, na Saúde, Vila Mariana, Jabaquara e região.
            </p>
            <div className="hero-cta">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-wa shine justify-center">
                <MessageCircle size={22} aria-hidden="true" /> Agendar avaliação
              </a>
              <Link to={pageHref(RoutePath.Services)} className="btn-ghost justify-center">Ver serviços</Link>
            </div>
            <Link to={pageHref(RoutePath.Reviews)} className="hero-rating">
              <Stars />
              <span><strong>5,0 no Google</strong> · mais de 50 avaliações</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Faixa de confiança */}
      <section className="trust">
        <ul className="wrap">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={26} aria-hidden="true" />
              <span><strong>{title}</strong>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre */}
      <section className="about">
        <div className="wrap about-grid">
          <blockquote data-fx>
            <p>
              {QUOTE.map((w, i) => (
                <React.Fragment key={i}>
                  <span style={{ '--o': `clamp(.22, calc(var(--p, 1) * ${QUOTE.length + 3} - ${i}), 1)` } as React.CSSProperties}>
                    {i === 0 ? '“' : ''}{w}{i === QUOTE.length - 1 ? '”' : ''}
                  </span>{' '}
                </React.Fragment>
              ))}
            </p>
          </blockquote>
          <div className="reveal about-text">
            <h2>Dra. <em>Jessica Rosa</em></h2>
            <p>
              Fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo, com prática clínica desde o estágio. Transformo o cuidado tradicional em uma experiência personalizada de <strong>reabilitação e bem-estar.</strong>
            </p>
            <Link to={pageHref(RoutePath.About)} className="more">Conheça a Jessica <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* Serviços: painéis que se abrem ao passar o mouse; no celular, deslizam para o lado */}
      <section className="services">
        <div className="wrap section-head reveal">
          <div>
            <h2>Como posso te ajudar</h2>
            <p>Tratamentos individuais, planejados para a sua rotina.</p>
          </div>
          <Link to={pageHref(RoutePath.Services)} className="more">Ver todos os serviços <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="panels reveal">
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.id}
              to={SERVICE_ID_TO_LANDING[service.id] ? pageHref(SERVICE_ID_TO_LANDING[service.id]) : `${pageHref(RoutePath.Services)}#${service.id}`}
              className="panel"
            >
              <img src={service.cardImage ?? service.image} alt={service.cardImageAlt ?? service.imageAlt} width={1200} height={900} loading="lazy" decoding="async" />
              <div className="panel-text">
                <h3>{service.title}</h3>
                <div className="panel-more">
                  <p>{service.description}</p>
                  <span>Saiba mais <ArrowRight size={18} aria-hidden="true" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Vídeos reais */}
      <section className="practice" data-fx>
        <div className="wrap practice-grid">
          <div className="practice-text reveal">
            <h2>Como é na prática</h2>
            <p>Trechos de atendimentos reais, na casa dos pacientes.</p>
          </div>
          <ul className="clips">
            {CLIPS.map((c) => (
              <li key={c.name}>
                <figure>
                  <LazyVideo src={`/videos/${c.name}.mp4`} poster={`/videos/${c.name}.jpg`} label={c.caption} lazyPoster />
                  <figcaption>{c.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Como funciona: o caule cresce conforme a página rola */}
      <section className="how">
        <div className="wrap how-grid">
          <div className="how-side reveal">
            <h2>Como funciona</h2>
            <p>Simples, sem deslocamento e sem sala de espera.</p>
            <img src="/images/fisioterapeuta-atendimento-domiciliar.webp" width={1400} height={1050} loading="lazy" decoding="async"
              alt="Imagem ilustrativa: paciente abre a porta de casa para a fisioterapeuta, que chega com tapete e bolsa" />
          </div>
          <div className="how-steps" data-fx>
            <svg className="stem" viewBox="0 0 60 600" preserveAspectRatio="none" aria-hidden="true">
              <path d="M30 0C52 70 8 130 30 200S52 330 30 400S14 540 30 600" />
            </svg>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title} className="reveal">
                  <b>{i + 1}</b>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="how-end">
              <Rose className="bloom" viewBox="60 0 243 250" />
              <Link to={pageHref(RoutePath.HowItWorks)} className="more">Ver detalhes e dúvidas frequentes <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Google */}
      <section className="google">
        <div className="wrap google-head reveal">
          <p className="score">5,0</p>
          <div>
            <Stars />
            <p className="google-title">Mais de 50 avaliações no Google</p>
            <p>Veja o que os pacientes contam sobre o atendimento, escrito por eles no perfil do Google.</p>
          </div>
          <div className="google-links">
            <Link to={pageHref(RoutePath.Reviews)} className="btn-dark justify-center">Ver avaliações</Link>
            <a href={CONTACT_INFO.googleMapsReviewUrl} target="_blank" rel="noopener noreferrer" className="more">
              Abrir no Google <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="belt">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {GOOGLE_REVIEWS.map((r) => (
                <li key={r.name}>
                  <p>“{r.text}”</p>
                  <strong>{r.name}</strong>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Bairros e convite final */}
      <section className="near">
        <Rose className="near-rose" />
        <div className="wrap">
          <h2 className="reveal">Atendo perto de você</h2>
          <ul className="reveal">
            {NEIGHBORHOODS.map((bairro) => {
              const page = neighborhoodPage(bairro);
              return <li key={bairro}>{page ? <Link to={`${page.path}/`}>{bairro}</Link> : <span>{bairro}</span>}</li>;
            })}
          </ul>
          <div className="near-cta reveal">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-wa shine justify-center">
              <MessageCircle size={22} aria-hidden="true" /> Agendar pelo WhatsApp
            </a>
            <span>Mora em outro bairro? Consulte pelo WhatsApp.</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
