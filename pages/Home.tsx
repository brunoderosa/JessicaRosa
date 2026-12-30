import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Star, ExternalLink, BadgeCheck, GraduationCap, CalendarDays, Home as HomeIcon } from 'lucide-react';
import { SERVICES_DATA, CONTACT_INFO, NEIGHBORHOODS } from '../constants';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';
import { NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_LANDING } from '../lib/landing';
import { pageHref } from '../lib/seo';
import { useEffects } from '../lib/effects';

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

const Home: React.FC = () => {
  useEffects();
  const whatsappHref = whatsappLink('Olá Jessica! Vi seu site e gostaria de mais informações sobre o atendimento de fisioterapia em casa.');

  const featuredServices = SERVICES_DATA.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-28 md:pt-36 pb-12 md:pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-5 lg:order-2">
            <div data-fx-foto className="hero-photo relative max-w-sm sm:max-w-md mx-auto lg:max-w-none">
              <div className="aspect-[4/3] sm:aspect-[4/4] lg:aspect-[4/5] rounded-[1.75rem] overflow-hidden shadow-[0_30px_60px_-25px_rgba(120,60,70,0.45)]">
                {/* No celular a foto aparece cortada em 4:3: versão já recortada e mais leve */}
                <picture>
                  <source media="(max-width: 639px)" srcSet="/images/jessica-rosa-fisioterapeuta-celular.webp" width={768} height={576} />
                  <img
                    src="/images/jessica-rosa-fisioterapeuta.webp" width={853} height={1280}
                    alt="Jessica Rosa, fisioterapeuta"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-[50%_15%]"
                  />
                </picture>
              </div>
              <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-5 py-4 items-center gap-3">
                <BadgeCheck size={26} className="text-primary" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="font-bold text-[#2D1A1E]">CREFITO-3</p>
                  <p className="text-sm text-[#6E5A5D]">384266-F</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:order-1">
            <span className="inline-block bg-rose-light text-primary font-semibold text-sm px-4 py-2 rounded-full">
              Fisioterapia em casa · Zona Sul de SP
            </span>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4rem] text-[#2D1A1E] text-balance">
              Fisioterapia e Pilates <em className="text-primary">no conforto da sua casa.</em>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-[#6E5A5D] leading-relaxed max-w-xl">
              <strong className="text-[#3D2B2E] font-semibold">Fisioterapia</strong>, <strong className="text-[#3D2B2E] font-semibold">Mat Pilates</strong> e <strong className="text-[#3D2B2E] font-semibold">Terapias Manuais</strong> com a fisioterapeuta Jessica Rosa, na Saúde, Vila Mariana, Jabaquara e região.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-wa justify-center">
                <MessageCircle size={22} aria-hidden="true" /> Agendar avaliação
              </a>
              <Link to={pageHref(RoutePath.Services)} className="btn-outline justify-center">
                Ver serviços
              </Link>
            </div>
            <Link to={pageHref(RoutePath.Reviews)} className="mt-6 inline-flex items-center gap-2 text-[#6E5A5D] hover:text-primary transition-colors">
              <span className="text-[#E0A800] tracking-[0.1em]" aria-hidden="true">★★★★★</span>
              <span><strong className="text-[#3D2B2E]"><span data-count="5" data-decimals="1">5,0</span> no Google</strong> · mais de <span data-count="50">50</span> avaliações</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Faixa de confiança */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 -mt-2 mb-20 md:mb-28">
        <ul className="reveal bg-white rounded-[1.5rem] shadow-[0_15px_40px_-25px_rgba(120,60,70,0.45)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-6 md:p-8">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="shrink-0 w-10 h-10 rounded-full bg-rose-light text-primary flex items-center justify-center">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="leading-snug">
                <strong className="block text-[#2D1A1E] font-semibold">{title}</strong>
                <span className="text-sm text-[#6E5A5D]">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 mb-20 md:mb-28">
        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="eyebrow">Sobre a especialista</p>
            <h2 className="text-4xl md:text-5xl text-[#2D1A1E] leading-tight">
              Dra. <em className="text-primary">Jessica Rosa</em>
            </h2>
            <p className="mt-5 text-lg text-[#6E5A5D] leading-relaxed">
              Fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo, com prática clínica desde o estágio. Transformo o cuidado tradicional em uma experiência personalizada de <strong className="text-[#3D2B2E]">reabilitação e bem-estar.</strong>
            </p>
            <Link to={pageHref(RoutePath.About)} className="mt-6 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Conheça a Jessica <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <blockquote className="bg-rose-light rounded-[1.75rem] p-8 md:p-10">
            <p className="font-serif italic text-2xl md:text-3xl text-[#2D1A1E] leading-snug">
              "Meu objetivo não é apenas tratar uma dor, mas devolver a liberdade do movimento a cada paciente."
            </p>
            <footer className="mt-5 text-[#6E5A5D] font-semibold">Jessica Rosa · Fisioterapeuta</footer>
          </blockquote>
        </div>
      </section>

      {/* Serviços */}
      <section className="bg-rose-soft py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="reveal flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10">
            <div>
              <p className="eyebrow">Especialidades</p>
              <h2 className="text-4xl md:text-5xl text-[#2D1A1E] leading-tight">Como posso te ajudar</h2>
              <p className="mt-3 text-lg text-[#6E5A5D]">Tratamentos individuais, planejados para a sua rotina.</p>
            </div>
            <Link to={pageHref(RoutePath.Services)} className="btn-outline self-start md:self-auto">
              Ver todos os serviços <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                to={pageHref(SERVICE_ID_TO_LANDING[service.id])}
                className="reveal card-lift group bg-white rounded-[1.5rem] p-3 pb-6 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[1.1rem]">
                  <img src={service.cardImage ?? service.image} alt={service.cardImageAlt ?? service.imageAlt} width={1200} height={900} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 mx-3 text-2xl text-[#2D1A1E] group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="mt-2 mx-3 text-[#6E5A5D] leading-relaxed">{service.description}</p>
                <span className="mt-4 mx-3 inline-flex items-center gap-2 text-primary font-semibold">
                  Saiba mais <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-28">
        <div className="reveal mb-10">
          <p className="eyebrow">Passo a passo</p>
          <h2 className="text-4xl md:text-5xl text-[#2D1A1E] leading-tight">Como funciona</h2>
          <p className="mt-3 text-lg text-[#6E5A5D]">Simples, sem deslocamento e sem sala de espera.</p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal">
              <span className="w-11 h-11 rounded-full bg-rose-light text-primary font-bold flex items-center justify-center">{i + 1}</span>
              <h3 className="mt-4 text-xl font-sans font-semibold tracking-normal text-[#2D1A1E]">{s.title}</h3>
              <p className="mt-2 text-[#6E5A5D] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link to={pageHref(RoutePath.HowItWorks)} className="reveal mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
          Ver detalhes e dúvidas frequentes <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      {/* Google + região */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          <div className="reveal card-lift lg:col-span-2 bg-white rounded-[1.75rem] p-8 md:p-10 shadow-[0_15px_40px_-25px_rgba(120,60,70,0.45)] flex flex-col">
            <Star size={30} className="text-[#E0A800]" fill="currentColor" aria-hidden="true" />
            <p className="mt-4 font-serif text-6xl text-[#2D1A1E] leading-none"><span data-count="5" data-decimals="1">5,0</span></p>
            <p className="mt-2 text-[#6E5A5D] font-semibold">Mais de <span data-count="50">50</span> avaliações no Google</p>
            <p className="mt-4 text-[#6E5A5D] leading-relaxed flex-grow">Veja o que os pacientes contam sobre o atendimento, escrito por eles no perfil do Google.</p>
            <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link to={pageHref(RoutePath.Reviews)} className="btn-dark justify-center">Ver avaliações</Link>
              <a href={CONTACT_INFO.googleMapsReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-primary font-semibold py-2">
                Abrir no Google <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal lg:col-span-3 bg-dark text-white rounded-[1.75rem] p-8 md:p-10 flex flex-col gap-6">
            <div>
              <p className="text-[#E9C4CB] font-semibold">Bairros atendidos</p>
              <h2 className="mt-1 text-3xl md:text-4xl leading-tight">Atendo perto de você</h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {NEIGHBORHOODS.map((bairro) => {
                const page = neighborhoodPage(bairro);
                return (
                  <li key={bairro}>
                    {page ? (
                      <Link to={`${page.path}/`} className="inline-block px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold hover:bg-white/20 transition-colors">{bairro}</Link>
                    ) : (
                      <span className="inline-block px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold">{bairro}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto flex flex-col sm:flex-row sm:items-center gap-4">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-wa justify-center">
                <MessageCircle size={22} aria-hidden="true" /> Agendar pelo WhatsApp
              </a>
              <span className="text-white/75 text-sm">Mora em outro bairro? Consulte pelo WhatsApp.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
