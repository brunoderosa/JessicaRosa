import { Service } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'ortopedica',
    title: 'Fisioterapia Ortopédica',
    description: 'Cuidar do sistema musculoesquelético, ajudando a recuperar movimentos e aliviar dores.',
    fullDescription: 'A fisioterapia ortopédica é uma especialidade voltada para cuidar do sistema musculoesquelético, ajudando pacientes a recuperar movimentos, aliviar dores e retomar qualidade de vida. Atuação voltada para o tratamento de dores de origem ortopédica.',
    image: '/images/fisioterapia-ortopedica-joelho-tapete-sala.webp',
    imageAlt: 'Imagem ilustrativa: fisioterapeuta dobra o joelho de um paciente deitado no tapete da sala, com parede de tijolos e poltrona amarela ao fundo',
    cardImage: '/images/fisioterapia-joelho-em-casa.webp',
    cardImageAlt: 'Imagem ilustrativa: mãos da fisioterapeuta avaliando o joelho de um paciente no sofá',
    benefits: ['Tratamento de dores ortopédicas', 'Recuperação de movimentos', 'Melhora da qualidade de vida']
  },
  {
    id: 'geriatria',
    title: 'Fisioterapia em Geriatria',
    description: 'Cuidado focado na saúde do idoso, promovendo autonomia e prevenção de quedas.',
    fullDescription: 'A fisioterapia geriátrica é voltada para o cuidado da saúde de pessoas idosas, promovendo autonomia, prevenção de quedas e alívio de dores. Por meio de exercícios específicos, técnicas de fortalecimento e reeducação postural, ajuda a manter a mobilidade, preservar a independência e melhorar a qualidade de vida.',
    image: '/images/fisioterapia-idosos-domiciliar.webp',
    imageAlt: 'Imagem ilustrativa: fisioterapeuta acompanha treino de marcha de uma idosa em casa',
    cardImage: '/images/exercicio-idoso-faixa-elastica.webp',
    cardImageAlt: 'Imagem ilustrativa: idoso faz exercício com faixa elástica na poltrona de casa',
    benefits: ['Prevenção de quedas', 'Manutenção da autonomia', 'Fortalecimento muscular']
  },
  {
    id: 'pilates',
    title: 'Mat Pilates Domiciliar',
    description: 'Método original no solo focado em força, flexibilidade e consciência corporal.',
    fullDescription: 'O Mat Pilates é a forma original do método Pilates, realizada no solo com auxílio de um tapete, e tem como objetivo melhorar força, flexibilidade e consciência corporal. Ideal para quem busca condicionamento físico, prevenção de lesões e melhora da postura.',
    image: '/images/mat-pilates-com-faixa-elastica.webp',
    imageAlt: 'Imagem ilustrativa: fisioterapeuta corrige a postura de uma aluna em exercício de Mat Pilates com faixa elástica, na sala de casa',
    cardImage: '/images/pilates-ponte-com-bola.webp',
    cardImageAlt: 'Imagem ilustrativa: exercício de ponte com bola de Pilates em um terraço',
    benefits: ['Melhora da postura', 'Condicionamento físico', 'Prevenção de lesões']
  },
  {
    id: 'drenagem',
    title: 'Terapias Manuais – Drenagem Linfática',
    description: 'Técnica manual para eliminação de toxinas e redução de inchaços.',
    fullDescription: 'A drenagem linfática é uma técnica manual que estimula o sistema linfático, ajudando na eliminação de toxinas, redução de inchaços e melhora da circulação. Além de promover sensação de leveza, contribui para a recuperação pós-operatória e favorece a saúde da pele.',
    image: '/images/drenagem-linfatica.webp',
    imageAlt: 'Imagem ilustrativa: drenagem linfática em maca portátil, no quarto do paciente',
    benefits: ['Recuperação pós-operatória', 'Combate à retenção de líquidos', 'Melhora da circulação']
  },
  {
    id: 'massagem',
    title: 'Massagem Relaxante',
    description: 'Cuidado para corpo e mente, aliviando tensões e devolvendo energia.',
    fullDescription: 'A massagem relaxante é o cuidado que seu corpo e mente merecem. Alivia tensões, reduz o estresse e devolve energia para o seu dia. Ideal para quem busca um momento de reconexão e bem-estar profundo.',
    image: '/images/massagem-relaxante.webp',
    imageAlt: 'Imagem ilustrativa: massagem relaxante nas costas, em maca portátil na varanda',
    benefits: ['Alívio de tensões musculares', 'Redução do estresse', 'Renovação de energias']
  }
];

export const CREDENTIALS = [
  { label: 'Pós-graduação em Ortopedia', value: 'São Camilo' },
  { label: 'Registro profissional', value: 'CREFITO-3' },
  { label: 'Inscrição', value: '384266-F' },
];

export const NEIGHBORHOODS = [
  'Praça da Árvore',
  'Vila da Saúde',
  'Mirandópolis',
  'Bosque da Saúde',
  'Vila Clementino',
  'Vila Mariana',
  'Cursino',
  'Jabaquara',
  'Chácara Inglesa',
  'Vila Gumercindo',
  'Planalto Paulista',
];

export const CONTACT_INFO = {
  phone: '5511992501384', 
  email: 'fisiojessicarosa@outlook.com',
  instagram: '@fisiojessicarosa',
  crefito: 'CREFITO-3 384266-F',
  location: 'Atendimento domiciliar na Saúde, Vila Mariana, Jabaquara e região (zona sul de São Paulo)',
  cta: 'agendar uma avaliação',
  googleMapsReviewUrl: 'https://share.google/kU5XUqrows3YDNBrN'
};