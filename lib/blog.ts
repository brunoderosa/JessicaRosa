// Artigos do blog. Texto em primeira pessoa da Jessica, revisado por ela antes de publicar.
// Regras (COFFITO Res. 424/2013): sem promessa de cura ou resultado, sem valores,
// sem antes e depois, sempre recomendando seguir a orientação do médico.

export interface BlogStep {
  title: string;
  text: string;
}

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Lista numerada (exercícios, passos). */
  steps?: BlogStep[];
  /** Caixa de destaque (sinais de alerta, cuidados). */
  alert?: { title: string; items: string[] };
  /** Vídeo ilustrativo (gerado, sem rosto), mostrado depois do conteúdo da seção. */
  video?: { src: string; poster: string; caption: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Resumo curto para a lista do blog. */
  excerpt: string;
  category: string;
  published: string;
  updated?: string;
  readingMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
  intro: string[];
  sections: BlogSection[];
  /** Páginas do site ligadas ao tema (serviços e bairros). */
  related: string[];
  whatsappMessage: string;
}

export const BLOG_PATH = '/blog';
export const blogPostPath = (slug: string) => `${BLOG_PATH}/${slug}`;

export const BLOG_POSTS: BlogPost[] = [
  // ───────────── 1. Idosos ─────────────
  {
    slug: 'exercicios-para-idosos-em-casa',
    title: 'Exercícios para Idosos em Casa: Força, Equilíbrio e Menos Quedas | Jessica Rosa',
    description:
      'Seis exercícios simples para idosos fazerem em casa com segurança, além de ajustes na casa que ajudam a prevenir quedas. Por Jessica Rosa, fisioterapeuta.',
    h1: 'Exercícios para idosos em casa: força, equilíbrio e menos quedas',
    excerpt:
      'Seis movimentos simples para fazer perto de uma cadeira firme, e os ajustes na casa que mais ajudam a evitar quedas.',
    category: 'Idosos',
    published: '2026-12-14',
    readingMinutes: 6,
    image: {
      src: '/images/blog-idosa-exercicio-ponta-dos-pes-cadeira.webp',
      alt: 'Imagem ilustrativa: idosa faz exercício de ponta dos pés apoiada no encosto de uma cadeira, na sala de casa',
      width: 1600,
      height: 900,
    },
    intro: [
      'Com o passar dos anos, a força das pernas e o equilíbrio diminuem aos poucos, e muitas vezes a gente só percebe quando levantar da cadeira fica difícil ou quando acontece um tropeço. A boa notícia é que o corpo continua respondendo ao exercício em qualquer idade.',
      'Nos atendimentos em casa, vejo que exercícios simples, feitos com regularidade e no ambiente da própria pessoa, fazem diferença na confiança para andar, subir um degrau ou tomar banho sozinho. Abaixo estão alguns que costumo usar como base.',
    ],
    sections: [
      {
        heading: 'Antes de começar',
        bullets: [
          'Converse com o seu médico, principalmente se houver pressão alta, problema no coração, tontura frequente ou cirurgia recente.',
          'Faça os exercícios ao lado de uma cadeira firme, sem rodinhas, ou de uma bancada onde possa se apoiar.',
          'Use tênis ou sapato fechado com sola de borracha. Meia sem sola escorrega.',
          'Respire normalmente, sem prender o ar. Um pouco de cansaço é esperado; dor forte não é.',
          'Se possível, tenha alguém por perto nas primeiras vezes.',
        ],
      },
      {
        heading: 'Seis exercícios para fazer em casa',
        paragraphs: [
          'Comece com poucas repetições, por exemplo de 5 a 10, e aumente aos poucos ao longo das semanas. Fazer um pouco em vários dias da semana vale mais do que muito em um dia só.',
        ],
        steps: [
          {
            title: 'Sentar e levantar da cadeira',
            text: 'Sente na ponta de uma cadeira firme, pés afastados na largura do quadril. Incline o tronco um pouco à frente e levante, usando as pernas. Sente de volta devagar. No começo, pode usar as mãos nos braços da cadeira.',
          },
          {
            title: 'Ponta dos pés',
            text: 'Em pé, segurando no encosto da cadeira, suba na ponta dos pés e desça devagar. Fortalece a panturrilha, que ajuda muito no equilíbrio e na caminhada.',
          },
          {
            title: 'Marcha parada',
            text: 'Segurando no apoio, levante um joelho de cada vez, como se estivesse marchando no lugar. Mantenha o tronco reto e o ritmo tranquilo.',
          },
          {
            title: 'Perna para o lado',
            text: 'Ainda com apoio, leve uma perna esticada para o lado e volte, sem inclinar o corpo. Depois troque de perna. Trabalha os músculos do quadril que seguram o corpo quando a gente pisa.',
          },
          {
            title: 'Pés em linha',
            text: 'Com as mãos no apoio, coloque um pé logo à frente do outro, como se estivesse em uma linha. Fique alguns segundos e troque o pé da frente. Quando ficar fácil, tente apoiar só uma mão.',
          },
          {
            title: 'Apertar a faixa ou a toalha',
            text: 'Sentado, segure uma toalha enrolada ou uma faixa elástica com as duas mãos e puxe para os lados, abrindo os braços. Ajuda na força dos braços e na postura.',
          },
        ],
        video: {
          src: '/videos/blog-sentar-e-levantar-cadeira-copa.mp4',
          poster: '/videos/blog-sentar-e-levantar-cadeira-copa.jpg',
          caption: 'Sentar e levantar da cadeira: tronco um pouco à frente, força nas pernas e volta devagar, com as mãos nos joelhos se precisar.',
        },
      },
      {
        heading: 'A casa também pode ajudar a evitar quedas',
        paragraphs: [
          'Muitas quedas acontecem dentro de casa, em situações do dia a dia. Pequenos ajustes costumam ter grande efeito:',
        ],
        bullets: [
          'Tire tapetes soltos do caminho ou use antiderrapante embaixo deles.',
          'Deixe uma luz acesa no caminho entre o quarto e o banheiro durante a noite.',
          'Instale barras de apoio no box e perto do vaso sanitário.',
          'Use tapete antiderrapante dentro do box.',
          'Mantenha os objetos de uso diário em altura fácil, sem precisar subir em banquinho.',
          'Levante da cama em etapas: sente, espere alguns segundos e só depois fique em pé.',
        ],
      },
      {
        heading: 'Quando procurar ajuda',
        alert: {
          title: 'Pare o exercício e procure atendimento se sentir:',
          items: [
            'Dor no peito, falta de ar fora do comum ou palpitação.',
            'Tontura, visão turva ou sensação de desmaio.',
            'Dor forte ou que piora em alguma articulação.',
          ],
        },
        paragraphs: [
          'Se já houve uma queda recente, se a pessoa tem medo de andar sozinha ou se os exercícios acima parecem difíceis demais, vale fazer uma avaliação com fisioterapeuta. Na avaliação em casa, consigo observar como a pessoa se levanta, anda e usa os cômodos, e montar um plano com o nível certo de desafio para ela.',
        ],
      },
    ],
    related: ['/fisioterapia-para-idosos', '/fisioterapia-domiciliar', '/fisioterapia-domiciliar-saude'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre exercícios para idosos e gostaria de agendar uma avaliação em casa.',
  },

  // ───────────── 2. Prótese de joelho ─────────────
  {
    slug: 'recuperacao-protese-de-joelho',
    title: 'Prótese de Joelho: O Que Fazer Depois da Cirurgia em Casa | Jessica Rosa',
    description:
      'Como costuma ser a recuperação da prótese de joelho em casa, cuidados nas primeiras semanas, sinais de alerta e o papel da fisioterapia domiciliar.',
    h1: 'Prótese de joelho: o que fazer depois da cirurgia, em casa',
    excerpt:
      'Como a casa pode ajudar na recuperação, os cuidados das primeiras semanas e os sinais que pedem contato com o médico.',
    category: 'Pós-operatório',
    published: '2026-12-14',
    readingMinutes: 6,
    image: {
      src: '/images/blog-protese-joelho-recuperacao-em-casa.webp',
      alt: 'Imagem ilustrativa: paciente com cicatriz de prótese no joelho, sentado na cama ao lado do andador, enquanto a fisioterapeuta apoia o seu calcanhar',
      width: 1600,
      height: 900,
    },
    intro: [
      'A artroplastia total de joelho, a famosa prótese, é uma cirurgia comum, e a recuperação depende muito do que acontece nas semanas seguintes. A volta para casa costuma trazer dúvidas: posso dobrar o joelho? Quando largo o andador? O inchaço é normal?',
      'Cada cirurgião segue um protocolo, e ele é sempre a referência. Neste texto, explico de forma geral como costuma ser essa fase e como a fisioterapia em casa entra nela.',
    ],
    sections: [
      {
        heading: 'Prepare a casa antes da cirurgia',
        paragraphs: ['Se a cirurgia ainda vai acontecer, alguns ajustes deixam a volta mais tranquila:'],
        bullets: [
          'Libere um caminho largo entre a cama, o banheiro e a sala, sem tapetes soltos ou fios no chão.',
          'Prefira uma cadeira firme, com braços e altura um pouco maior, em vez do sofá baixo.',
          'Providencie barras de apoio no banheiro e um assento elevado para o vaso, se o médico indicar.',
          'Deixe o que você mais usa ao alcance das mãos, sem precisar agachar ou subir em banquinho.',
          'Se a casa tiver escada, combine em qual andar você vai ficar nos primeiros dias.',
        ],
      },
      {
        heading: 'As primeiras semanas em casa',
        paragraphs: [
          'Nessa fase, os objetivos principais costumam ser controlar a dor e o inchaço, recuperar o movimento de esticar e dobrar o joelho e voltar a andar com segurança, primeiro com o andador ou as muletas indicadas pela equipe.',
          'Esticar bem o joelho é tão importante quanto dobrar. Por isso, evite deixar um travesseiro embaixo do joelho por longos períodos, a não ser que o médico tenha orientado assim. Gelo e perna elevada ajudam no inchaço, sempre do jeito que a equipe recomendou.',
          'Os exercícios do começo são simples: movimentar o tornozelo, contrair a coxa com a perna esticada, deslizar o calcanhar na cama para dobrar o joelho. Parecem pequenos, mas preparam o caminho para as próximas etapas.',
        ],
      },
      {
        heading: 'Como a fisioterapia domiciliar ajuda',
        bullets: [
          'Você não precisa sair de casa justamente na fase em que andar e entrar no carro ainda são difíceis.',
          'Treinamos as situações reais da sua rotina: levantar da sua cama, usar o seu banheiro, subir o seu degrau.',
          'Os exercícios evoluem conforme a liberação do cirurgião, com objetivos claros a cada etapa.',
          'Você recebe orientações para os dias sem sessão, para manter o ritmo da recuperação.',
        ],
      },
      {
        heading: 'Sinais de alerta',
        alert: {
          title: 'Entre em contato com o seu médico ou procure um pronto-socorro se notar:',
          items: [
            'Febre, ou vermelhidão, calor e secreção no corte.',
            'Dor, inchaço ou endurecimento na panturrilha.',
            'Falta de ar ou dor no peito.',
            'Dor que aumenta muito de um dia para o outro e não melhora com o que foi receitado.',
          ],
        },
        paragraphs: [
          'Cada recuperação tem o seu ritmo. Comparar com a de um vizinho ou parente costuma gerar ansiedade sem necessidade. O mais importante é seguir o plano combinado com o cirurgião e com a fisioterapia.',
        ],
      },
    ],
    related: ['/fisioterapia-pos-operatoria', '/fisioterapia-domiciliar', '/fisioterapia-para-idosos'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre prótese de joelho e gostaria de saber sobre a fisioterapia em casa.',
  },

  // ───────────── 3. Fisioterapia domiciliar ─────────────
  {
    slug: 'fisioterapia-domiciliar-como-funciona',
    title: 'Fisioterapia Domiciliar: Como Funciona e Quando Vale a Pena | Jessica Rosa',
    description:
      'Como é uma sessão de fisioterapia em casa, o que você precisa ter, para quem ela é mais indicada e como funciona o reembolso do plano de saúde.',
    h1: 'Fisioterapia domiciliar: como funciona e quando vale a pena',
    excerpt:
      'Como é a primeira visita, o que ter em casa, para quem o atendimento domiciliar costuma fazer mais sentido e como fica o reembolso.',
    category: 'Fisioterapia em casa',
    published: '2026-12-14',
    readingMinutes: 5,
    image: {
      src: '/images/blog-fisioterapeuta-chegando-atendimento-domiciliar.webp',
      alt: 'Imagem ilustrativa: fisioterapeuta, de costas, toca a campainha de um apartamento levando tapete, faixas elásticas e a maca portátil',
      width: 1600,
      height: 900,
    },
    intro: [
      'Fisioterapia domiciliar é a fisioterapia feita na casa do paciente, com o mesmo cuidado de uma clínica, mas sem o deslocamento. Para muita gente, é o que torna o tratamento possível: quem está com dor, acabou de operar ou cuida de um familiar idoso sabe o quanto é difícil enfrentar trânsito, estacionamento e sala de espera duas ou três vezes por semana.',
      'Neste texto conto como funciona o meu atendimento em casa, do primeiro contato até o acompanhamento.',
    ],
    sections: [
      {
        heading: 'Como é a primeira visita',
        steps: [
          {
            title: 'Conversa inicial',
            text: 'Pelo WhatsApp, você conta o que está sentindo, se tem pedido médico ou exames, o seu bairro e os horários possíveis.',
          },
          {
            title: 'Avaliação em casa',
            text: 'Conversamos sobre a sua história de saúde e avalio como você se movimenta no seu ambiente: levantar da cama, sentar no sofá, subir um degrau.',
          },
          {
            title: 'Objetivos combinados',
            text: 'Definimos juntos o que é importante para você, como voltar a caminhar no bairro, dormir sem dor ou subir a escada do sobrado.',
          },
          {
            title: 'Plano e orientações',
            text: 'Combinamos a frequência das sessões e os exercícios para os outros dias. O plano é revisto ao longo do acompanhamento.',
          },
        ],
      },
      {
        heading: 'O que você precisa ter em casa',
        paragraphs: [
          'Quase nada. Basta um espaço livre do tamanho de um tapete de yoga, com um pouco de folga em volta, e roupa confortável. Eu levo o tapete, os acessórios e, quando necessário, a maca portátil. Cada sessão dura 50 minutos.',
        ],
      },
      {
        heading: 'Para quem costuma valer mais a pena',
        bullets: [
          'Quem acabou de passar por uma cirurgia ortopédica, como prótese de joelho ou de quadril.',
          'Idosos com dificuldade para sair de casa, medo de cair ou que precisam manter força e equilíbrio.',
          'Pessoas com dor na coluna, no ombro ou no joelho que piora com o deslocamento.',
          'Quem tem a agenda apertada e prefere ser atendido em casa, no horário que funciona.',
        ],
      },
      {
        heading: 'Uma vantagem que pouca gente imagina',
        paragraphs: [
          'Ver a pessoa na própria casa mostra coisas que a clínica não mostra: a cama alta demais, o tapete que escorrega, a cadeira em que ela trabalha o dia inteiro. Isso permite adaptar o tratamento à vida real e treinar exatamente as situações que importam no dia a dia.',
        ],
      },
      {
        heading: 'E o plano de saúde?',
        paragraphs: [
          'O meu atendimento é particular. Muitos planos reembolsam fisioterapia, e eu emito recibo de cada atendimento para você pedir o reembolso diretamente ao plano, conforme as regras dele. Alguns planos pedem o pedido médico, por isso vale guardar o seu.',
        ],
      },
    ],
    related: ['/fisioterapia-domiciliar', '/como-funciona', '/fisioterapia-domiciliar-vila-mariana'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre fisioterapia domiciliar e gostaria de agendar uma avaliação em casa.',
  },

  // ───────────── 4. Pilates para dor nas costas ─────────────
  {
    slug: 'pilates-para-dor-nas-costas',
    title: 'Pilates para Dor nas Costas: Dá para Fazer em Casa? | Jessica Rosa',
    description:
      'Como o Mat Pilates pode ajudar quem tem dor lombar, quatro exercícios para começar em casa com segurança e quando procurar avaliação. Por Jessica Rosa, fisioterapeuta.',
    h1: 'Pilates para dor nas costas: dá para fazer em casa?',
    excerpt:
      'Por que o Pilates costuma ser indicado para quem tem dor lombar, quatro exercícios para começar no tapete e quando é melhor procurar avaliação.',
    category: 'Pilates',
    published: '2026-12-14',
    readingMinutes: 5,
    image: {
      src: '/images/blog-pilates-quatro-apoios-dor-nas-costas.webp',
      alt: 'Imagem ilustrativa: mulher faz o exercício de quatro apoios no tapete rosa do quarto, estendendo um braço à frente e a perna oposta para trás',
      width: 1600,
      height: 900,
    },
    intro: [
      'A dor lombar é uma das queixas mais comuns que eu atendo, e o exercício costuma fazer parte do tratamento. O Pilates é uma das formas de exercício que podem ajudar quem tem dor nas costas, porque trabalha força, controle do movimento, respiração e mobilidade ao mesmo tempo.',
      'E não precisa de aparelho: o Mat Pilates é feito no tapete, com acessórios pequenos como bola, faixa elástica e anel. Por isso, ele se adapta muito bem à sala de casa.',
    ],
    sections: [
      {
        heading: 'Por que o Pilates costuma ajudar',
        bullets: [
          'Fortalece os músculos do abdômen, das costas e do quadril, que dão suporte à coluna.',
          'Ensina a controlar o movimento, o que ajuda no dia a dia: pegar uma sacola, levantar da cama, ficar sentado no trabalho.',
          'Trabalha a mobilidade da coluna de forma gradual, sem movimentos bruscos.',
          'Usa a respiração para soltar a tensão e dar ritmo ao exercício.',
        ],
      },
      {
        heading: 'Quatro exercícios para começar',
        paragraphs: [
          'Faça em um tapete ou colchonete, devagar, de 6 a 8 repetições de cada. O movimento deve ser confortável. Se algum causar dor, pule esse e siga para o próximo.',
        ],
        steps: [
          {
            title: 'Respiração com as mãos nas costelas',
            text: 'Deitado de barriga para cima, joelhos dobrados e pés no chão. Coloque as mãos nas costelas, puxe o ar pelo nariz sentindo as costelas abrirem para os lados e solte o ar pela boca, devagar.',
          },
          {
            title: 'Báscula da pelve',
            text: 'Na mesma posição, ao soltar o ar, encoste levemente a lombar no chão, girando a pelve. Ao puxar o ar, volte à posição neutra. É um movimento pequeno, que acorda a musculatura profunda.',
          },
          {
            title: 'Ponte',
            text: 'Ainda deitado, ao soltar o ar, eleve o quadril do chão, vértebra por vértebra, até ficar alinhado com os joelhos. Desça devagar, apoiando as costas de cima para baixo.',
          },
          {
            title: 'Quatro apoios com braço e perna',
            text: 'De quatro, mãos embaixo dos ombros e joelhos embaixo do quadril. Estique um braço à frente e, quando estiver firme, a perna do lado oposto para trás, sem girar o quadril. Volte e troque o lado.',
          },
        ],
        video: {
          src: '/videos/blog-pilates-ponte-dor-nas-costas.mp4',
          poster: '/videos/blog-pilates-ponte-dor-nas-costas.jpg',
          caption: 'Ponte: o quadril sobe devagar até alinhar joelhos, quadril e ombros, e desce vértebra por vértebra. Cabeça e ombros ficam apoiados no tapete o tempo todo.',
        },
      },
      {
        heading: 'Por que fazer com acompanhamento',
        paragraphs: [
          'Dor nas costas tem muitas causas, e o mesmo exercício pode ser ótimo para uma pessoa e não servir para outra. Na aula em casa, avalio antes de começar, ajusto cada movimento ao seu corpo e corrijo a postura na hora, o que é difícil de fazer sozinho seguindo um vídeo.',
          'Sou fisioterapeuta com certificação em Pilates, e levo o tapete e todos os acessórios. Você só precisa de um espaço livre na sala.',
        ],
      },
      {
        heading: 'Quando procurar o médico primeiro',
        alert: {
          title: 'Procure avaliação médica antes de se exercitar se a dor nas costas vier com:',
          items: [
            'Formigamento, dormência ou fraqueza em uma ou nas duas pernas.',
            'Alteração para urinar ou evacuar.',
            'Febre, perda de peso sem explicação ou dor que não alivia nem em repouso.',
            'Início depois de uma queda ou batida forte.',
          ],
        },
      },
    ],
    related: ['/pilates-em-casa', '/fisioterapia-domiciliar', '/fisioterapia-domiciliar-vila-clementino'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre Pilates para dor nas costas e gostaria de saber sobre as aulas em casa.',
  },
  // ───────────── 5. Evitar quedas ─────────────
  {
    slug: 'como-evitar-quedas-de-idosos-em-casa',
    title: 'Como Evitar Quedas de Idosos em Casa, Cômodo por Cômodo | Jessica Rosa',
    description:
      'O que ajustar no quarto, no banheiro, na escada e na cozinha para evitar quedas de idosos, e o que fazer se a pessoa cair. Por Jessica Rosa, fisioterapeuta.',
    h1: 'Como evitar quedas de idosos em casa, cômodo por cômodo',
    excerpt:
      'Um passeio pela casa para achar o que pode causar um tombo, os cuidados que vão além dos tapetes e o que fazer se a pessoa cair.',
    category: 'Idosos',
    published: '2026-12-31',
    readingMinutes: 5,
    image: {
      src: '/images/blog-prevencao-de-quedas-idosos-em-casa.webp',
      alt: 'Imagem ilustrativa: idosa caminha pela sala de casa com apoio, acompanhada da fisioterapeuta',
      width: 1400,
      height: 788,
    },
    intro: [
      'Se alguém da sua família já tropeçou, escorregou no banho ou passou a andar se apoiando nos móveis, é natural ficar preocupado. A queda assusta, e o medo de cair de novo faz muita gente parar de se mexer, o que enfraquece as pernas e aumenta o risco.',
      'Dá para agir antes. Faça este passeio pela casa junto com a pessoa, no horário em que ela costuma andar por ali, e anote o que precisa mudar.',
    ],
    sections: [
      {
        heading: 'O passeio pela casa',
        steps: [
          {
            title: 'Quarto',
            text: 'Deixe uma luz fácil de acender sem sair da cama. Os pés devem tocar o chão quando a pessoa senta na beirada. Óculos, telefone e água ficam ao alcance da mão.',
          },
          {
            title: 'Caminho até o banheiro',
            text: 'É um trajeto feito com sono e no escuro. Tire tapetes, fios e móveis da passagem e deixe uma luz de presença acesa durante a noite.',
          },
          {
            title: 'Banheiro',
            text: 'Coloque barras de apoio no box e ao lado do vaso, bem presas na parede. Toalheiro não aguenta o peso. Use tapete antiderrapante dentro do box e, se houver cansaço, uma cadeira própria para banho.',
          },
          {
            title: 'Escada e degraus',
            text: 'O corrimão firme, de preferência dos dois lados, ajuda na subida e na descida. Marque a ponta dos degraus com uma fita de cor diferente e não deixe objetos no caminho.',
          },
          {
            title: 'Cozinha',
            text: 'Guarde o que é usado todo dia entre a altura do quadril e a do ombro, para ninguém subir em banquinho. Seque logo o que cair no chão.',
          },
          {
            title: 'Sala',
            text: 'Prefira uma poltrona firme, com braços, que não seja baixa demais. Se há um animal de estimação, atenção a ele no meio das pernas.',
          },
        ],
      },
      {
        heading: 'Nem toda queda é culpa do tapete',
        paragraphs: ['A casa é só uma parte. Vale olhar também para estes pontos:'],
        bullets: [
          'Remédios: alguns dão tontura ou sono. Leve a lista completa na próxima consulta e pergunte ao médico. Não pare nenhum por conta própria.',
          'Visão: óculos antigos ou catarata escondem o degrau. Mantenha o exame em dia.',
          'Calçado: chinelo solto e meia escorregam. Prefira um sapato fechado atrás, com sola de borracha.',
          'Tontura ao levantar: sente na beira da cama e espere um pouco antes de ficar em pé. Se acontece sempre, conte ao médico.',
          'Força e equilíbrio: exercícios regulares, no nível certo para a pessoa, ajudam a reduzir o risco de quedas.',
        ],
      },
      {
        heading: 'Se a pessoa cair',
        alert: {
          title: 'Não levante a pessoa e ligue para o SAMU, no 192, se ela:',
          items: [
            'Bateu a cabeça, desmaiou ou está confusa.',
            'Sente dor forte no quadril, nas costas ou no pescoço.',
            'Não consegue mexer ou apoiar uma perna, ou uma perna parece mais curta ou virada.',
            'Tem um sangramento que não para.',
          ],
        },
        paragraphs: [
          'Quem toma remédio para afinar o sangue e bateu a cabeça precisa de atendimento médico mesmo que pareça bem.',
          'Se não houver nenhum desses sinais, espere a pessoa se acalmar. Ela pode virar de lado, ficar de quatro apoios e usar uma cadeira firme para se levantar aos poucos. Você ajuda a guiar, sem puxar pelos braços.',
          'Depois, conte ao médico, mesmo que não tenha machucado. Uma queda é um aviso, e entender o motivo ajuda a evitar a próxima.',
        ],
      },
      {
        heading: 'Como a fisioterapia em casa pode ajudar',
        paragraphs: [
          'Na avaliação, vejo como a pessoa se levanta da própria poltrona, entra no próprio banheiro e passa pelo próprio corredor. A partir daí, sugiro ajustes na casa e monto exercícios de força e equilíbrio para o que ela precisa fazer no dia a dia. A família pode acompanhar tudo.',
        ],
      },
    ],
    related: ['/fisioterapia-para-idosos', '/fisioterapia-domiciliar', '/fisioterapia-domiciliar-saude'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre como evitar quedas e gostaria de uma avaliação em casa para uma pessoa da família.',
  },

  // ───────────── 6. Depois de um AVC ─────────────
  {
    slug: 'recuperacao-depois-do-avc-em-casa',
    title: 'Recuperação Depois do AVC em Casa: Guia para a Família | Jessica Rosa',
    description:
      'Como a família pode ajudar na volta para casa depois de um AVC: segurança, cuidados com o braço, papel da fisioterapia e sinais de alerta.',
    h1: 'Recuperação depois do AVC: como a família pode ajudar em casa',
    excerpt:
      'O que esperar da volta para casa, como ajudar sem fazer tudo pela pessoa e os sinais que pedem socorro imediato.',
    category: 'Reabilitação',
    published: '2026-12-31',
    readingMinutes: 6,
    image: {
      src: '/images/blog-recuperacao-depois-do-avc-em-casa.webp',
      alt: 'Imagem ilustrativa: idoso sentado na poltrona de casa faz exercício com faixa elástica, acompanhado da fisioterapeuta',
      width: 1200,
      height: 675,
    },
    intro: [
      'A alta do hospital depois de um AVC traz alívio e, junto, muitas perguntas. Ele vai voltar a andar? Posso deixá-la sozinha? Estou ajudando do jeito certo? Se você está passando por isso, saiba que essas dúvidas são comuns.',
      'Cada AVC é diferente, e cada recuperação também. Este texto traz orientações gerais para os primeiros tempos em casa. O plano da equipe que acompanha a pessoa vem sempre em primeiro lugar.',
    ],
    sections: [
      {
        heading: 'O que esperar da recuperação',
        paragraphs: [
          'O AVC pode afetar o movimento de um lado do corpo, o equilíbrio, a fala, a visão, a memória e as emoções. A reabilitação costuma começar ainda no hospital, assim que a equipe libera, e continua em casa ou em um serviço especializado.',
          'Em geral, as mudanças são mais rápidas nos primeiros meses. Depois disso, o ritmo costuma diminuir, mas ainda pode haver ganhos. Ninguém consegue prometer até onde cada pessoa vai chegar, e comparar com outro caso costuma trazer mais angústia do que ajuda.',
        ],
      },
      {
        heading: 'Como ajudar no dia a dia',
        steps: [
          {
            title: 'Dê tempo',
            text: 'Vestir a blusa ou levar o copo à boca pode demorar. Se for seguro, espere e ajude só no que faltar. Fazer a tarefa também é treino.',
          },
          {
            title: 'Cuide do braço mais fraco',
            text: 'Nunca puxe a pessoa por esse braço nem a levante pelas axilas, porque o ombro pode se machucar. Quando ela estiver sentada, deixe o braço apoiado em uma almofada ou na mesa.',
          },
          {
            title: 'Lembre do lado afetado',
            text: 'Algumas pessoas deixam de perceber um lado do corpo. Confira se o pé está bem apoiado e se a mão não ficou presa ou caída.',
          },
          {
            title: 'Prepare o caminho',
            text: 'O risco de queda aumenta depois do AVC. Tire tapetes, ilumine a passagem, coloque barras no banheiro e use a bengala ou o andador indicado pela equipe.',
          },
          {
            title: 'Aprenda a transferir',
            text: 'Peça à equipe para mostrar como passar da cama para a cadeira. Com a técnica certa, fica mais seguro para a pessoa e para as suas costas.',
          },
          {
            title: 'Cuide de você também',
            text: 'Divida as tarefas e descanse. Quem cuida também precisa de cuidado.',
          },
        ],
      },
      {
        heading: 'O papel da fisioterapia',
        paragraphs: [
          'A fisioterapia trabalha força, equilíbrio, controle do movimento e o treino de tarefas reais, como sentar, levantar, ficar em pé e caminhar. Em casa, esse treino pode ser feito na própria cama, na própria cadeira e no próprio banheiro.',
          'Ela é uma parte do cuidado. Dependendo do caso, também participam médico, fonoaudiólogo, terapeuta ocupacional, enfermeiro, nutricionista e psicólogo. O SUS também oferece reabilitação, e o caminho começa pela unidade de saúde ou pela equipe do hospital.',
        ],
      },
      {
        heading: 'Fale com a equipe se notar',
        bullets: [
          'Tosse ou engasgo ao comer e beber. Pode ser dificuldade para engolir, que precisa de avaliação.',
          'Dor no ombro, ou o braço e a perna cada vez mais rígidos.',
          'Tristeza que não passa, choro frequente ou perda de interesse pelas coisas.',
          'Qualquer queda, mesmo sem machucado.',
        ],
      },
      {
        heading: 'Sinais de um novo AVC',
        alert: {
          title: 'Ligue na hora para o SAMU, no 192, se aparecer de repente:',
          items: [
            'Fraqueza ou formigamento no rosto, no braço ou na perna, de um lado do corpo.',
            'Boca torta, fala enrolada ou dificuldade para entender.',
            'Alteração na visão, confusão, tontura ou perda de equilíbrio.',
            'Dor de cabeça súbita e muito forte, sem causa aparente.',
          ],
        },
        paragraphs: [
          'Não espere passar, mesmo que os sinais melhorem sozinhos. Anote a hora em que começaram, porque essa informação ajuda no atendimento.',
        ],
      },
      {
        heading: 'Se você está pensando em fisioterapia em casa',
        paragraphs: [
          'Me conte pelo WhatsApp quando foi o AVC, como a pessoa está hoje e o que a equipe orientou na alta. Eu digo com sinceridade se o meu atendimento é adequado para o caso ou se é melhor procurar outro serviço.',
        ],
      },
    ],
    related: ['/fisioterapia-para-idosos', '/fisioterapia-domiciliar', '/como-funciona'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre recuperação depois do AVC e gostaria de saber se o atendimento em casa é adequado para uma pessoa da família.',
  },

  // ───────────── 7. Fratura de quadril ─────────────
  {
    slug: 'fratura-de-quadril-em-idosos-cuidados-em-casa',
    title: 'Fratura de Quadril em Idosos: Cuidados na Volta para Casa | Jessica Rosa',
    description:
      'Como preparar a casa e ajudar um idoso depois da cirurgia de fratura de quadril (fêmur): andar, escada, exercícios e sinais de alerta.',
    h1: 'Fratura de quadril em idosos: cuidados na volta para casa',
    excerpt:
      'O que perguntar antes da alta, como preparar a casa, como ajudar a andar e os sinais que pedem contato com o médico.',
    category: 'Pós-operatório',
    published: '2026-12-31',
    readingMinutes: 6,
    image: {
      src: '/images/blog-fratura-de-quadril-cuidados-em-casa.webp',
      alt: 'Imagem ilustrativa: idosa treina a caminhada apoiada na cadeira, com a fisioterapeuta ao lado',
      width: 1200,
      height: 675,
    },
    intro: [
      'Uma queda, uma cirurgia às pressas e, poucos dias depois, a notícia da alta. Para muitas famílias, a fratura de quadril acontece assim, sem tempo de se preparar. Ela é, na verdade, uma fratura na parte de cima do fêmur, o osso da coxa, e quase sempre precisa de cirurgia.',
      'A recuperação leva meses e varia muito de pessoa para pessoa. O que a família faz em casa ajuda bastante. Aqui estão os cuidados gerais. As orientações do cirurgião vêm sempre em primeiro lugar.',
    ],
    sections: [
      {
        heading: 'O que perguntar antes da alta',
        paragraphs: [
          'A cirurgia pode ser feita com pinos, placa ou haste, ou com uma prótese. Os cuidados mudam de uma para outra, por isso leve estas perguntas anotadas:',
        ],
        bullets: [
          'Ela pode apoiar todo o peso na perna operada? Se não, quanto e até quando?',
          'Existe algum movimento proibido, como cruzar as pernas ou agachar?',
          'Qual apoio usar: andador, muletas ou bengala?',
          'Como cuidar do corte e quando é o retorno?',
          'Quais remédios tomar, inclusive para dor e para evitar trombose, e por quanto tempo?',
          'Quando começa a fisioterapia em casa?',
        ],
      },
      {
        heading: 'Prepare a casa',
        bullets: [
          'Libere um caminho largo entre a cama, o banheiro e a sala, onde o andador passe com folga.',
          'Escolha uma cadeira firme, com braços e que não seja baixa.',
          'Coloque barras no banheiro, tapete antiderrapante e, se a equipe indicar, assento elevado no vaso e cadeira de banho.',
          'Deixe roupas, telefone e remédios ao alcance da mão, sem precisar agachar.',
          'Se houver escada, combine em qual andar a pessoa vai ficar nas primeiras semanas.',
        ],
      },
      {
        heading: 'Voltar a se mexer',
        paragraphs: [
          'É comum a família achar que o melhor é repouso na cama. Mas, quando a equipe libera, levantar e andar cedo faz parte do tratamento, muitas vezes já no dia seguinte à cirurgia. Ficar parado por muito tempo enfraquece os músculos e pode trazer outras complicações.',
        ],
        steps: [
          {
            title: 'Levantar da cadeira',
            text: 'A pessoa chega para a ponta do assento, deixa a perna operada um pouco à frente e empurra os braços da cadeira. Ela não deve puxar o andador para se levantar.',
          },
          {
            title: 'Caminhar',
            text: 'Primeiro vai o andador, depois a perna operada, depois a outra. Passos curtos, sem girar o corpo sobre a perna operada. Várias caminhadas curtas cansam menos do que uma longa.',
          },
          {
            title: 'Subir degraus',
            text: 'Só depois de treinar com a equipe. Na subida, com a mão no corrimão, vai primeiro a perna boa.',
          },
          {
            title: 'Descer degraus',
            text: 'Na descida, é o contrário: vai primeiro a perna operada. Fique por perto, um degrau abaixo.',
          },
        ],
      },
      {
        heading: 'Como a fisioterapia em casa entra',
        paragraphs: [
          'As sessões trabalham força, equilíbrio e caminhada, dentro do que o cirurgião liberou. Começamos pelo que a pessoa mais precisa: sair da própria cama, ir ao próprio banheiro, sentar à mesa com a família. Aos poucos, vamos aumentando o desafio.',
          'O medo de cair de novo é muito comum e merece paciência. Treinar em casa, com alguém ao lado, ajuda a recuperar a confiança.',
        ],
      },
      {
        heading: 'Sinais de alerta',
        alert: {
          title: 'Ligue para o SAMU, no 192, se houver:',
          items: [
            'Falta de ar repentina, dor no peito ou desmaio.',
            'Nova queda com dor forte ou sem conseguir apoiar a perna.',
          ],
        },
        paragraphs: ['Entre em contato com o médico no mesmo dia, ou procure um pronto-socorro, se notar:'],
        bullets: [
          'Febre, ou vermelhidão, calor e secreção no corte.',
          'Dor, inchaço ou vermelhidão na panturrilha ou na coxa.',
          'Dor no quadril que piora de repente, ou a perna mais curta ou virada.',
          'Confusão que começou de uma hora para outra.',
        ],
      },
      {
        heading: 'Para não acontecer de novo',
        paragraphs: [
          'Quando um idoso quebra o quadril em uma queda simples, pode haver osteoporose. Pergunte ao médico se é preciso investigar e tratar os ossos, rever os remédios e checar a visão. Junto com exercícios e uma casa mais segura, isso ajuda a diminuir o risco de uma nova fratura.',
        ],
      },
    ],
    related: ['/fisioterapia-pos-operatoria', '/fisioterapia-para-idosos', '/fisioterapia-domiciliar'],
    whatsappMessage: 'Olá Jessica! Li o artigo sobre fratura de quadril e gostaria de saber sobre a fisioterapia em casa para uma pessoa da família.',
  },
];

export const BLOG_BY_SLUG: Record<string, BlogPost> = Object.fromEntries(BLOG_POSTS.map((p) => [p.slug, p]));

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  return `${d} de ${months[m - 1]} de ${y}`;
};
