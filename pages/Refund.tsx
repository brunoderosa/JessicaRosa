import React from 'react';
import { Link } from 'react-router-dom';
import { BotaoWhats, Chamada, Perguntas, Trilha } from '../components/Blocos';
import Foto from '../components/Foto';
import { Certo } from '../components/Icones';
import { CONTACT_INFO } from '../constants';
import { whatsappDaPagina } from '../lib/mensagens';
import { pageHref, SITE_URL } from '../lib/seo';
import { RoutePath } from '../types';

// Sem valores nem promessa de reembolso (COFFITO Res. 424/2013). Base: página e cartilha de reembolso da ANS.
const PASSOS = [
  {
    title: 'Pergunte ao seu plano',
    text: 'Antes da primeira sessão, ligue ou use o aplicativo do plano. Pergunte se o seu contrato reembolsa fisioterapia particular feita em casa.',
  },
  {
    title: 'Separe os documentos',
    text: 'Alguns planos pedem o pedido médico, com o motivo do tratamento e o número de sessões. Se o seu pedir, consiga esse papel antes de começar.',
  },
  {
    title: 'Faça as sessões',
    text: 'Você paga o atendimento diretamente a mim e recebe o recibo das sessões que fez.',
  },
  {
    title: 'Envie o pedido',
    text: 'Mande o recibo e os outros documentos pelo aplicativo ou site do plano. A resposta e o pagamento vêm direto do plano para você.',
  },
];

const PERGUNTAR = [
  'Meu contrato tem livre escolha de profissional, com reembolso?',
  'Fisioterapia em casa entra nesse reembolso?',
  'Quanto vocês devolvem por sessão, e há limite de sessões?',
  'Preciso de pedido médico? Ele tem validade?',
  'O que precisa estar escrito no recibo?',
  'Até quando posso enviar, e em quantos dias vocês pagam?',
];

const CUIDADOS = [
  'Guarde uma cópia de tudo: recibos, pedido médico e comprovantes de pagamento.',
  'Anote o número de protocolo quando falar com o plano.',
  'Não passe a senha do plano para ninguém. Quem pede o reembolso é você ou o seu representante legal.',
  'Se o plano negar, peça o motivo por escrito. Dúvidas e reclamações podem ser levadas à ANS, no telefone 0800 701 9656.',
];

const DUVIDAS = [
  {
    q: 'Todo plano de saúde reembolsa fisioterapia particular?',
    a: 'Não. Em geral, o reembolso existe quando o contrato permite escolher um profissional fora da rede, o que os planos chamam de livre escolha. Quem confirma se é o seu caso é o próprio plano.',
  },
  {
    q: 'O plano devolve o valor inteiro?',
    a: 'Depende do contrato. Na livre escolha, o plano costuma devolver até um limite, que pode ser menor do que você pagou. Peça esse valor antes de começar, para se programar.',
  },
  {
    q: 'Você atende direto pelo convênio?',
    a: 'Não. O meu atendimento é particular. Você recebe recibo e pede o reembolso ao plano, de acordo com as regras dele.',
  },
  {
    q: 'Pilates, drenagem e massagem também têm reembolso?',
    a: 'As regras podem ser diferentes das da fisioterapia. Pergunte ao plano sobre cada atendimento antes de começar.',
  },
  {
    q: 'O meu pai é o paciente. Quem pede o reembolso?',
    a: 'O pedido é feito pelo próprio beneficiário do plano ou pelo representante legal dele. Pergunte também ao plano em nome de quem o recibo precisa estar.',
  },
];

const url = `${SITE_URL}${RoutePath.Refund}/`;
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: DUVIDAS.map((d) => ({ '@type': 'Question', name: d.q, acceptedAnswer: { '@type': 'Answer', text: d.a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Reembolso do plano', item: url },
      ],
    },
  ],
};

const Refund: React.FC = () => {
  const wa = whatsappDaPagina(RoutePath.Refund);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className="pag">
        <Trilha itens={[{ nome: 'Início', para: '/' }, { nome: 'Reembolso do plano' }]} />
        <div className="duo comfoto">
          <div>
            <h1>Reembolso de fisioterapia <em>pelo plano de saúde</em></h1>
            <p className="intro">
              O meu atendimento é particular. Alguns planos de saúde devolvem uma parte do que você pagou, conforme o
              contrato. Eu emito o recibo, e você faz o pedido ao plano. Veja como se organizar.
            </p>
            <div className="acao">
              <BotaoWhats href={wa}>Tirar uma dúvida</BotaoWhats>
              <small>Jessica Rosa, fisioterapeuta<br />{CONTACT_INFO.crefito}</small>
            </div>
          </div>
          <div className="foto p43">
            <Foto
              src="/images/fisioterapeuta-atendimento-domiciliar.webp"
              width={1400}
              height={1050}
              sizes="(max-width: 900px) 92vw, 560px"
              principal
              alt="Imagem ilustrativa: paciente abre a porta de casa para a fisioterapeuta, que chega com o tapete e uma sacola"
            />
          </div>
        </div>
        <ol className="passos4">
          {PASSOS.map((s) => <li key={s.title}><h2>{s.title}</h2><p>{s.text}</p></li>)}
        </ol>
      </section>

      <section className="semtopo">
        <div className="tres dois2">
          <div className="bloco r">
            <h2>O que perguntar ao plano</h2>
            <ul className="lista">{PERGUNTAR.map((t) => <li key={t}><Certo /><span>{t}</span></li>)}</ul>
          </div>
          <div className="bloco r">
            <h2>Cuidados que ajudam</h2>
            <ul className="lista">{CUIDADOS.map((t) => <li key={t}><Certo /><span>{t}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="semtopo">
        <div className="duv">
          <div className="lado">
            <h2>Dúvidas sobre <em>o reembolso</em></h2>
            <p className="simples">
              As regras mudam de um contrato para outro. A palavra final é sempre do seu plano.
            </p>
            <div className="txtlinks"><Link to={pageHref(RoutePath.HowItWorks)}>Como funciona o atendimento</Link></div>
          </div>
          <Perguntas itens={DUVIDAS} />
        </div>
      </section>

      <section className="semtopo">
        <Chamada
          titulo={<>Quer saber <em>o valor antes?</em></>}
          texto="Me conte pelo WhatsApp o que você precisa e o seu bairro. Eu passo o valor antes de marcarmos, e você já pode consultar o plano."
          href={wa}
          botao="Falar com a Jessica"
        />
      </section>
    </>
  );
};

export default Refund;
