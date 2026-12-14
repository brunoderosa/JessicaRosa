import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Sparkles, Activity, Star, MapPin, ExternalLink, HeartPulse } from 'lucide-react';
import { SERVICES_DATA, CONTACT_INFO, CREDENTIALS, NEIGHBORHOODS } from '../constants';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';
import { NEIGHBORHOOD_LANDINGS } from '../lib/landing';

const neighborhoodPage = (bairro: string) =>
  NEIGHBORHOOD_LANDINGS.find((p) => p.label.includes(bairro) || (bairro === 'Vila da Saúde' && p.path.endsWith('-saude')));

const Home: React.FC = () => {
  const whatsappHref = whatsappLink('Olá Jessica! Vi seu site e gostaria de mais informações sobre o atendimento de fisioterapia em casa.');

  const featuredServices = SERVICES_DATA.slice(0, 3);

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-28 pb-12 hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            <div className="lg:col-span-7 flex flex-col space-y-8 md:space-y-12 animate-fade-up">
              {/* Badge superior */}
              <div className="inline-flex self-start items-center space-x-3 px-5 py-2 rounded-full glass border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                <Sparkles size={14} className="animate-pulse" />
                <span>Fisioterapia em casa · Zona Sul de SP</span>
              </div>
              
              {/* Título Principal */}
              <h1 className="text-5xl md:text-[5.5rem] font-black text-[#2D1A1E] leading-[0.9] tracking-tighter text-balance">
                Reconecte-se <br/>com seu <br/><span className="text-primary italic font-serif">bem-estar.</span>
              </h1>

              {/* Versão Mobile/Tablet da Imagem */}
              <div className="lg:hidden relative w-full max-w-sm mx-auto my-4 animate-fade-up" style={{ animationDelay: '0.1s' }}>
                <div className="relative z-10 aspect-[4/5] rounded-[3.5rem] shadow-[0_30px_60px_-15px_rgba(197,134,145,0.25)] border border-primary/20 p-2 bg-white transform rotate-1">
                  <img referrerPolicy="no-referrer" 
                    src="/images/jessica-rosa-fisioterapeuta.webp" width={853} height={1280} 
                    alt="Jessica Rosa, fisioterapeuta" 
                    className="w-full h-full object-cover object-top rounded-[3rem]" 
                  />
                  <div className="absolute bottom-6 -right-2 bg-white p-4 rounded-[2rem] shadow-xl flex items-center gap-3 border border-primary/5 z-20">
                     <HeartPulse size={20} className="text-primary" />
                     <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase text-[#2D1A1E] leading-none mb-1">CREFITO-3</span>
                        <span className="text-[9px] font-bold uppercase text-primary leading-none">384266-F</span>
                     </div>
                  </div>
                </div>
              </div>

              {/* Descrição e Botões */}
              <div className="space-y-6 md:space-y-8">
                <p className="text-lg md:text-xl text-[#6E5A5D] leading-relaxed max-w-xl font-medium tracking-tight opacity-90">
                  <strong className="text-[#3D2B2E] font-bold">Fisioterapia</strong>, <strong className="text-[#3D2B2E] font-bold">Mat Pilates</strong> e <strong className="text-[#3D2B2E] font-bold">Terapias Manuais</strong> no conforto da sua casa, na Saúde, Vila Mariana, Jabaquara e região.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-[#3D2B2E] text-white px-10 py-6 rounded-2xl font-bold text-lg btn-shadow flex items-center justify-center gap-4 hover:bg-primary transition-all duration-500">
                    <MessageSquare size={22} aria-hidden="true" /> Agendar Avaliação
                  </a>
                  <Link to={RoutePath.Services} className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px] hover:gap-4 transition-all group">
                    Explorar Especialidades <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Hero Image - Versão Desktop com Borda Branca Corrigida */}
            <div className="hidden lg:block lg:col-span-5 relative w-full animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative z-10 aspect-[4/5] overflow-visible rounded-[4rem] md:rounded-[5rem] shadow-[0_40px_80px_-20px_rgba(197,134,145,0.2)] border border-primary/30 p-2 bg-white transform rotate-1 hover:rotate-0 transition-transform duration-1000">
                <div className="w-full h-full overflow-hidden rounded-[3.5rem] md:rounded-[4.5rem]">
                  <img referrerPolicy="no-referrer" 
                    src="/images/jessica-rosa-fisioterapeuta.webp" width={853} height={1280} 
                    alt="Jessica Rosa, fisioterapeuta" 
                    className="w-full h-full object-cover object-top scale-105" 
                  />
                </div>
                <div className="absolute bottom-10 -right-8 bg-white p-8 rounded-[3rem] shadow-[0_20px_40px_rgba(0,0,0,0.15)] flex items-center gap-5 border border-primary/5 animate-in slide-in-from-right-4 duration-1000 delay-500 max-w-[280px] z-20">
                   <div className="text-primary">
                      <HeartPulse size={32} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[13px] font-black uppercase tracking-wider text-[#2D1A1E]">CREFITO-3</span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-primary">384266-F</span>
                   </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Presentation Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 text-primary font-black text-[10px] uppercase tracking-[0.4em]">
                <div className="w-10 h-px bg-primary" />
                <span>Sobre a Especialista</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#2D1A1E] font-serif leading-tight tracking-tighter">
                Dra. <span className="text-primary italic">Jessica Rosa</span>
              </h2>
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-[#6E5A5D] leading-relaxed font-medium">
                  Fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo, com prática clínica desde o estágio. Transformo o cuidado tradicional em uma experiência personalizada de <strong>reabilitação e bem-estar.</strong>
                </p>
                <div className="p-6 md:p-7 bg-rose-soft/80 rounded-[2rem] border-l-[8px] border-primary/20 italic font-serif text-[#2D1A1E] shadow-sm leading-snug relative overflow-hidden">
                  <p className="text-lg md:text-xl tracking-tight max-w-xl">
                    "Meu objetivo não é apenas tratar uma dor, mas devolver a <br className="hidden lg:block"/> liberdade do movimento a cada paciente."
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {CREDENTIALS.map((stat, idx) => (
                <div 
                  key={idx} 
                  className={`p-10 rounded-[3.5rem] flex flex-col items-center justify-center gap-3 transition-all hover:-translate-y-1 duration-500 shadow-xl ${
                    idx === 0 
                      ? 'bg-primary text-white col-span-2 py-12 relative overflow-hidden' 
                      : 'bg-white border border-primary/5 col-span-2 sm:col-span-1 px-6'
                  }`}
                >
                  {idx === 0 && (
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none opacity-30" />
                  )}
                  <p className={`font-serif italic font-black tracking-tighter leading-none ${
                    idx === 0 ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl text-[#2D1A1E]'
                  }`}>
                    {stat.value}
                  </p>
                  <p className={`text-[10px] font-black uppercase tracking-[0.5em] text-center ${
                    idx === 0 ? 'text-white/80' : 'text-[#6E5A5D] opacity-70'
                  }`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-24 bg-rose-soft/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-[0.4em]">
                <Activity size={18} />
                <span>Especialidades</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#2D1A1E] font-serif tracking-tighter leading-tight">
                Como posso <br/><span className="text-primary italic">te ajudar?</span>
              </h2>
            </div>
            <Link to={RoutePath.Services} className="bg-[#3D2B2E] text-white px-10 py-5 rounded-xl font-black text-[10px] uppercase tracking-[0.4em] hover:bg-primary transition-all shadow-xl">
              Ver Todas Especialidades
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredServices.map((service) => (
              <div key={service.id} className="group bg-white rounded-[3.5rem] overflow-hidden border border-primary/5 shadow-sm flex flex-col hover:shadow-2xl transition-all duration-700">
                <div className="aspect-[4/3] overflow-hidden relative p-4">
                  <img referrerPolicy="no-referrer" src={service.cardImage ?? service.image} alt={service.cardImageAlt ?? service.imageAlt} width={1200} height={900} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-[2.5rem] group-hover:scale-105 transition-transform duration-[5s]" />
                </div>
                <div className="p-10 pt-4 flex-grow flex flex-col">
                  <h3 className="text-lg md:text-xl font-bold text-[#3D2B2E] font-serif italic tracking-tighter mb-4 group-hover:text-primary transition-colors leading-none whitespace-nowrap">
                    {service.title}
                  </h3>
                  <p className="text-[#6E5A5D] leading-relaxed font-medium mb-8 text-sm opacity-80 line-clamp-3">
                    {service.description}
                  </p>
                  <Link to={`${RoutePath.Services}#${service.id}`} className="mt-auto inline-flex items-center gap-4 text-primary text-[10px] font-black uppercase tracking-[0.4em] group-hover:gap-6 transition-all">
                    <span>Ver Detalhes</span>
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google + região */}
      <section className="py-28 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.4em]">
              <MapPin size={14} aria-hidden="true" />
              <span>Atendimento em domicílio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D1A1E] font-serif tracking-tight">
              Perto de <span className="text-primary italic">você.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto px-4">

            {/* Avaliações no Google */}
            <div className="bg-white p-8 md:p-10 rounded-[3.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-primary/5 flex flex-col gap-8 h-full group hover:shadow-xl transition-all duration-500">
              <div className="w-14 h-14 bg-[#FDFBFB] rounded-2xl flex items-center justify-center text-[#B58A91] border border-[#F2E4E6] group-hover:scale-105 transition-transform duration-500">
                <Star size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div className="space-y-4 flex-grow">
                <h3 className="text-3xl md:text-4xl font-bold font-serif text-[#3D2B2E] tracking-tight leading-none italic">
                  Avaliações <br/>no Google
                </h3>
                <p className="text-[#6E5A5D] text-base leading-relaxed font-medium">
                  Veja o que os pacientes contam sobre o atendimento no perfil do Google.
                </p>
              </div>

              <a
                href={CONTACT_INFO.googleMapsReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2D1A1E] text-white py-5 rounded-full font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#3D2B2E]/90 transition-all shadow-lg"
              >
                Ver avaliações <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>

            {/* Bairros atendidos */}
            <div className="bg-primary px-8 py-10 md:p-10 rounded-[3.5rem] text-white flex flex-col gap-6 h-full shadow-[0_30px_60px_-15px_rgba(197,134,145,0.3)] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none opacity-20" />
              <div className="relative z-10 space-y-2">
                <p className="text-xs font-black uppercase tracking-[0.3em] opacity-90">Bairros atendidos</p>
                <h3 className="text-2xl md:text-3xl font-serif italic font-medium leading-tight tracking-tight">
                  Saúde, Vila Mariana, Jabaquara e região
                </h3>
              </div>
              <ul className="relative z-10 flex flex-wrap gap-2">
                {NEIGHBORHOODS.map((bairro) => (
                  <li key={bairro} className="px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-sm font-bold">
                    {neighborhoodPage(bairro) ? (
                      <Link to={`${neighborhoodPage(bairro)!.path}/`} className="hover:underline">{bairro}</Link>
                    ) : (
                      bairro
                    )}
                  </li>
                ))}
              </ul>
              <p className="relative z-10 text-sm font-medium opacity-90">
                Mora em outro bairro? <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="underline font-bold">Consulte pelo WhatsApp</a>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
