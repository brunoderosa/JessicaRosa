import React from 'react';
import { GraduationCap, Award, Stethoscope, Sparkles, Home, ShieldCheck, HeartPulse, Quote, CheckCircle2 } from 'lucide-react';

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

        {/* Por que escolhi a fisioterapia (rascunho para a Jessica revisar) */}
        <section className="max-w-3xl mb-16 space-y-5 text-lg text-[#4A3A3D] leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif tracking-tight">
            Por que escolhi a fisioterapia <span className="text-primary italic">e o atendimento em casa</span>
          </h2>
          <p>
            Escolhi a fisioterapia porque gosto de acompanhar de perto a evolução de cada pessoa: o primeiro passo sem
            muleta, a escada que volta a ser subida sem medo, a dor que deixa de mandar na rotina. É uma profissão em que
            o conhecimento técnico e a escuta andam juntos, e as duas coisas fazem diferença no resultado.
          </p>
          <p>
            Muita gente adia o tratamento porque sair de casa já é um esforço: quem acabou de operar, quem está com dor,
            quem é idoso ou depende de alguém para se deslocar. Por isso escolhi atender em casa. Além de tirar esse
            obstáculo, ver o paciente no próprio ambiente me ajuda a adaptar os exercícios à vida real, da altura da cama
            à escada do sobrado.
          </p>
          <p>
            Sou fisioterapeuta desde 2023 e fiz pós-graduação em Ortopedia e Traumatologia pela São Camilo, para me
            aprofundar na reabilitação de dores, lesões e cirurgias. Também sou certificada em Pilates, que uso para
            fortalecer, melhorar a postura e dar ao paciente autonomia para seguir se cuidando entre as sessões.
          </p>
          <p>
            Cada sessão dura 50 minutos e é só sua. Levo o tapete, os acessórios e a maca portátil, e você recebe recibo
            dos atendimentos para pedir reembolso ao plano de saúde, quando ele oferece.
          </p>
        </section>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: GraduationCap, title: 'Formação', text: 'Fisioterapeuta desde 2023, com pós-graduação em Ortopedia e Traumatologia pelo Centro Universitário São Camilo.' },
            { icon: Stethoscope, title: 'Experiência', text: 'Foco em Reabilitação Ortopédica e Geriatria, com protocolos baseados em evidências.' },
            { icon: Home, title: 'Home Care', text: 'Atendimento exclusivo em domicílio na Saúde, Vila Mariana, Jabaquara e bairros próximos.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-[1.75rem] border border-primary/5 shadow-lg group hover:-translate-y-2 transition-all">
              <div className="w-14 h-14 bg-rose-soft rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <item.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold font-serif italic text-[#2D1A1E] mb-3">{item.title}</h3>
              <p className="text-[#6E5A5D] text-sm leading-relaxed opacity-80">{item.text}</p>
            </div>
          ))}
        </div>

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