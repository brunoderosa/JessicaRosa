import React from 'react';
import { BotaoWhats } from '../components/Blocos';
import { CONTACT_INFO } from '../constants';
import { whatsappDaPagina } from '../lib/mensagens';
import { RoutePath } from '../types';

export interface GoogleReview {
  name: string; // só o primeiro nome
  date?: string; // só quando o Google mostra a data exata
  stars: number;
  text: string; // trecho sobre o atendimento, sem detalhes de saúde
}

// Só avaliações reais do Google, escolhidas pelo Bruno (prints). Primeiro nome, sem detalhes de saúde
// nem promessa de resultado. Decisão do Bruno ciente do art. 10 V da Res. COFFITO 424/2013.
// Transcritas das gravações do perfil no Google (dez. 2025). Trechos sem detalhes de saúde.
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: 'Denise',
    stars: 5,
    text: 'A Jéssica ministra exercícios específicos de acordo com cada paciente, sempre demonstrando muito conhecimento, responsabilidade, paciência e empatia. Super recomendo seu trabalho.',
  },
  {
    name: 'Pérola',
    stars: 5,
    text: 'A Jéssica é um anjo, super pontual, muito profissional e comprometida com seu trabalho. Pode confiar.',
  },
  {
    name: 'Maria Regina',
    stars: 5,
    text: 'Profissional competente e muito dedicada. Ama a sua profissão, que é muito importante. Responsável e atenta a todo os movimentos necessários de seus pacientes. Recomendo muito seu trabalho.',
  },
  {
    name: 'Daniele',
    stars: 5,
    text: 'A Jéssica é extremamente atenciosa e competente, tem um repertório grande de exercícios o que deixa tudo mais dinâmico!',
  },
  {
    name: 'Camila',
    stars: 5,
    text: 'Recomendo sem dúvidas, uma profissional sensacional! focada, atenciosa, excelente no que faz.',
  },
  {
    name: 'Carolina',
    stars: 5,
    text: 'Fiz aulas de pilates com a Jé e ela é ótima! Super técnica e atenciosa, com foco no seu desenvolvimento.',
  },
];

const Reviews: React.FC = () => {
  const noGoogle = { href: CONTACT_INFO.googleMapsReviewUrl, target: '_blank', rel: 'noopener noreferrer' };
  return (
    <section className="pag aval">
      <span className="olho">Avaliações no Google</span>
      <h1>O que dizem no <em>Google</em></h1>
      <p className="intro">As avaliações ficam no perfil da Jessica Rosa no Google, escritas pelos próprios pacientes.</p>
      <div className="nota5">
        <div>
          <b>5,0</b>
          <p><span className="est" role="img" aria-label="5 de 5 estrelas">★★★★★</span><br />Mais de 50 avaliações no Google</p>
        </div>
        <a className="gg" {...noGoogle}>Ler as avaliações no Google</a>
      </div>
      <ul className="rv todas">
        {[4, 1, 0, 2, 3, 5].map((n) => GOOGLE_REVIEWS[n]).map((r) => (
          <li key={r.name}>
            <span className="est" role="img" aria-label={`${r.stars} de 5 estrelas`}>★★★★★</span>
            <span>{r.text}</span>
            <small>{r.name}<em>{r.date ? `${r.date}, ` : ''}avaliação no Google</em></small>
          </li>
        ))}
      </ul>
      <div className="meio">
        <BotaoWhats href={whatsappDaPagina(RoutePath.Reviews)}>Agendar pelo WhatsApp</BotaoWhats>
        <p className="mais">Já foi atendido pela Jessica? Sua avaliação no Google ajuda outras pessoas a encontrarem o atendimento.</p>
        <div className="txtlinks"><a {...noGoogle}>Deixar uma avaliação</a></div>
        <p>Jessica Rosa, fisioterapeuta, {CONTACT_INFO.crefito}</p>
      </div>
    </section>
  );
};

export default Reviews;
