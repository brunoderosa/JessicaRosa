// Páginas de SEO local: serviços e bairros atendidos.
// Cada página tem texto próprio. Regras: sem promessa de resultado, sem depoimentos,
// sem endereço residencial, sem valores (COFFITO Res. 424/2013).

export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingPage {
  path: string;
  kind: 'servico' | 'bairro';
  /** Nome curto usado em links e no menu de páginas relacionadas. */
  label: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  image?: { src: string; alt: string };
  /** Trechos curtos de atendimentos reais (sem rosto, com autorização do paciente). */
  videos?: { src: string; poster: string; caption: string }[];
  highlights: string[];
  sections: LandingSection[];
  faq: LandingFaq[];
  whatsappMessage: string;
  /** Para o schema Service. */
  serviceType: string;
  areaServed: string[];
  related: string[];
}

export const LANDING_PAGES: LandingPage[] = [
  // ───────────── Serviços ─────────────
  {
    path: '/fisioterapia-domiciliar',
    kind: 'servico',
    label: 'Fisioterapia domiciliar',
    title: 'Fisioterapia Domiciliar na Zona Sul de SP | Jessica Rosa',
    description:
      'Fisioterapia em casa na Saúde, Vila Mariana, Jabaquara e região. Avaliação no seu ambiente, plano individual e acompanhamento por fisioterapeuta CREFITO-3 384266-F.',
    eyebrow: 'Fisioterapia em casa',
    h1: 'Fisioterapia domiciliar na zona sul de São Paulo',
    intro: [
      'Na fisioterapia domiciliar, a sessão acontece onde a sua rotina acontece: na sala, no quarto ou na varanda da sua casa. Você não precisa enfrentar trânsito, estacionamento ou sala de espera, o que faz diferença para quem está com dor, acabou de passar por uma cirurgia ou tem dificuldade para se locomover.',
      'Sou a Jessica Rosa, fisioterapeuta desde 2023, pós-graduada em Ortopedia e Traumatologia pela São Camilo. Atendo de forma particular, indo até a casa do paciente, nos bairros próximos à Praça da Árvore.',
    ],
    image: {
      src: '/images/fisioterapia-ortopedica-joelho-tapete-sala.webp',
      alt: 'Imagem ilustrativa: fisioterapeuta dobra o joelho de um paciente deitado no tapete da sala, com parede de tijolos e poltrona amarela ao fundo',
    },
    videos: [
      { src: '/videos/treino-degrau-espuma.mp4', poster: '/videos/treino-degrau-espuma.jpg', caption: 'Subir e descer do degrau de espuma, para ganhar força e segurança nas escadas.' },
      { src: '/videos/equilibrio-com-cone.mp4', poster: '/videos/equilibrio-com-cone.jpg', caption: 'Equilíbrio com cone, usando o que existe na casa como apoio.' },
    ],
    highlights: ['Avaliação no seu ambiente', 'Plano individual', 'Sem deslocamento para você'],
    sections: [
      {
        heading: 'Como funciona o atendimento',
        bullets: [
          'Primeiro contato pelo WhatsApp: você conta o que está sentindo, se tem exames ou indicação médica, e combinamos dia e horário.',
          'Avaliação na sua casa: entendo sua história, observo como você se movimenta no dia a dia e defino com você os objetivos do tratamento.',
          'Plano de sessões: frequência e exercícios pensados para o seu caso, revistos ao longo do acompanhamento.',
          'Orientações para os dias sem sessão: exercícios simples e ajustes na rotina para você seguir cuidando de si.',
        ],
      },
      {
        heading: 'Para quem é indicada',
        paragraphs: [
          'A fisioterapia domiciliar costuma ser procurada por quem está em reabilitação de lesões e cirurgias ortopédicas, por pessoas com dores na coluna, no ombro ou no joelho que dificultam sair de casa, por idosos que precisam manter força e equilíbrio, e por quem simplesmente prefere a praticidade de ser atendido em casa.',
          'Quando há indicação médica, o tratamento é alinhado a ela. Se for necessário outro tipo de cuidado, oriento você a procurar o profissional adequado.',
        ],
      },
      {
        heading: 'Por que tratar em casa',
        paragraphs: [
          'Ver o paciente no próprio ambiente ajuda a adaptar o tratamento à vida real: a altura da cama, a escada do sobrado, a cadeira em que você trabalha. Os exercícios são feitos com o que existe na casa e com o material que eu levo para a sessão.',
        ],
      },
    ],
    faq: [
      {
        q: 'Preciso de pedido médico para começar?',
        a: 'Não é obrigatório para iniciar a avaliação fisioterapêutica. Se você tiver pedido, laudos ou exames, separe para a primeira sessão, porque eles ajudam a planejar o tratamento.',
      },
      {
        q: 'Preciso ter algum equipamento em casa?',
        a: 'Não. Basta um espaço livre para se movimentar. Eu levo o material necessário para cada sessão.',
      },
      {
        q: 'Quanto custa a fisioterapia em casa?',
        a: 'O valor depende do tipo de atendimento (fisioterapia, Pilates, drenagem ou massagem), da frequência das sessões e do bairro. Me conte pelo WhatsApp o que você precisa e onde mora, e eu passo o valor antes de marcarmos a avaliação. Cada sessão é individual, dura 50 minutos e já inclui o deslocamento e o material que eu levo. O atendimento é particular, com recibo para você pedir reembolso, se o seu plano oferecer.',
      },
      {
        q: 'O atendimento é por convênio?',
        a: 'O atendimento é particular, e você recebe recibo dos atendimentos. Se o seu plano de saúde oferece reembolso para fisioterapia, é só apresentar o recibo conforme as regras dele.',
      },
      {
        q: 'Em quais bairros você atende?',
        a: 'Saúde, Vila Mariana, Jabaquara, Vila Clementino, Mirandópolis, Praça da Árvore, Bosque da Saúde e bairros próximos da zona sul. Se você mora em outro bairro, consulte pelo WhatsApp.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Vi seu site e gostaria de agendar uma avaliação de fisioterapia em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Saúde', 'Vila Mariana', 'Jabaquara', 'Vila Clementino', 'Mirandópolis', 'Praça da Árvore'],
    related: ['/fisioterapia-pos-operatoria', '/fisioterapia-para-idosos', '/fisioterapia-domiciliar-saude'],
  },
  {
    path: '/pilates-em-casa',
    kind: 'servico',
    label: 'Pilates em casa',
    title: 'Mat Pilates em Casa com Fisioterapeuta | Zona Sul de SP',
    description:
      'Aulas individuais de Mat Pilates na sua casa, com fisioterapeuta, na Vila Mariana, Saúde, Moema e região. Só é preciso um espaço do tamanho de um tapete.',
    eyebrow: 'Mat Pilates individual',
    h1: 'Pilates em casa, com aula individual e fisioterapeuta',
    intro: [
      'O Mat Pilates é o Pilates feito no solo, sobre um tapete, com acessórios pequenos como bola, faixa elástica e anel. Por não depender de aparelhos grandes, ele cabe na sala de um apartamento e pode ser feito sem sair de casa.',
      'Nas aulas individuais, cada exercício é escolhido e ajustado para você. Como sou fisioterapeuta, levo em conta dores, lesões anteriores e limitações na hora de montar a aula.',
    ],
    image: {
      src: '/images/mat-pilates-com-faixa-elastica.webp',
      alt: 'Imagem ilustrativa: fisioterapeuta corrige a postura de uma aluna em exercício de Mat Pilates com faixa elástica, na sala de casa',
    },
    highlights: ['Aula individual', 'Acessórios levados por mim', 'Horários a partir das 7h'],
    sections: [
      {
        heading: 'O que é trabalhado nas aulas',
        bullets: [
          'Força do centro do corpo (abdômen, lombar e quadril).',
          'Mobilidade e flexibilidade da coluna e das articulações.',
          'Postura e consciência corporal no dia a dia.',
          'Respiração e controle dos movimentos.',
        ],
      },
      {
        heading: 'Quanto espaço eu preciso?',
        paragraphs: [
          'Um espaço de mais ou menos 2 metros por 1 metro já é suficiente: o tamanho de um tapete de yoga com um pouco de folga em volta. Pode ser a sala, o quarto, a varanda ou a área comum do prédio, se o condomínio permitir.',
        ],
      },
      {
        heading: 'Para quem é',
        paragraphs: [
          'Para quem quer começar uma atividade física com acompanhamento de perto, para quem já fez Pilates em estúdio e prefere a praticidade de casa, e para quem tem alguma dor ou limitação e quer se exercitar com orientação de uma fisioterapeuta.',
        ],
      },
    ],
    faq: [
      {
        q: 'Nunca fiz Pilates. Posso começar em casa?',
        a: 'Pode. A primeira aula começa com uma conversa e uma avaliação dos seus movimentos, e os exercícios são adaptados ao seu nível.',
      },
      {
        q: 'Preciso comprar tapete ou acessórios?',
        a: 'Não. Eu levo o material da aula. Se depois você quiser praticar sozinho entre as aulas, posso indicar o que vale a pena ter.',
      },
      {
        q: 'Qual a diferença entre Mat Pilates e Pilates com aparelhos?',
        a: 'Os princípios são os mesmos. No Mat Pilates o próprio corpo, a gravidade e os acessórios pequenos fazem o papel das molas dos aparelhos, o que permite fazer a aula em casa.',
      },
      {
        q: 'Posso fazer Pilates com dor nas costas?',
        a: 'Depende da causa da dor. Na avaliação eu vejo o que é seguro para o seu caso e, se for preciso, sugiro começar com fisioterapia antes das aulas.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Vi seu site e gostaria de saber sobre as aulas de Mat Pilates em casa.',
    serviceType: 'Mat Pilates domiciliar',
    areaServed: ['Vila Mariana', 'Saúde', 'Moema', 'Vila Clementino', 'Mirandópolis'],
    related: ['/fisioterapia-domiciliar-vila-mariana', '/fisioterapia-domiciliar-moema', '/fisioterapia-domiciliar'],
  },
  {
    path: '/fisioterapia-para-idosos',
    kind: 'servico',
    label: 'Fisioterapia para idosos',
    title: 'Fisioterapia para Idosos em Casa | Saúde, Jabaquara e Região',
    description:
      'Fisioterapia geriátrica em casa: força, equilíbrio e prevenção de quedas no ambiente do idoso. Atendimento na Saúde, Bosque da Saúde, Jabaquara e região.',
    eyebrow: 'Fisioterapia geriátrica',
    h1: 'Fisioterapia para idosos, no conforto de casa',
    intro: [
      'Para muitos idosos, sair de casa para uma sessão de fisioterapia é a parte mais difícil do tratamento: escadas, transporte, espera. No atendimento domiciliar, quem se desloca sou eu, e a sessão acontece no ambiente em que a pessoa vive.',
      'Isso também permite trabalhar exatamente as situações do dia a dia: levantar da poltrona, subir o degrau da entrada, entrar no box do banheiro, caminhar pelo corredor.',
    ],
    image: {
      src: '/images/exercicio-idoso-faixa-elastica.webp',
      alt: 'Imagem ilustrativa: idoso faz exercício com faixa elástica na poltrona de casa',
    },
    videos: [
      { src: '/videos/equilibrio-com-cone.mp4', poster: '/videos/equilibrio-com-cone.jpg', caption: 'Treino de equilíbrio com cone, apoiado no móvel da sala.' },
      { src: '/videos/step-idosa.mp4', poster: '/videos/step-idosa.jpg', caption: 'Subir e descer do step com apoio, para ganhar força e segurança.' },
    ],
    highlights: ['Exercícios no ambiente real', 'Orientação para a família', 'Atenção à prevenção de quedas'],
    sections: [
      {
        heading: 'O que a fisioterapia geriátrica trabalha',
        bullets: [
          'Força muscular, principalmente das pernas, para levantar, sentar e caminhar.',
          'Equilíbrio e marcha, com atenção à prevenção de quedas.',
          'Mobilidade das articulações e alívio de dores.',
          'Autonomia nas atividades do dia a dia.',
        ],
      },
      {
        heading: 'Olhar para a casa também faz parte',
        paragraphs: [
          'Durante as sessões observo pontos da casa que podem aumentar o risco de queda, como tapetes soltos, pouca iluminação no caminho até o banheiro à noite ou falta de apoio no box. Quando faz sentido, sugiro adaptações simples.',
        ],
      },
      {
        heading: 'A família junto',
        paragraphs: [
          'Familiares e cuidadores podem acompanhar as sessões. Assim, aprendem como ajudar com segurança nas transferências e como incentivar os exercícios nos outros dias da semana.',
        ],
      },
    ],
    faq: [
      {
        q: 'Meu pai teve uma queda recente. A fisioterapia pode começar logo?',
        a: 'Depois de uma queda, o primeiro passo é a avaliação médica. Liberado pelo médico, a fisioterapia pode começar, e a avaliação em casa ajuda a entender o que aconteceu e o que trabalhar.',
      },
      {
        q: 'Atende idosos acamados?',
        a: 'Fale comigo pelo WhatsApp contando o caso. Vou explicar se o atendimento domiciliar é adequado e como ele seria.',
      },
      {
        q: 'Um familiar pode marcar e acompanhar?',
        a: 'Sim. Muitas vezes é um filho ou neto quem faz o primeiro contato, e é bem-vindo que alguém da família participe das sessões.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Vi seu site e gostaria de saber sobre fisioterapia em casa para um idoso da família.',
    serviceType: 'Fisioterapia geriátrica domiciliar',
    areaServed: ['Saúde', 'Bosque da Saúde', 'Jabaquara', 'Praça da Árvore', 'Mirandópolis'],
    related: ['/fisioterapia-pos-operatoria', '/fisioterapia-domiciliar-saude', '/fisioterapia-domiciliar-jabaquara'],
  },
  {
    path: '/drenagem-linfatica',
    kind: 'servico',
    label: 'Drenagem linfática',
    title: 'Drenagem Linfática em Casa e Pós-Operatório | Jessica Rosa',
    description:
      'Drenagem linfática manual feita por fisioterapeuta na sua casa, com maca portátil. Atendimento pós-operatório e de rotina na Vila Mariana, Moema, Saúde e região.',
    eyebrow: 'Terapia manual',
    h1: 'Drenagem linfática em casa, feita por fisioterapeuta',
    intro: [
      'A drenagem linfática manual é uma técnica de movimentos suaves e ritmados que estimula a circulação da linfa. Ela é procurada para reduzir a sensação de inchaço e de peso, e é muito usada no pós-operatório, com liberação do cirurgião.',
      'Faço a drenagem na casa do paciente, com maca portátil. No pós-operatório isso evita deslocamentos justamente na fase em que a pessoa está mais desconfortável.',
    ],
    image: {
      src: '/images/drenagem-linfatica.webp',
      alt: 'Imagem ilustrativa: drenagem linfática em maca portátil, no quarto do paciente',
    },
    highlights: ['Maca portátil', 'Pós-operatório com liberação médica', 'Sessões no seu horário'],
    sections: [
      {
        heading: 'No pós-operatório',
        paragraphs: [
          'Depois de cirurgias plásticas e de algumas cirurgias ortopédicas, o cirurgião pode indicar drenagem linfática. As sessões seguem as orientações da equipe que fez a cirurgia, respeitando o tempo de cada fase da recuperação.',
          'Se você ainda vai operar, pode entrar em contato antes para já deixar as primeiras sessões combinadas.',
        ],
      },
      {
        heading: 'Fora do pós-operatório',
        paragraphs: [
          'A drenagem também é procurada por quem sente as pernas pesadas e inchadas no fim do dia, por exemplo depois de muitas horas sentado ou em pé. Na avaliação eu verifico se a técnica é indicada para você.',
        ],
      },
      {
        heading: 'Quando a drenagem não é indicada',
        paragraphs: [
          'Algumas condições, como trombose, infecções ativas e alguns problemas cardíacos e renais, contraindicam a drenagem. Por isso faço perguntas sobre sua saúde antes da primeira sessão.',
        ],
      },
    ],
    faq: [
      {
        q: 'Quantas sessões vou precisar?',
        a: 'Depende do motivo da drenagem e, no pós-operatório, da orientação do cirurgião. Na avaliação combinamos uma frequência inicial e revemos conforme a evolução.',
      },
      {
        q: 'Preciso preparar alguma coisa em casa?',
        a: 'Só um espaço para a maca, que tem mais ou menos o tamanho de uma cama de solteiro. Eu levo maca, lençol e o restante do material.',
      },
      {
        q: 'Drenagem linfática emagrece?',
        a: 'Não. A drenagem atua na circulação de líquidos e não queima gordura. Desconfie de promessas de emagrecimento.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Vi seu site e gostaria de saber sobre drenagem linfática em casa.',
    serviceType: 'Drenagem linfática manual domiciliar',
    areaServed: ['Vila Mariana', 'Moema', 'Saúde', 'Vila Clementino', 'Mirandópolis'],
    related: ['/fisioterapia-pos-operatoria', '/fisioterapia-domiciliar-moema', '/fisioterapia-domiciliar-vila-clementino'],
  },

  {
    path: '/fisioterapia-pos-operatoria',
    kind: 'servico',
    label: 'Fisioterapia pós-operatória',
    title: 'Fisioterapia Pós-Operatória em Casa | Joelho, Quadril e Ombro',
    description:
      'Reabilitação em casa depois de cirurgia de joelho, quadril, ombro ou fratura, com fisioterapeuta pós-graduada em Ortopedia e Traumatologia. Saúde, Vila Mariana e região.',
    eyebrow: 'Reabilitação pós-cirúrgica',
    h1: 'Fisioterapia pós-operatória em casa',
    intro: [
      'Os primeiros dias depois de uma cirurgia ortopédica costumam ser os mais difíceis para sair de casa: a dor ainda incomoda, às vezes é preciso usar muletas ou andador, e entrar e sair do carro vira um desafio. Com a fisioterapia em casa, a reabilitação começa sem esse deslocamento.',
      'Sou a Jessica Rosa, fisioterapeuta pós-graduada em Ortopedia e Traumatologia pela São Camilo. Atendo de forma particular, na casa do paciente, seguindo as orientações do cirurgião em cada fase da recuperação.',
    ],
    image: {
      src: '/images/fisioterapia-joelho-em-casa.webp',
      alt: 'Imagem ilustrativa: mãos da fisioterapeuta avaliando o joelho de um paciente no sofá',
    },
    videos: [
      { src: '/videos/pos-operatorio-caneleira-cone.mp4', poster: '/videos/pos-operatorio-caneleira-cone.jpg', caption: 'Depois da liberação do médico para apoiar o peso: treino com caneleira e cone.' },
      { src: '/videos/treino-degrau-espuma.mp4', poster: '/videos/treino-degrau-espuma.jpg', caption: 'Subir e descer do degrau de espuma, para voltar a usar escadas com segurança.' },
    ],
    highlights: ['Segue as orientações do cirurgião', 'Sem deslocamento no pós-operatório', 'Treino na sua casa real'],
    sections: [
      {
        heading: 'Cirurgias que costumam precisar de fisioterapia',
        bullets: [
          'Joelho: prótese total de joelho, reconstrução do ligamento cruzado anterior (LCA) e cirurgias de menisco.',
          'Quadril: prótese de quadril e cirurgias depois de fratura do fêmur, comuns em pessoas idosas após uma queda.',
          'Ombro: reparo do manguito rotador e cirurgias depois de luxação.',
          'Fraturas operadas ou imobilizadas: tornozelo, punho, braço e perna, depois que o gesso ou a bota são retirados.',
          'Coluna: reabilitação depois de cirurgias, quando liberada pelo médico.',
        ],
      },
      {
        heading: 'Como é a reabilitação em casa',
        paragraphs: [
          'Na primeira visita, faço a avaliação: entendo a cirurgia, as restrições que o médico passou, a dor, o inchaço e o quanto você já consegue se movimentar. A partir disso, montamos juntos os objetivos de cada fase, como dobrar o joelho, voltar a andar sem apoio ou levantar o braço.',
          'As sessões incluem exercícios para recuperar movimento e força, treino de marcha com e sem muletas, técnicas manuais e orientações para os dias sem sessão. Quando o cirurgião indica, a drenagem linfática pode entrar no plano para ajudar no inchaço.',
        ],
      },
      {
        heading: 'A vantagem de treinar no seu ambiente',
        paragraphs: [
          'Em casa, a reabilitação acontece onde você vai usar o movimento: a escada do sobrado, a altura da cama, o banheiro, a cadeira da mesa de jantar. Dá para treinar essas situações de verdade e ajustar o que for preciso para você ganhar segurança e evitar quedas.',
          'Se você ainda vai operar, pode entrar em contato antes da cirurgia. Assim as primeiras sessões já ficam combinadas para quando você voltar do hospital.',
        ],
      },
    ],
    faq: [
      {
        q: 'Quando posso começar a fisioterapia depois da cirurgia?',
        a: 'Quem define é o cirurgião. Em muitas cirurgias de joelho e quadril, a fisioterapia começa logo nos primeiros dias depois da alta. Traga as orientações que você recebeu no hospital para a primeira sessão.',
      },
      {
        q: 'Preciso de pedido médico?',
        a: 'Não é obrigatório para a avaliação, mas no pós-operatório é importante ter as orientações do cirurgião, como restrições de movimento e de apoio do peso. O tratamento segue essas orientações.',
      },
      {
        q: 'Quantas sessões vou precisar?',
        a: 'Depende da cirurgia, da sua condição antes de operar e de como o corpo responde. Na avaliação combinamos uma frequência inicial e revemos conforme a evolução.',
      },
      {
        q: 'O plano de saúde reembolsa?',
        a: 'O atendimento é particular, e você recebe recibo das sessões. Se o seu plano oferece reembolso para fisioterapia, é só apresentar o recibo conforme as regras dele.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Vi seu site e gostaria de agendar fisioterapia pós-operatória em casa.',
    serviceType: 'Fisioterapia pós-operatória domiciliar',
    areaServed: ['Saúde', 'Vila Mariana', 'Jabaquara', 'Vila Clementino', 'Mirandópolis', 'Praça da Árvore', 'Moema'],
    related: ['/fisioterapia-domiciliar', '/drenagem-linfatica', '/fisioterapia-para-idosos'],
  },

  // ───────────── Bairros ─────────────
  {
    path: '/fisioterapia-domiciliar-vila-mariana',
    kind: 'bairro',
    label: 'Vila Mariana',
    title: 'Fisioterapia e Pilates em Casa na Vila Mariana | Jessica Rosa',
    description:
      'Fisioterapeuta que atende em casa na Vila Mariana: fisioterapia ortopédica, Mat Pilates e drenagem linfática no seu apartamento, de manhã cedo ou à noite.',
    eyebrow: 'Vila Mariana',
    h1: 'Fisioterapia e Pilates em casa na Vila Mariana',
    intro: [
      'Na Vila Mariana, a maioria dos atendimentos acontece em apartamento, muitas vezes encaixada antes ou depois do expediente. Por isso os horários começam às 7h e vão até as 20h, de segunda a sexta, além do sábado de manhã.',
      'Em vez de atravessar o bairro até uma clínica ou estúdio, você faz a sessão na sua sala, e o tempo que seria gasto no deslocamento fica para você.',
    ],
    highlights: ['Atendimento em apartamento', 'Das 7h às 20h', 'Sábado de manhã'],
    sections: [
      {
        heading: 'O que mais procuram aqui',
        bullets: [
          'Mat Pilates individual na sala do apartamento, sem precisar de aparelhos.',
          'Fisioterapia para dores no pescoço, nas costas e nos ombros de quem passa muitas horas sentado ou em home office.',
          'Reabilitação depois de lesões no esporte ou na corrida.',
          'Drenagem linfática no pós-operatório.',
        ],
      },
      {
        heading: 'Pouco espaço não é problema',
        paragraphs: [
          'Para o Pilates e a maioria dos exercícios de fisioterapia basta a área de um tapete. Para a drenagem, a maca portátil cabe em um quarto ou na sala. Se o prédio tiver espaço de academia ou salão e o condomínio permitir, também dá para usar.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: [
          'Vila Clementino, Mirandópolis, Chácara Inglesa e Paraíso. Se você está em outro ponto da região, consulte pelo WhatsApp.',
        ],
      },
    ],
    faq: [
      {
        q: 'Você atende em toda a Vila Mariana?',
        a: 'Atendo na maior parte do bairro. Me mande sua rua pelo WhatsApp que confirmo a disponibilidade. Seu endereço completo só é necessário depois de marcar.',
      },
      {
        q: 'Dá para fazer a sessão antes do trabalho?',
        a: 'Sim, os horários começam às 7h. Os primeiros horários da manhã e os do fim da tarde costumam ser os mais procurados, então vale combinar com antecedência.',
      },
      {
        q: 'O porteiro precisa liberar sua entrada?',
        a: 'Basta avisar a portaria do meu nome no dia da sessão, como em qualquer visita.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro na Vila Mariana e gostaria de agendar um atendimento em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Vila Mariana', 'Paraíso', 'Chácara Inglesa'],
    related: ['/pilates-em-casa', '/fisioterapia-domiciliar-vila-clementino', '/fisioterapia-domiciliar-moema'],
  },
  {
    path: '/fisioterapia-domiciliar-saude',
    kind: 'bairro',
    label: 'Saúde e Bosque da Saúde',
    title: 'Fisioterapeuta em Casa na Saúde e Bosque da Saúde | Jessica Rosa',
    description:
      'Fisioterapia domiciliar na Vila da Saúde e no Bosque da Saúde: atendimento a idosos, reabilitação ortopédica e Pilates em casa, perto da Praça da Árvore.',
    eyebrow: 'Saúde e Bosque da Saúde',
    h1: 'Fisioterapia em casa na Saúde e no Bosque da Saúde',
    intro: [
      'A Saúde é o coração da região onde atendo. Fico muito perto da Vila da Saúde e do Bosque da Saúde, o que me permite oferecer mais opções de horário e manter a frequência de sessões que o tratamento pedir.',
      'Nesses bairros há muitas casas e sobrados, e muitos moradores são idosos que vivem há anos no mesmo lugar e querem continuar se movimentando com segurança dentro de casa.',
    ],
    highlights: ['Muito perto de mim', 'Experiência com sobrados e escadas', 'Atendimento a idosos'],
    sections: [
      {
        heading: 'Casas com escada: treinar no lugar certo',
        paragraphs: [
          'Subir e descer a escada do sobrado, passar pelo degrau da garagem ou da entrada: em casa dá para treinar exatamente esses movimentos, com apoio e progressão, em vez de simular em uma clínica.',
        ],
      },
      {
        heading: 'Atendimentos mais comuns na região',
        bullets: [
          'Fisioterapia para idosos: força, equilíbrio e prevenção de quedas.',
          'Reabilitação depois de fraturas e cirurgias ortopédicas.',
          'Dores na coluna e nos joelhos que atrapalham as tarefas da casa.',
          'Mat Pilates para quem quer manter o corpo ativo.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: [
          'Praça da Árvore, Mirandópolis, Vila Gumercindo, Cursino e Planalto Paulista.',
        ],
      },
    ],
    faq: [
      {
        q: 'Qual a frequência das sessões?',
        a: 'Depende do caso. Definimos na avaliação e ajustamos ao longo do tratamento. Como fico perto, é mais fácil encaixar mais de uma sessão por semana quando for necessário.',
      },
      {
        q: 'Atende aos sábados?',
        a: 'Sim, aos sábados das 7h às 12h, além de segunda a sexta das 7h às 20h.',
      },
      {
        q: 'Posso marcar para minha mãe, que mora sozinha?',
        a: 'Pode. Combinamos tudo com você pelo WhatsApp, e depois de cada fase do tratamento conto como ela está evoluindo.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro na Saúde e gostaria de agendar um atendimento em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Vila da Saúde', 'Bosque da Saúde', 'Vila Gumercindo'],
    related: ['/fisioterapia-para-idosos', '/fisioterapia-domiciliar-praca-da-arvore', '/fisioterapia-domiciliar-jabaquara'],
  },
  {
    path: '/fisioterapia-domiciliar-praca-da-arvore',
    kind: 'bairro',
    label: 'Praça da Árvore e Mirandópolis',
    title: 'Fisioterapia em Casa na Praça da Árvore e Mirandópolis | Jessica Rosa',
    description:
      'Fisioterapeuta que atende a partir da Praça da Árvore, em casa, em Mirandópolis e arredores. Mais horários e atendimento próximo para tratamentos frequentes.',
    eyebrow: 'Praça da Árvore e Mirandópolis',
    h1: 'Fisioterapia em casa na Praça da Árvore e em Mirandópolis',
    intro: [
      'Atendo a partir da Praça da Árvore, então este é o lugar onde estou mais perto dos pacientes. Para quem mora aqui ou em Mirandópolis, o deslocamento é curto e fica mais fácil encontrar um horário que funcione na sua semana.',
      'Isso ajuda principalmente nos tratamentos que pedem sessões frequentes, como as primeiras semanas depois de uma cirurgia ortopédica.',
    ],
    highlights: ['Base da Jessica', 'Mais flexibilidade de horários', 'Bom para sessões frequentes'],
    sections: [
      {
        heading: 'Quando a proximidade faz diferença',
        bullets: [
          'Pós-operatório, quando o início do tratamento não pode esperar.',
          'Tratamentos com duas ou três sessões por semana.',
          'Remarcações: se surgir um imprevisto, é mais fácil encontrar outro horário.',
          'Pacientes que precisam de horários no começo da manhã ou no início da noite.',
        ],
      },
      {
        heading: 'Serviços disponíveis',
        paragraphs: [
          'Fisioterapia ortopédica, fisioterapia para idosos, Mat Pilates individual, drenagem linfática e massagem relaxante, todos na sua casa.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: [
          'Vila da Saúde, Bosque da Saúde, Planalto Paulista, Chácara Inglesa e Vila Mariana.',
        ],
      },
    ],
    faq: [
      {
        q: 'Você tem consultório na Praça da Árvore?',
        a: 'Não. O atendimento é sempre na casa do paciente. Como atendo a partir da Praça da Árvore, consigo chegar rápido aos bairros próximos.',
      },
      {
        q: 'Consigo marcar para a mesma semana?',
        a: 'Muitas vezes sim, principalmente para quem mora perto. Mande uma mensagem pelo WhatsApp com os dias e horários que funcionam para você.',
      },
      {
        q: 'Como é a primeira sessão?',
        a: 'Começa com uma conversa sobre o que você sente e sua história de saúde, seguida de uma avaliação dos movimentos. Na mesma sessão já começamos o tratamento e as orientações.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro perto da Praça da Árvore e gostaria de agendar um atendimento em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Praça da Árvore', 'Mirandópolis', 'Planalto Paulista'],
    related: ['/fisioterapia-domiciliar-saude', '/fisioterapia-domiciliar', '/drenagem-linfatica'],
  },
  {
    path: '/fisioterapia-domiciliar-jabaquara',
    kind: 'bairro',
    label: 'Jabaquara',
    title: 'Fisioterapia Domiciliar no Jabaquara | Jessica Rosa',
    description:
      'Atendimento de fisioterapia em casa no Jabaquara e Cursino: reabilitação, fisioterapia para idosos e Pilates, sem precisar se deslocar para uma clínica.',
    eyebrow: 'Jabaquara e Cursino',
    h1: 'Fisioterapia domiciliar no Jabaquara',
    intro: [
      'O Jabaquara tem muitas ruas em ladeira, e para quem está com dor no joelho, se recuperando de uma cirurgia ou tem pouca firmeza para caminhar, chegar até uma clínica pode ser o maior obstáculo do tratamento.',
      'Com a fisioterapia em casa, o esforço da sessão vai para os exercícios e não para o caminho. Atendo no Jabaquara e no Cursino, que ficam próximos da minha região.',
    ],
    highlights: ['Sem ladeira até a clínica', 'Atendimento a toda a família', 'Segunda a sábado'],
    sections: [
      {
        heading: 'Quem costuma procurar',
        bullets: [
          'Idosos que querem manter a independência para sair de casa e fazer as próprias coisas.',
          'Pessoas em reabilitação depois de fraturas, entorses ou cirurgias.',
          'Quem tem dor no joelho ou no quadril e sente dificuldade nas subidas.',
          'Quem quer começar o Mat Pilates sem se deslocar.',
        ],
      },
      {
        heading: 'Treinar para a rua também',
        paragraphs: [
          'Quando o objetivo é voltar a caminhar pelo bairro, o tratamento pode incluir, quando seguro, treinos de caminhada fora de casa, como subir a calçada da rua ou ir até a esquina, sempre com acompanhamento.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Cursino, Vila da Saúde, Bosque da Saúde e Praça da Árvore.'],
      },
    ],
    faq: [
      {
        q: 'Você atende todo o Jabaquara?',
        a: 'Atendo a parte do Jabaquara mais próxima da Saúde e da Praça da Árvore. Mande seu bairro e sua rua pelo WhatsApp que confirmo.',
      },
      {
        q: 'A sessão em casa tem a mesma qualidade da clínica?',
        a: 'A avaliação e os exercícios seguem os mesmos princípios. A diferença é que, em casa, o tratamento é adaptado ao seu ambiente, com o material que eu levo.',
      },
      {
        q: 'Como faço para agendar?',
        a: 'Pelo WhatsApp. Conte o que está acontecendo e os horários em que você está disponível.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro no Jabaquara e gostaria de agendar um atendimento em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Jabaquara', 'Cursino'],
    related: ['/fisioterapia-para-idosos', '/fisioterapia-domiciliar-saude', '/fisioterapia-domiciliar'],
  },
  {
    path: '/fisioterapia-domiciliar-vila-clementino',
    kind: 'bairro',
    label: 'Vila Clementino',
    title: 'Fisioterapia em Casa na Vila Clementino | Jessica Rosa',
    description:
      'Fisioterapia domiciliar na Vila Clementino para continuar a reabilitação em casa depois da alta hospitalar ou de cirurgias ortopédicas. Atendimento particular.',
    eyebrow: 'Vila Clementino',
    h1: 'Fisioterapia em casa na Vila Clementino',
    intro: [
      'A Vila Clementino concentra hospitais e consultórios médicos, e é comum que quem mora aqui precise de fisioterapia ao voltar para casa depois de uma internação ou de uma cirurgia.',
      'Nessa fase, a fisioterapia em casa ajuda a dar continuidade ao que começou no hospital, já no ambiente em que a pessoa vai retomar a rotina.',
    ],
    highlights: ['Continuidade após a alta', 'Alinhado à orientação médica', 'Atendimento particular'],
    sections: [
      {
        heading: 'Depois da alta hospitalar',
        paragraphs: [
          'Na primeira sessão, reviso com você o relatório de alta, os exames e as orientações da equipe médica. A partir daí, montamos um plano para recuperar a força, a mobilidade e a segurança nos movimentos do dia a dia.',
          'Se aparecer algo que precise de avaliação médica, oriento você a procurar sua equipe.',
        ],
      },
      {
        heading: 'Pós-operatório ortopédico',
        bullets: [
          'Cirurgias de joelho, ombro, quadril e coluna, conforme a liberação do cirurgião.',
          'Fraturas tratadas com ou sem cirurgia.',
          'Orientação para uso de muletas, andador e para as transferências (cama, cadeira, banheiro).',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Vila Mariana, Mirandópolis, Planalto Paulista e Moema.'],
      },
    ],
    faq: [
      {
        q: 'O que devo separar para a primeira sessão?',
        a: 'Relatório de alta ou de cirurgia, exames recentes, pedido de fisioterapia (se houver) e a lista de medicamentos em uso.',
      },
      {
        q: 'Quando posso começar depois da cirurgia?',
        a: 'Quem define é o seu cirurgião. Assim que houver liberação, podemos marcar a avaliação. Se quiser, já entre em contato antes da cirurgia para combinar.',
      },
      {
        q: 'Você atende pelo plano de saúde?',
        a: 'O atendimento é particular, com recibo. Se o seu plano tem reembolso, você pode solicitá-lo conforme as regras dele.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro na Vila Clementino e gostaria de agendar fisioterapia em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Vila Clementino'],
    related: ['/fisioterapia-domiciliar', '/drenagem-linfatica', '/fisioterapia-domiciliar-vila-mariana'],
  },
  {
    path: '/fisioterapia-domiciliar-moema',
    kind: 'bairro',
    label: 'Moema',
    title: 'Fisioterapia e Pilates em Casa em Moema | Jessica Rosa',
    description:
      'Fisioterapeuta com atendimento em casa em Moema: Pilates individual, reabilitação ortopédica e drenagem linfática pós-operatória no seu apartamento.',
    eyebrow: 'Moema',
    h1: 'Fisioterapia e Pilates em casa em Moema',
    intro: [
      'Moema fica no limite da minha área de atendimento, por isso os horários aqui são combinados caso a caso. Em compensação, você recebe a sessão inteira no seu apartamento, sem trânsito e sem estacionamento.',
      'Muitos moradores de Moema são ativos, correm ou treinam, e me procuram para tratar uma lesão, voltar com segurança à atividade ou fazer Pilates com orientação individual.',
    ],
    highlights: ['Pilates individual', 'Reabilitação esportiva', 'Horários combinados caso a caso'],
    sections: [
      {
        heading: 'O que mais procuram em Moema',
        bullets: [
          'Fisioterapia para lesões de corrida e de treino, como dores no joelho, no tornozelo e no quadril.',
          'Mat Pilates individual em casa, para quem não quer depender dos horários de um estúdio.',
          'Drenagem linfática no pós-operatório, com maca portátil.',
          'Reabilitação depois de cirurgias ortopédicas.',
        ],
      },
      {
        heading: 'Voltar à atividade com segurança',
        paragraphs: [
          'Na reabilitação de lesões, o trabalho vai além do alívio da dor: incluímos força, mobilidade e controle do movimento, e planejamos com você a volta gradual ao treino.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Vila Clementino, Indianópolis, Planalto Paulista e Vila Mariana.'],
      },
    ],
    faq: [
      {
        q: 'Você atende em toda Moema?',
        a: 'Atendo principalmente a parte de Moema mais próxima da Vila Clementino e do Planalto Paulista. Mande sua rua pelo WhatsApp para eu confirmar.',
      },
      {
        q: 'Posso fazer Pilates e fisioterapia juntos?',
        a: 'Pode. Em muitos casos começamos com fisioterapia e, conforme a evolução, a aula passa a ter mais exercícios de Pilates.',
      },
      {
        q: 'Atende no condomínio, na academia do prédio?',
        a: 'Sim, se o condomínio permitir. Também dá para fazer no apartamento, basta o espaço de um tapete.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro em Moema e gostaria de saber sobre atendimento em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Moema', 'Indianópolis'],
    related: ['/pilates-em-casa', '/drenagem-linfatica', '/fisioterapia-domiciliar-vila-clementino'],
  },
  {
    path: '/fisioterapia-domiciliar-cursino',
    kind: 'bairro',
    label: 'Cursino',
    title: 'Fisioterapia em Casa no Cursino | Jessica Rosa',
    description:
      'Fisioterapia domiciliar no Cursino: reabilitação, fisioterapia para idosos e treino de escadas e equilíbrio dentro da sua própria casa. Atendimento particular.',
    eyebrow: 'Cursino',
    h1: 'Fisioterapia em casa no Cursino',
    intro: [
      'No Cursino há muitas casas e sobrados, e a escada de casa costuma ser o primeiro obstáculo de quem está com dor, se recuperando de uma cirurgia ou perdendo a firmeza nas pernas.',
      'Atendendo em casa, dá para treinar exatamente a escada, o banheiro e os caminhos que você usa todo dia, e não um ambiente de clínica que você não vai encontrar na sua rotina.',
    ],
    highlights: ['Treino na sua escada', 'Bom para sobrados', 'Segunda a sábado'],
    sections: [
      {
        heading: 'O que costumo atender no Cursino',
        bullets: [
          'Dificuldade para subir e descer escadas por dor no joelho ou no quadril.',
          'Recuperação depois de fraturas ou cirurgias ortopédicas.',
          'Idosos que querem ganhar força e equilíbrio para continuar independentes.',
          'Dor lombar e cervical do dia a dia.',
        ],
      },
      {
        heading: 'A casa como parte do tratamento',
        paragraphs: [
          'Na avaliação, observo como você se movimenta no seu ambiente: a altura dos degraus, onde há corrimão, como é a entrada do banheiro. Com isso, os exercícios ficam ligados ao que você precisa fazer, e posso sugerir ajustes simples para deixar a casa mais segura.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Jabaquara, Vila Gumercindo, Vila da Saúde e Praça da Árvore.'],
      },
    ],
    faq: [
      {
        q: 'Você atende em todo o Cursino?',
        a: 'Atendo principalmente a parte do Cursino mais próxima da Saúde e da Praça da Árvore. Mande sua rua pelo WhatsApp que confirmo.',
      },
      {
        q: 'Preciso de algum equipamento em casa?',
        a: 'Não. Levo o material necessário. Só é preciso um espaço livre do tamanho de um tapete de yoga.',
      },
      {
        q: 'Como agendo?',
        a: 'Pelo WhatsApp. Conte o que está acontecendo e os horários em que você pode ser atendido.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro no Cursino e gostaria de agendar fisioterapia em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Cursino'],
    related: ['/fisioterapia-domiciliar-jabaquara', '/fisioterapia-para-idosos', '/fisioterapia-domiciliar'],
  },
  {
    path: '/fisioterapia-domiciliar-chacara-inglesa',
    kind: 'bairro',
    label: 'Chácara Inglesa',
    title: 'Fisioterapia e Pilates em Casa na Chácara Inglesa | Jessica Rosa',
    description:
      'Fisioterapia e Mat Pilates em casa na Chácara Inglesa, para dores de quem passa o dia sentado, home office e postura. Atendimento individual e particular.',
    eyebrow: 'Chácara Inglesa',
    h1: 'Fisioterapia e Pilates em casa na Chácara Inglesa',
    intro: [
      'A Chácara Inglesa é um bairro tranquilo e residencial, com muita gente que trabalha de casa ou passa boa parte do dia sentada. É comum que as dores no pescoço, nos ombros e na lombar apareçam aos poucos, junto com a rotina.',
      'Com o atendimento em casa, a sessão entra no seu dia sem trânsito, e dá para olhar também a cadeira, a mesa e a posição do computador que você usa todo dia.',
    ],
    highlights: ['Dores de quem trabalha sentado', 'Mat Pilates individual', 'Horário que cabe na rotina'],
    sections: [
      {
        heading: 'Quem costuma procurar',
        bullets: [
          'Quem tem dor cervical, nos ombros ou na lombar ligada ao trabalho sentado.',
          'Quem quer fazer Mat Pilates individual, sem depender dos horários de um estúdio.',
          'Pessoas com tendinites e dores no punho ou no cotovelo.',
          'Quem quer voltar a se exercitar com orientação depois de um tempo parado.',
        ],
      },
      {
        heading: 'Olhar o seu espaço de trabalho',
        paragraphs: [
          'Quando faz sentido, observo como você trabalha e sugiro ajustes simples no posto de trabalho. Junto com os exercícios, isso ajuda a entender o que pode estar contribuindo para a dor.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Vila Mariana, Praça da Árvore, Vila da Saúde e Mirandópolis.'],
      },
    ],
    faq: [
      {
        q: 'Dá para fazer a sessão no horário de almoço?',
        a: 'Depende da agenda da semana. Mande pelo WhatsApp os horários em que você está livre que eu vejo o que encaixa.',
      },
      {
        q: 'Preciso ter aparelhos de Pilates em casa?',
        a: 'Não. O Mat Pilates é feito no solo, e eu levo os acessórios, como bola, faixa elástica e anel.',
      },
      {
        q: 'O atendimento é por convênio?',
        a: 'O atendimento é particular, com recibo. Se o seu plano tem reembolso para fisioterapia, você pode solicitá-lo conforme as regras dele.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro na Chácara Inglesa e gostaria de saber sobre fisioterapia ou Pilates em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Chácara Inglesa'],
    related: ['/pilates-em-casa', '/fisioterapia-domiciliar-vila-mariana', '/fisioterapia-domiciliar'],
  },
  {
    path: '/fisioterapia-domiciliar-vila-gumercindo',
    kind: 'bairro',
    label: 'Vila Gumercindo',
    title: 'Fisioterapia para Idosos em Casa na Vila Gumercindo | Jessica Rosa',
    description:
      'Fisioterapia domiciliar na Vila Gumercindo, com foco em idosos: força, equilíbrio e prevenção de quedas em casa, com orientação para a família.',
    eyebrow: 'Vila Gumercindo',
    h1: 'Fisioterapia em casa na Vila Gumercindo',
    intro: [
      'Muitas famílias da Vila Gumercindo me procuram por causa de um pai, uma mãe ou um avô que começou a andar com menos firmeza, teve uma queda ou passou um tempo internado.',
      'O atendimento em casa evita o deslocamento, que nessa fase costuma ser cansativo, e permite trabalhar o equilíbrio nos lugares onde o risco de queda realmente existe.',
    ],
    highlights: ['Foco em idosos', 'Prevenção de quedas', 'Orientação à família'],
    sections: [
      {
        heading: 'Como é o acompanhamento',
        bullets: [
          'Avaliação da força, do equilíbrio e da marcha, no ambiente da casa.',
          'Exercícios para levantar da cadeira, caminhar e subir degraus com mais segurança.',
          'Orientações para a casa, como tapetes, iluminação e barras de apoio.',
          'Orientação à família ou ao cuidador sobre como ajudar sem tirar a autonomia.',
        ],
      },
      {
        heading: 'A família faz parte',
        paragraphs: [
          'Sempre que possível, alguém da família participa de parte da sessão. Assim, os exercícios e os cuidados continuam nos outros dias da semana, entre uma visita e outra.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Vila da Saúde, Bosque da Saúde, Cursino e Praça da Árvore.'],
      },
    ],
    faq: [
      {
        q: 'Meu pai não quer sair de casa. A fisioterapia em casa é indicada?',
        a: 'É uma boa opção justamente nesses casos. A avaliação é feita no ambiente dele, no ritmo dele, e o plano é montado a partir do que ele precisa fazer no dia a dia.',
      },
      {
        q: 'Precisa de pedido médico?',
        a: 'Não é obrigatório, mas se houver relatório, exames ou orientações do médico, eles ajudam na avaliação.',
      },
      {
        q: 'Posso agendar em nome de um familiar?',
        a: 'Pode. Pelo WhatsApp, conte um pouco da situação e o bairro, e combinamos o melhor horário para a família.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro na Vila Gumercindo e gostaria de agendar fisioterapia em casa para um familiar.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Vila Gumercindo'],
    related: ['/fisioterapia-para-idosos', '/fisioterapia-domiciliar-saude', '/fisioterapia-domiciliar-cursino'],
  },
  {
    path: '/fisioterapia-domiciliar-planalto-paulista',
    kind: 'bairro',
    label: 'Planalto Paulista',
    title: 'Fisioterapia e Drenagem em Casa no Planalto Paulista | Jessica Rosa',
    description:
      'Fisioterapia domiciliar no Planalto Paulista: reabilitação ortopédica, drenagem linfática pós-operatória com maca portátil e Mat Pilates individual em casa.',
    eyebrow: 'Planalto Paulista',
    h1: 'Fisioterapia em casa no Planalto Paulista',
    intro: [
      'O Planalto Paulista é um bairro de casas e ruas calmas, vizinho da Praça da Árvore, onde fica a base do meu atendimento. Por isso costuma ser mais fácil encontrar horários aqui.',
      'Os pedidos mais comuns no bairro são reabilitação depois de cirurgias e drenagem linfática no pós-operatório, que em casa evitam o deslocamento num momento em que se mexer ainda incomoda.',
    ],
    highlights: ['Perto da base da Jessica', 'Drenagem pós-operatória', 'Maca portátil'],
    sections: [
      {
        heading: 'O que mais procuram no Planalto Paulista',
        bullets: [
          'Drenagem linfática no pós-operatório, conforme a liberação do cirurgião.',
          'Reabilitação depois de cirurgias de joelho, ombro, quadril e coluna.',
          'Mat Pilates individual em casa.',
          'Fisioterapia para idosos, com foco em força e equilíbrio.',
        ],
      },
      {
        heading: 'Pós-operatório em casa',
        paragraphs: [
          'Levo a maca portátil e o material necessário. Antes de começar, vejo com você as orientações da equipe médica, e o plano acompanha cada fase da recuperação.',
        ],
      },
      {
        heading: 'Também atendo perto daqui',
        paragraphs: ['Praça da Árvore, Mirandópolis, Vila Clementino e Moema.'],
      },
    ],
    faq: [
      {
        q: 'Quanto espaço precisa para a maca?',
        a: 'Mais ou menos o tamanho de uma cama de solteiro, com um pouco de espaço em volta para eu circular.',
      },
      {
        q: 'Quando posso começar a drenagem depois da cirurgia?',
        a: 'Quem define é o seu cirurgião. Com a liberação, combinamos a primeira sessão. Se quiser, entre em contato antes da cirurgia para já deixar reservado.',
      },
      {
        q: 'Como agendo?',
        a: 'Pelo WhatsApp. Conte o tipo de atendimento que procura e os horários em que você pode ser atendido.',
      },
    ],
    whatsappMessage: 'Olá Jessica! Moro no Planalto Paulista e gostaria de agendar um atendimento em casa.',
    serviceType: 'Fisioterapia domiciliar',
    areaServed: ['Planalto Paulista'],
    related: ['/drenagem-linfatica', '/fisioterapia-domiciliar-praca-da-arvore', '/fisioterapia-domiciliar'],
  },
];

export const LANDING_BY_PATH: Record<string, LandingPage> = Object.fromEntries(
  LANDING_PAGES.map((p) => [p.path, p])
);

export const SERVICE_LANDINGS = LANDING_PAGES.filter((p) => p.kind === 'servico');
export const NEIGHBORHOOD_LANDINGS = LANDING_PAGES.filter((p) => p.kind === 'bairro');

/** Página de serviço correspondente a cada item de SERVICES_DATA. */
export const SERVICE_ID_TO_LANDING: Record<string, string> = {
  ortopedica: '/fisioterapia-domiciliar',
  geriatria: '/fisioterapia-para-idosos',
  pilates: '/pilates-em-casa',
  drenagem: '/drenagem-linfatica',
};

/** Página extra ligada a um serviço (aparece como segundo link em Serviços). */
export const SERVICE_ID_TO_EXTRA_LANDING: Record<string, string> = {
  ortopedica: '/fisioterapia-pos-operatoria',
};
