import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SERVICES_DATA } from '../constants';
import { whatsappLink } from '../lib/whatsapp';
import { Link } from 'react-router-dom';
import { NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_LANDING, SERVICE_ID_TO_EXTRA_LANDING, LANDING_BY_PATH } from '../lib/landing';
import { Check, ArrowRight, Sparkles, Quote } from 'lucide-react';

const Services: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="pt-28 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12 max-w-4xl mx-auto space-y-4 animate-fade-up">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-[13px] font-bold tracking-[0.04em] shadow-sm">
            <Sparkles size={16} />
            <span>Atendimento em domicílio</span>
          </div>
          <h1 className="text-4xl md:text-[4.5rem] font-bold text-[#2D1A1E] tracking-tight leading-[0.85] text-balance">
            Fisioterapia e Pilates <span className="text-primary italic font-serif">em casa.</span>
          </h1>
          <p className="text-[#6E5A5D] text-lg font-medium leading-relaxed max-w-2xl mx-auto opacity-80">
            Tratamentos baseados em evidências científicas, na sua casa, na Saúde, Vila Mariana e região.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-12 lg:space-y-16">
          {SERVICES_DATA.map((service, idx) => (
            <div 
              key={service.id} 
              id={service.id}
              className={`scroll-mt-32 flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center animate-fade-up`}
            >
              <div className="w-full lg:w-1/2 relative group">
                <div className="aspect-[1.3/1] rounded-[1.75rem] overflow-hidden shadow-lg border border-primary/20 p-2 bg-white relative">
                  <img referrerPolicy="no-referrer" 
                    src={service.image} 
                    alt={service.imageAlt} width={1400} height={1050} loading="lazy" decoding="async"
                    className="w-full h-full object-cover rounded-[1.25rem] transition-transform duration-[6s] group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-serif text-primary/10 font-bold leading-none">{String(idx + 1).padStart(2, '0')}</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif italic tracking-tight leading-tight">{service.title}</h2>
                  </div>
                  <p className="text-lg text-[#6E5A5D] leading-relaxed font-medium opacity-90">
                    {service.fullDescription}
                  </p>
                </div>

                {service.benefits && (
                  <div className="space-y-2">
                    <p className="text-[13px] font-bold tracking-[0.04em] text-primary">Indicado para:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center space-x-3 text-[#2D1A1E] text-xs font-bold bg-rose-soft/60 p-3 rounded-xl border border-primary/5">
                          <Check className="text-primary shrink-0" size={14} strokeWidth={3} />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <a
                    href={whatsappLink(`Olá Jessica! Vi seu site e gostaria de saber mais sobre ${service.title} em casa.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#3D2B2E] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-primary transition-all shadow-xl group"
                  >
                    Solicitar Orçamento <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-2 transition-transform" />
                  </a>
                  {SERVICE_ID_TO_LANDING[service.id] && (
                    <Link
                      to={`${SERVICE_ID_TO_LANDING[service.id]}/`}
                      className="mt-4 sm:mt-0 sm:ml-6 inline-flex items-center gap-2 text-primary text-sm font-bold hover:underline"
                    >
                      Saiba mais sobre {LANDING_BY_PATH[SERVICE_ID_TO_LANDING[service.id]].label.toLowerCase()}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                  {SERVICE_ID_TO_EXTRA_LANDING[service.id] && (
                    <Link
                      to={`${SERVICE_ID_TO_EXTRA_LANDING[service.id]}/`}
                      className="mt-4 sm:mt-0 sm:ml-6 inline-flex items-center gap-2 text-primary text-sm font-bold hover:underline"
                    >
                      {LANDING_BY_PATH[SERVICE_ID_TO_EXTRA_LANDING[service.id]].label}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Atendimento por bairro */}
        <section className="mt-20 rounded-[1.75rem] bg-rose-soft/60 border border-primary/10 p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif tracking-tight mb-3">
            Atendimento em casa <span className="text-primary italic">por bairro</span>
          </h2>
          <p className="text-[#6E5A5D] font-medium mb-6">Veja como funciona o atendimento perto de você.</p>
          <div className="flex flex-wrap gap-3">
            {NEIGHBORHOOD_LANDINGS.map((p) => (
              <Link
                key={p.path}
                to={`${p.path}/`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-primary/20 text-sm font-bold text-[#2D1A1E] hover:bg-primary hover:text-white transition-colors"
              >
                {p.label} <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </section>

        {/* Quote Section */}
        <div className="mt-16 text-center animate-fade-up pb-4">
           <Quote className="text-primary/10 mx-auto mb-4" size={40} />
           <p className="text-2xl md:text-3xl font-serif italic font-bold text-[#2D1A1E] max-w-4xl mx-auto leading-tight px-4">
             “Reconecte-se com seu bem-estar. Cuide do seu corpo com tratamentos personalizados”
           </p>
        </div>
      </div>
    </div>
  );
};

export default Services;