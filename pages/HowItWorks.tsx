import React from 'react';
import { Chamada, LinhaLink, Perguntas, Reembolso } from '../components/Blocos';
import Foto from '../components/Foto';
import { CONTACT_INFO } from '../constants';
import { pageHref, SITE_URL } from '../lib/seo';
import { whatsappLink } from '../lib/whatsapp';
import { RoutePath } from '../types';

const STEPS = [
  {
    title: 'Você manda uma mensagem',
    text: 'Pelo WhatsApp, conte o que está sentindo, se tem exames ou indicação médica, seu bairro e os horários em que pode ser atendido.',
  },
  {
    title: 'Combinamos o dia',
    text: 'Confirmo se atendo na sua região e marcamos a avaliação. O endereço completo só é pedido depois de marcar.',
  },
  {
    title: 'Avaliação na sua casa',
    text: 'Conversamos sobre sua história de saúde, avalio seus movimentos no seu ambiente e definimos juntos os objetivos.',
  },
  {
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

const HowItWorks: React.FC = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <section className="pag">
      <div className="duo comfoto">
        <div>
          <span className="olho">Atendimento em casa</span>
          <h1>Como funciona <em>o atendimento</em></h1>
          <p className="intro">Do primeiro contato às sessões na sua casa: tudo o que você precisa saber antes de agendar.</p>
        </div>
        <div className="foto p32">
          <Foto src="/images/jessica-rosa-planejando-atendimento.webp" width={1400} height={933} principal alt="Jessica Rosa sorrindo à mesa, escrevendo em um caderno" />
        </div>
      </div>
      <ol className="passos4">
        {STEPS.map((s) => <li key={s.title}><h2>{s.title}</h2><p>{s.text}</p></li>)}
      </ol>
    </section>

    <section className="semtopo">
      <div className="duv">
        <div className="lado">
          <h2>Perguntas <em>frequentes</em></h2>
          <Reembolso />
          <div className="mais"><LinhaLink para={pageHref(RoutePath.Services)}>Ver serviços</LinhaLink></div>
        </div>
        <Perguntas itens={HOW_IT_WORKS_FAQ} primeiraAberta />
      </div>
    </section>

    <section className="semtopo">
      <Chamada
        titulo={<>Ficou <em>alguma dúvida?</em></>}
        texto={`Jessica Rosa, fisioterapeuta, ${CONTACT_INFO.crefito}`}
        href={whatsappLink('Olá Jessica! Vi seu site e gostaria de agendar uma avaliação em casa.')}
        botao="Falar pelo WhatsApp"
      />
    </section>
  </>
);

export default HowItWorks;
