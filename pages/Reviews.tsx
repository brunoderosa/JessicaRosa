import React from 'react';
import { ExternalLink, MessageCircle, Star } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { whatsappLink } from '../lib/whatsapp';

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

const Stars: React.FC<{ n: number; size?: number }> = ({ n, size = 18 }) => (
  <div className="flex gap-1" aria-label={`${n} de 5 estrelas`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={size} className={i < n ? 'text-amber-400 fill-amber-400' : 'text-primary/20'} />
    ))}
  </div>
);

const Reviews: React.FC = () => {
  const reviewsUrl = CONTACT_INFO.googleMapsReviewUrl;
  return (
    <div className="pt-28 md:pt-32 pb-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-12">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em]">
            <Star size={16} />
            <span>Avaliações no Google</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#2D1A1E] leading-[0.95] tracking-tighter font-serif">
            O que dizem no <span className="text-primary italic">Google</span>
          </h1>
          <p className="text-lg text-[#6E5A5D] leading-relaxed font-medium">
            As avaliações ficam no perfil da Jessica Rosa no Google, escritas pelos próprios pacientes.
          </p>
        </div>

        <div className="rounded-[3rem] bg-rose-soft/60 border border-primary/10 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-6">
            <p className="text-7xl font-serif font-black text-[#2D1A1E] leading-none">5,0</p>
            <div className="space-y-2">
              <Stars n={5} size={22} />
              <p className="text-[#6E5A5D] font-bold">Mais de 50 avaliações no Google</p>
            </div>
          </div>
          <a
            href={reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#3D2B2E] text-white px-8 py-4 rounded-xl font-bold hover:bg-primary transition-all shadow-xl"
          >
            Ler as avaliações no Google <ExternalLink size={18} />
          </a>
        </div>

        {GOOGLE_REVIEWS.length > 0 && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {GOOGLE_REVIEWS.map((r) => (
              <li key={r.name} className="bg-white p-8 rounded-[2.5rem] border border-primary/10 shadow-sm space-y-4">
                <Stars n={r.stars} />
                <p className="text-[#2D1A1E] leading-relaxed">“{r.text}”</p>
                <p className="text-sm font-bold text-[#6E5A5D]">{r.name}{r.date ? ` · ${r.date}` : ''} · avaliação no Google</p>
              </li>
            ))}
          </ul>
        )}

        <div className="text-center space-y-4">
          <p className="text-[#6E5A5D] font-medium">Já foi atendido pela Jessica? Sua avaliação no Google ajuda outras pessoas a encontrarem o atendimento.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
              Deixar uma avaliação <ExternalLink size={16} />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#2D1A1E] font-bold hover:text-primary">
              <MessageCircle size={16} /> Agendar pelo WhatsApp
            </a>
          </div>
          <p className="text-xs font-bold text-[#6E5A5D]/80 pt-4">Jessica Rosa · Fisioterapeuta · {CONTACT_INFO.crefito}</p>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
