import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SERVICES_DATA, CONTACT_INFO, NEIGHBORHOODS } from '../constants';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';
import { NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_LANDING } from '../lib/landing';
import { pageHref } from '../lib/seo';
import LazyVideo from '../components/LazyVideo';
import { GOOGLE_REVIEWS } from './Reviews';

// Vila da Saúde fica na página "Saúde e Bosque da Saúde"
const NEARBY_PAGE: Record<string, string> = {
  'Vila da Saúde': '/fisioterapia-domiciliar-saude',
};

const neighborhoodPage = (bairro: string) =>
  NEIGHBORHOOD_LANDINGS.find((p) => p.label.includes(bairro) || p.path === NEARBY_PAGE[bairro]);

const TRUST = [
  { title: 'CREFITO-3 384266-F', text: 'Registro profissional' },
  { title: 'Pós em Ortopedia', text: 'e Traumatologia · São Camilo' },
  { title: 'Fisioterapeuta desde 2023', text: 'Seg–Sex 7h–20h · Sáb 7h–12h' },
  { title: 'Vai até você', text: 'Atendimento individual em casa' },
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

const Home: React.FC = () => {
  const whatsappHref = whatsappLink('Olá Jessica! Vi seu site e gostaria de mais informações sobre o atendimento de fisioterapia em casa.');

  return (
    <div className="home">
      <section className="top">
        <div className="wrap top-grid">
          <div className="top-photo">
            <picture>
              <source media="(max-width: 639px)" srcSet="/images/jessica-rosa-fisioterapeuta-celular.webp" width={768} height={576} />
              <img src="/images/jessica-rosa-fisioterapeuta.webp" width={853} height={1280} alt="Jessica Rosa, fisioterapeuta" fetchPriority="high" />
            </picture>
          </div>
          <div className="top-text">
            <h1>Fisioterapia e Pilates no conforto da sua casa.</h1>
            <p className="top-lead">
              <strong>Fisioterapia</strong>, <strong>Mat Pilates</strong> e <strong>Terapias Manuais</strong> com a fisioterapeuta Jessica Rosa, na Saúde, Vila Mariana, Jabaquara e região.
            </p>
            <div className="top-cta">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <MessageCircle size={20} aria-hidden="true" /> Agendar avaliação
              </a>
              <Link to={pageHref(RoutePath.Services)} className="link">Ver serviços</Link>
            </div>
            <p className="top-google"><strong>5,0 no Google</strong>, com <Link to={pageHref(RoutePath.Reviews)} className="underline underline-offset-4 decoration-1">mais de 50 avaliações</Link></p>
          </div>
        </div>
      </section>

      <section className="facts">
        <div className="wrap">
          <ul>
            {TRUST.map(({ title, text }) => <li key={title}><strong>{title}</strong>{text}</li>)}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap two reveal">
          <h2>Dra. Jessica Rosa</h2>
          <div className="about-text">
            <p>
              Fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo, com prática clínica desde o estágio. Transformo o cuidado tradicional em uma experiência personalizada de <strong>reabilitação e bem-estar.</strong>
            </p>
            <p>Meu objetivo não é apenas tratar uma dor, mas devolver a liberdade do movimento a cada paciente.</p>
            <Link to={pageHref(RoutePath.About)} className="link">Conheça a Jessica</Link>
          </div>
        </div>
      </section>

      <section className="grey">
        <div className="wrap two">
          <div className="side reveal">
            <h2>Como posso te ajudar</h2>
            <p>Tratamentos individuais, planejados para a sua rotina.</p>
            <Link to={pageHref(RoutePath.Services)} className="link">Ver todos os serviços</Link>
          </div>
          <ul className="services-list reveal">
            {SERVICES_DATA.map((service) => (
              <li key={service.id}>
                <Link to={SERVICE_ID_TO_LANDING[service.id] ? pageHref(SERVICE_ID_TO_LANDING[service.id]) : `${pageHref(RoutePath.Services)}#${service.id}`} className="service">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="reveal">
            <h2>Como é na prática</h2>
            <p className="mt-2">Trechos de atendimentos reais, na casa dos pacientes.</p>
          </div>
          <ul className="clips reveal">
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

      <section className="grey">
        <div className="wrap two">
          <div className="side reveal">
            <h2>Como funciona</h2>
            <p>Simples, sem deslocamento e sem sala de espera.</p>
            <Link to={pageHref(RoutePath.HowItWorks)} className="link">Ver detalhes e dúvidas frequentes</Link>
          </div>
          <ol className="steps reveal">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <h3>{i + 1}. {s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap two">
          <div className="side reveal">
            <h2>5,0 no Google</h2>
            <p>Mais de 50 avaliações no Google, escritas pelos próprios pacientes.</p>
            <Link to={pageHref(RoutePath.Reviews)} className="link">Ver avaliações</Link><br />
            <a href={CONTACT_INFO.googleMapsReviewUrl} target="_blank" rel="noopener noreferrer" className="link !mt-0">Abrir no Google</a>
          </div>
          <div className="reviews reveal">
            {GOOGLE_REVIEWS.slice(0, 4).map((r) => (
              <blockquote key={r.name}>
                <p>{r.text}</p>
                <footer>{r.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="grey">
        <div className="wrap two">
          <h2 className="reveal">Atendo perto de você</h2>
          <div className="reveal">
            <ul className="areas">
              {NEIGHBORHOODS.map((bairro) => {
                const page = neighborhoodPage(bairro);
                return <li key={bairro}>{page ? <Link to={`${page.path}/`} className="link">{bairro}</Link> : bairro}</li>;
              })}
            </ul>
            <div className="near-cta">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <MessageCircle size={20} aria-hidden="true" /> Agendar pelo WhatsApp
              </a>
              <span>Mora em outro bairro? Consulte pelo WhatsApp.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
