import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, ChevronDown, ClipboardList, Home, MessageCircle, Repeat } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { SITE_URL } from '../lib/seo';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';

const STEPS = [
  {
    icon: MessageCircle,
    title: 'Você manda uma mensagem',
    text: 'Pelo WhatsApp, conte o que está sentindo, se tem exames ou indicação médica, seu bairro e os horários em que pode ser atendido.',
  },
  {
    icon: CalendarCheck,
    title: 'Combinamos o dia',
    text: 'Confirmo se atendo na sua região e marcamos a avaliação. O endereço completo só é pedido depois de marcar.',
  },
  {
    icon: ClipboardList,
    title: 'Avaliação na sua casa',
    text: 'Conversamos sobre sua história de saúde, avalio seus movimentos no seu ambiente e definimos juntos os objetivos.',
  },
  {
    icon: Repeat,
    title: 'Plano e acompanhamento',
    text: 'Combinamos a frequência das sessões e as orientações para os outros dias. O plano é revisto conforme a evolução.',
  },
];

// Respostas sem números nem valores (COFFITO Res. 424/2013, art. 40). Revisar com a Jessica.
export const HOW_IT_WORKS_FAQ = [
  {
    q: 'Quanto tempo dura cada sessão?',
    a: 'Cada sessão dura 50 minutos.',
  },
  {
    q: 'O que eu preciso ter em casa?',
    a: 'Só um espaço livre do tamanho de um tapete de yoga, com um pouco de folga em volta. Para a drenagem linfática e a massagem, um espaço para a maca portátil, que tem mais ou menos o tamanho de uma cama de solteiro. Use roupas confortáveis.',
  },
  {
    q: 'Você leva o material do Pilates?',
    a: 'Sim. Eu levo o tapete e os acessórios usados na aula. Você não precisa comprar nada para começar.',
  },
  {
    q: 'Como faço para agendar?',
    a: `Pelo WhatsApp (11) 99250-1384. Os atendimentos são de segunda a sexta, das 7h às 20h, e aos sábados, das 7h às 12h. As mensagens são respondidas todos os dias.`,
  },
  {
    q: 'Quais bairros você atende?',
    a: 'Saúde, Bosque da Saúde, Praça da Árvore, Mirandópolis, Vila Mariana, Vila Clementino, Jabaquara, Cursino, Chácara Inglesa, Vila Gumercindo, Planalto Paulista, Moema e arredores. Para outros bairros, consulte pelo WhatsApp.',
  },
  {
    q: 'Quanto custa a fisioterapia em casa?',
    a: 'O valor depende do tipo de atendimento (fisioterapia, Pilates, drenagem ou massagem), da frequência das sessões e do bairro. Me conte pelo WhatsApp o que você precisa e onde mora, e eu passo o valor antes de marcarmos a avaliação. Cada sessão é individual, dura 50 minutos e já inclui o deslocamento e o material que eu levo. O atendimento é particular, com recibo para você pedir reembolso, se o seu plano oferecer.',
  },
  {
    q: 'O atendimento é por convênio?',
    a: 'Não. O atendimento é particular. Se o seu plano de saúde reembolsa fisioterapia, você recebe recibo dos atendimentos e pode solicitar o reembolso diretamente ao plano, de acordo com as regras dele.',
  },
  {
    q: 'Preciso de pedido médico?',
    a: 'Não é obrigatório para fazer a avaliação. Mas, se você tiver pedido médico, laudos ou exames, separe para a primeira sessão. Alguns planos exigem o pedido para reembolsar.',
  },
  {
    q: 'E se eu precisar desmarcar?',
    a: 'Avise pelo WhatsApp com a maior antecedência possível, para remarcarmos e liberar o horário para outro paciente.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/como-funciona/#faq`,
  mainEntity: HOW_IT_WORKS_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const HowItWorks: React.FC = () => {
  const wa = whatsappLink('Olá Jessica! Vi seu site e gostaria de agendar uma avaliação em casa.');
  return (
    <div className="pt-28 md:pt-32 pb-16 bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-14">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-[13px] font-bold tracking-[0.04em]">
            <Home size={16} />
            <span>Atendimento em casa</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-[#2D1A1E] leading-[0.95] tracking-tight font-serif">
            Como funciona o <span className="text-primary italic">atendimento</span>
          </h1>
          <p className="text-lg text-[#6E5A5D] leading-relaxed font-medium">
            Do primeiro contato às sessões na sua casa: tudo o que você precisa saber antes de agendar.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bg-white p-8 rounded-[1.25rem] border border-primary/10 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-rose-soft rounded-2xl flex items-center justify-center text-primary">
                  <s.icon size={26} />
                </div>
                <span className="text-4xl font-serif font-bold text-primary/15">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="text-xl font-bold font-serif italic text-[#2D1A1E] mb-3">{s.title}</h2>
              <p className="text-[#6E5A5D] text-[15px] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>

        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2D1A1E] font-serif tracking-tight mb-8 text-center">
            Perguntas <span className="text-primary italic">frequentes</span>
          </h2>
          <div className="space-y-3">
            {HOW_IT_WORKS_FAQ.map((item) => (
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

        <div className="rounded-[1.75rem] bg-[#2D1A1E] p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-serif italic font-bold text-white leading-tight">Ficou alguma dúvida?</p>
            <p className="text-white/70">Jessica Rosa · Fisioterapeuta · {CONTACT_INFO.crefito}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-[#2D1A1E] transition-all">
              <MessageCircle size={18} /> Falar pelo WhatsApp
            </a>
            <Link to={`${RoutePath.Services}/`} className="inline-flex items-center justify-center gap-2 text-white/80 font-bold px-4 py-4 hover:text-primary">
              Ver serviços <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
