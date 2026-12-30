import React from 'react';
import { GraduationCap, Sparkles, Home, ShieldCheck, HeartPulse, Quote, CheckCircle2, Clock, Backpack, ReceiptText } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-16 animate-in fade-in slide-in-from-bottom-5 duration-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section - About */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center mb-16">
          <div className="lg:col-span-5 relative group">
            <div className="relative z-10 aspect-[4/5] rounded-[1.75rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(197,134,145,0.2)] border border-primary/30 p-2 bg-white transition-transform duration-700 group-hover:scale-[1.02]">
              <img referrerPolicy="no-referrer"
                src="/images/jessica-rosa-fisioterapeuta.webp" width={853} height={1280}
                alt="Jessica Rosa, fisioterapeuta"
                className="w-full h-full object-cover object-top rounded-[1.75rem]"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-[60px]" />
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-3 px-6 py-2 rounded-full bg-primary/10 text-primary text-[13px] font-bold tracking-[0.04em]">
                <Sparkles size={16} />
                <span>Propósito & Humanização</span>
              </div>
              <h1 className="text-5xl md:text-[4.25rem] font-bold text-[#2D1A1E] leading-[0.9] tracking-tight text-balance">
                Jessica Rosa, <br/><span className="text-primary italic font-serif">fisioterapeuta em casa.</span>
              </h1>
            </div>

            <div className="relative pl-10 border-l-4 border-primary/20">
              <Quote className="absolute -left-5 -top-5 text-primary/20" size={40} />
              <p className="text-xl md:text-3xl font-serif italic text-[#2D1A1E] leading-tight">
                "Acredito que o verdadeiro movimento começa quando o paciente se sente compreendido em sua totalidade."
              </p>
            </div>

            <p className="text-lg text-[#6E5A5D] leading-relaxed font-medium max-w-2xl opacity-90">
              Sou <strong>Jessica Rosa</strong>, fisioterapeuta (CREFITO-3 384266-F), e atendo na casa dos meus pacientes na zona sul de São Paulo. Minha formação técnica é a base para o seu bem-estar.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-3 px-5 py-3 bg-white rounded-xl border border-primary/10 shadow-sm">
                <CheckCircle2 size={16} className="text-primary" />
                <span className="text-[13px] font-bold  text-[#2D1A1E]">Pós-graduada pela São Camilo</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 bg-white rounded-xl border border-primary/10 shadow-sm">
                <CheckCircle2 size={16} className="text-primary" />
                <span className="text-[13px] font-bold  text-[#2D1A1E]">Ortopedia e Traumatologia</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 bg-white rounded-xl border border-primary/10 shadow-sm">
                <CheckCircle2 size={16} className="text-primary" />
                <span className="text-[13px] font-bold  text-[#2D1A1E]">CREFITO-3 384266-F</span>
              </div>
            </div>
          </div>
        </div>

        {/* Por que escolhi a fisioterapia: texto curto + fatos em cartões */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif tracking-tight leading-tight">
              Por que escolhi a fisioterapia <span className="text-primary italic">e o atendimento em casa</span>
            </h2>
            <p className="text-lg text-[#4A3A3D] leading-relaxed">
              Escolhi a fisioterapia para acompanhar de perto a evolução de cada pessoa: o primeiro passo sem muleta,
              a escada subida sem medo, a dor que deixa de mandar na rotina.
            </p>
            <p className="text-lg text-[#4A3A3D] leading-relaxed">
              E escolhi atender em casa porque, para quem acabou de operar, está com dor ou tem dificuldade para sair,
              o deslocamento já é um obstáculo. No seu ambiente, adapto os exercícios à vida real.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: Clock, title: 'Sessões de 50 minutos', text: 'Individuais, com atenção só para você.' },
              { icon: Backpack, title: 'Eu levo o material', text: 'Tapete, acessórios e maca portátil.' },
              { icon: ReceiptText, title: 'Recibo para reembolso', text: 'Para pedir ao seu plano de saúde, quando ele oferece.' },
              { icon: GraduationCap, title: 'Pós em Ortopedia e Traumatologia', text: 'Centro Universitário São Camilo.' },
              { icon: Sparkles, title: 'Pilates certificado', text: 'Para força, postura e autonomia entre as sessões.' },
              { icon: Home, title: 'Fisioterapeuta desde 2023', text: 'Atendimento só em domicílio, na zona sul de SP.' },
            ].map((item) => (
              <div key={item.title} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-[1.25rem] border border-primary/10 shadow-sm">
                <div className="w-11 h-11 shrink-0 bg-rose-soft rounded-xl flex items-center justify-center text-primary">
                  <item.icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-[15px] sm:text-base font-bold text-[#2D1A1E] leading-snug tracking-normal">{item.title}</h3>
                  <p className="text-[13px] sm:text-sm text-[#6E5A5D] leading-snug sm:leading-relaxed mt-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Commitment Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-16">
           <div className="relative rounded-[1.75rem] overflow-hidden shadow-xl min-h-[400px]">
              <img referrerPolicy="no-referrer" 
                src="/images/fisioterapeuta-atendimento-domiciliar.webp" width={1400} height={1050} loading="lazy" decoding="async"
                alt="Imagem ilustrativa: fisioterapeuta chega para o atendimento na casa da paciente, com tapete e materiais" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
           </div>
           
           <div className="relative rounded-[1.75rem] bg-[#2D1A1E] p-12 text-left shadow-xl flex flex-col justify-center">
            <div className="space-y-8 relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white font-serif italic leading-[1.1] tracking-tight">
                Qualidade de vida em <span className="text-primary">cada detalhe.</span>
              </h2>
              <p className="text-white/60 text-base font-medium leading-relaxed">
                Cada sessão é planejada após uma avaliação criteriosa, respeitando o seu ritmo e limitações.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <HeartPulse className="text-primary" size={18} />
                  <p className="text-[13px] font-bold  text-white/40">Cuidado Individual</p>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-primary" size={18} />
                  <p className="text-[13px] font-bold  text-white/40">Ética Profissional</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;