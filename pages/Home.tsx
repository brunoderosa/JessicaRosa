import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BotaoWhats, LinhaLink, Perguntas, Reembolso } from '../components/Blocos';
import Foto from '../components/Foto';
import { Seta } from '../components/Icones';
import LazyVideo from '../components/LazyVideo';
import { BotoesRedes, PostsInstagram } from '../components/Redes';
import { CONTACT_INFO, NEIGHBORHOODS } from '../constants';
import { BLOG_POSTS, blogPostPath } from '../lib/blog';
import { NEIGHBORHOOD_LANDINGS } from '../lib/landing';
import { whatsappDaPagina } from '../lib/mensagens';
import { pageHref } from '../lib/seo';
import { RoutePath } from '../types';
import { GOOGLE_REVIEWS } from './Reviews';

// Vila da Saúde fica na página "Saúde e Bosque da Saúde"
const PAGINA_VIZINHA: Record<string, string> = { 'Vila da Saúde': '/fisioterapia-domiciliar-saude' };
const paginaDoBairro = (bairro: string) =>
  NEIGHBORHOOD_LANDINGS.find((p) => p.label.includes(bairro) || p.path === PAGINA_VIZINHA[bairro]);

const SERVICOS = [
  { quando: 'Sinto dor', nome: 'Fisioterapia ortopédica', texto: 'Coluna, joelho, ombro e outras dores que atrapalham a rotina.', para: '/fisioterapia-domiciliar/', foto: 'fisioterapia-joelho-em-casa', alt: 'mãos da fisioterapeuta avaliando o joelho de um paciente no sofá' },
  { quando: 'Fiz uma cirurgia', nome: 'Fisioterapia pós-operatória', texto: 'Reabilitação em casa, seguindo as orientações do seu cirurgião.', para: '/fisioterapia-pos-operatoria/', foto: 'fisioterapia-ortopedica-joelho-tapete-sala', alt: 'fisioterapeuta dobra o joelho de um paciente deitado no tapete da sala' },
  { quando: 'Cuido de um idoso', nome: 'Fisioterapia para idosos', texto: 'Força, equilíbrio e prevenção de quedas, no ritmo de cada um.', para: '/fisioterapia-para-idosos/', foto: 'exercicio-idoso-faixa-elastica', alt: 'idoso faz exercício com faixa elástica na poltrona de casa' },
  { quando: 'Quero Pilates', nome: 'Mat Pilates em casa', texto: 'Aulas individuais no solo, para força, flexibilidade e consciência corporal.', para: '/pilates-em-casa/', foto: 'pilates-ponte-com-bola', alt: 'exercício de ponte com bola de Pilates em um terraço' },
  { quando: 'Estou com inchaço', nome: 'Drenagem linfática', texto: 'Técnica manual, feita na maca portátil que eu levo.', para: '/drenagem-linfatica/', foto: 'drenagem-linfatica', alt: 'drenagem linfática em maca portátil, no quarto do paciente' },
  { quando: 'Preciso relaxar', nome: 'Massagem relaxante', texto: 'Para aliviar tensões, sem sair de casa.', para: '/servicos/#massagem', foto: 'massagem-relaxante', alt: 'massagem relaxante nas costas, em maca portátil na varanda' },
];

const VIDEOS = [
  { arquivo: 'treino-degrau-espuma', legenda: 'Subir e descer do degrau de espuma, para ganhar força e segurança nas escadas.' },
  { arquivo: 'equilibrio-com-cone', legenda: 'Treino de equilíbrio com cone, apoiado no móvel da sala.' },
  { arquivo: 'alcance-cones-argolas', legenda: 'Alcance com cones e argolas, em pé, no meio da sala.' },
  { arquivo: 'pos-operatorio-caneleira-cone', legenda: 'Depois da liberação do médico para apoiar o peso: caneleira e cone.' },
];

const PASSOS = [
  { titulo: 'Você manda uma mensagem', texto: 'Conte pelo WhatsApp o que está sentindo e o seu bairro. Você já fica sabendo o valor antes de marcar.' },
  { titulo: 'Avaliação na sua casa', texto: 'Basta um espaço livre do tamanho de um tapete. Avalio seus movimentos e definimos juntos os objetivos.' },
  { titulo: 'Plano e acompanhamento', texto: 'Eu levo o material para cada sessão, e o plano é revisto conforme a sua evolução.' },
];

const DUVIDAS = [
  { q: 'Quanto custa?', a: 'O valor depende do tipo de atendimento, da frequência das sessões e do bairro. Me conte pelo WhatsApp o que você precisa e onde mora, e eu passo o valor antes de marcarmos a avaliação. O deslocamento e o material já estão incluídos.' },
  { q: 'O que eu preciso ter em casa?', a: 'Só um espaço livre do tamanho de um tapete de yoga, com um pouco de folga em volta. Para a drenagem e a massagem, um espaço para a maca portátil.' },
  { q: 'O atendimento é por convênio?', a: 'Não, é particular. Se o seu plano reembolsa fisioterapia, você recebe recibo e pode pedir o reembolso, de acordo com as regras dele.' },
  { q: 'Preciso de pedido médico?', a: 'Não é obrigatório para fazer a avaliação. Se você tiver pedido, laudos ou exames, separe para a primeira sessão. Alguns planos exigem o pedido para reembolsar.' },
  { q: 'E se eu precisar desmarcar?', a: 'Avise pelo WhatsApp com a maior antecedência possível, para remarcarmos.' },
];

const FRASE = 'Meu objetivo não é apenas tratar uma dor, mas devolver a liberdade do movimento a cada paciente.';
const ORDEM_AVALIACOES = [4, 1, 0, 2, 3, 5];
const atraso = (i: number) => ({ '--i': i }) as React.CSSProperties;

const Home: React.FC = () => {
  const wa = whatsappDaPagina(RoutePath.Home);

  useEffect(() => {
    let parar: (() => void) | undefined;
    let saiu = false;
    const avisar = (id: string) => window.dispatchEvent(new CustomEvent('etapa', { detail: id }));
    import('../lib/cenas').then(({ iniciarCenas }) => {
      if (!saiu) parar = iniciarCenas(avisar);
    });
    return () => {
      saiu = true;
      parar?.();
      avisar('');
    };
  }, []);

  return (
    <>
      {/* Abertura. Para trocar a foto: recorte sem fundo, da cabeça ao quadril, com cerca de 530x1180 (WebP). */}
      <section className="hero" id="inicio">
        <div className="abre">
          <p className="nome" id="nm">Jessica Rosa</p>
          <span className="olho">Fisioterapia em casa · Zona Sul de São Paulo</span>
          <h1>Fisioterapia e Pilates <em>no conforto da sua casa.</em></h1>
          <p className="apoio">Fisioterapia, Mat Pilates e Terapias Manuais com a fisioterapeuta Jessica Rosa, na Saúde, Vila Mariana, Jabaquara e região.</p>
          <BotaoWhats href={wa} id="cta-abertura">Agendar pelo WhatsApp</BotaoWhats>
          <p className="prova">
            <span className="est" aria-hidden="true">★★★★★</span>
            <span><Link className="lnk" to={pageHref(RoutePath.Reviews)}>5,0 no Google</Link>, com mais de 50 avaliações</span>
          </p>
        </div>
        <div className="pessoa">
          <img id="ps" src="/images/jessica-rosa-fisioterapeuta-recorte.webp" width={530} height={1180} fetchPriority="high" alt="Jessica Rosa, fisioterapeuta, sorrindo, de jaleco branco" />
        </div>
      </section>

      <section className="serv" id="servicos">
        <div className="cab r">
          <div>
            <h2>Como posso <em>te ajudar?</em></h2>
            <p>Sessões individuais de 50 minutos, na sua casa e planejadas para a sua rotina.</p>
          </div>
          <LinhaLink para={pageHref(RoutePath.Services)}>Ver todos os serviços</LinhaLink>
        </div>
        <ul className="cards">
          {SERVICOS.map((s, i) => (
            <li key={s.nome} className="r" style={atraso(i % 3)}>
              <Link className="card" to={s.para}>
                <i><Foto src={`/images/${s.foto}.webp`} alt={`Imagem ilustrativa: ${s.alt}`} width={800} height={600} pequena /></i>
                <div><small>{s.quando}</small><h3>{s.nome}</h3><p>{s.texto}</p><b>Saiba mais<Seta /></b></div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="duvida">
          <p>Não sabe qual é o seu caso? Me conte o que está sentindo.</p>
          <BotaoWhats href={wa}>Falar com a Jessica</BotaoWhats>
        </div>
      </section>

      <section id="quem-sou">
        <div className="dois">
          <div className="moldura r">
            <Foto src="/images/fisioterapeuta-atendimento-domiciliar.webp" width={1400} height={1050} sizes="(max-width: 900px) 100vw, 720px" alt="Imagem ilustrativa: fisioterapeuta chega para o atendimento na casa da paciente, com tapete e materiais" />
          </div>
          <div className="r">
            <h2 className="sou">Jessica Rosa, <em>fisioterapeuta em casa.</em></h2>
            <blockquote className="cita">“Acredito que o verdadeiro movimento começa quando o paciente se sente compreendido em sua totalidade.”</blockquote>
            <p>Escolhi a fisioterapia para acompanhar de perto a evolução de cada pessoa: o primeiro passo sem muleta, a escada subida sem medo, a dor que deixa de mandar na rotina.</p>
            <p>E escolhi atender em casa porque, para quem acabou de operar, está com dor ou tem dificuldade para sair, o deslocamento já é um obstáculo.</p>
            <ul className="fatos">
              <li><b>Pós-graduada pela São Camilo</b>Ortopedia e Traumatologia</li>
              <li><b>Fisioterapeuta desde 2023</b>CREFITO-3 <span style={{ whiteSpace: 'nowrap' }}>384266-F</span></li>
              <li><b>Pilates certificado</b>Mat Pilates, no solo</li>
              <li><b>Recibo para reembolso</b>Atendimento particular</li>
            </ul>
            <div className="txtlinks"><Link to={pageHref(RoutePath.About)}>Conheça a Jessica <Seta /></Link></div>
          </div>
        </div>
      </section>

      <section className="flor">
        <div className="trilho" id="tf">
          <div className="gruda">
            <div>
              <blockquote className="frase" id="frase">
                {FRASE.split(' ').map((p, i) => <React.Fragment key={i}><span>{p}</span> </React.Fragment>)}
              </blockquote>
              <p>Jessica Rosa, {CONTACT_INFO.crefito}</p>
            </div>
            <div className="l3" id="l3" role="img" aria-label="O logo da Jessica Rosa se desenhando: o caule vira o aro e a rosa aparece dentro" />
          </div>
        </div>
      </section>

      <section className="mov" id="na-pratica">
        <div className="cab r"><h2>Na <em>prática</em></h2><p>Atendimentos reais, na casa dos pacientes.</p></div>
        <div className="clips">
          {VIDEOS.map((v, i) => (
            <figure key={v.arquivo} className="r" style={atraso(i)}>
              <div><LazyVideo src={`/videos/${v.arquivo}.mp4`} poster={`/videos/${v.arquivo}.jpg`} label={v.legenda} /></div>
              <figcaption>{v.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="aval" id="avaliacoes">
        <div className="avt r">
          <img className="nota" src="/images/nota-5-google.webp" width={720} height={540} loading="lazy" decoding="async" alt="Nota 5,0 no Google, com cinco estrelas" />
          <div>
            <h2>O que dizem <em>os pacientes</em></h2>
            <p>Mais de 50 avaliações no Google, escritas pelos próprios pacientes.</p>
            <div className="acao">
              <a className="gg" href={CONTACT_INFO.googleMapsReviewUrl} target="_blank" rel="noopener noreferrer">Ler todas no Google</a>
              <Link className="lnk" to={pageHref(RoutePath.Reviews)}>Ver a página de avaliações</Link>
            </div>
          </div>
        </div>
        <ul className="rv" tabIndex={0} aria-label="Avaliações do Google">
          {ORDEM_AVALIACOES.map((n) => GOOGLE_REVIEWS[n]).map((r, i) => (
            <li key={r.name} className="r" style={atraso(i % 4)}>
              <span className="est" aria-hidden="true">★★★★★</span>
              <span>{r.text}</span>
              <small>{r.name}<em>avaliação no Google</em></small>
            </li>
          ))}
        </ul>
      </section>

      <section className="leva" id="como-funciona">
        <div className="lv">
          <div className="r">
            <h2>Como <em>funciona</em></h2>
            <p className="simples">Simples, sem deslocamento e sem sala de espera.</p>
            <ol className="fases" id="passos">
              {PASSOS.map((p) => <li key={p.titulo}><b>{p.titulo}</b><p>{p.texto}</p></li>)}
            </ol>
          </div>
          <canvas id="tap" role="img" aria-label="Um tapete de Pilates se desenrola e recebe cones, espuma, rolo, bola e halter" />
        </div>
      </section>

      <section className="faqh">
        <div className="duv">
          <div className="lado r">
            <h2>Dúvidas <em>comuns</em></h2>
            <Reembolso />
            <div className="txtlinks"><Link to={pageHref(RoutePath.HowItWorks)}>Ver todas as dúvidas <Seta /></Link></div>
          </div>
          <Perguntas itens={DUVIDAS} primeiraAberta />
        </div>
      </section>

      <section id="blog" className="blog">
        <div className="cab r">
          <div>
            <h2>Dicas de fisioterapia <br />e <em>Pilates em casa</em></h2>
            <p>Textos curtos para você entender melhor o seu corpo e se cuidar no dia a dia.</p>
          </div>
          <LinhaLink para={pageHref(RoutePath.Blog)}>Ver todos os textos</LinhaLink>
        </div>
        <ul className="posts">
          {BLOG_POSTS.slice(0, 4).map((p, i) => (
            <li key={p.slug} className="r" style={atraso(i % 2)}>
              <Link className="card" to={`${blogPostPath(p.slug)}/`}>
                <i><Foto src={p.image.src} alt={p.image.alt} width={1000} height={563} pequena /></i>
                <div><small>{p.category}<span>{p.readingMinutes} min de leitura</span></small><h3>{p.h1}</h3><p>{p.excerpt}</p><b>Ler artigo<Seta /></b></div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="redesec">
        <div className="cab r">
          <div>
            <h2>Me acompanhe <em>nas redes</em></h2>
            <p>Dicas de exercícios e um pouco do dia a dia dos atendimentos.</p>
          </div>
          <BotoesRedes />
        </div>
        <PostsInstagram />
      </section>

      <section className="fim" id="contato">
        <div className="dois">
          <div className="r">
            <h2>Atendo <em>perto de você</em></h2>
            <p>Atendo a partir da Praça da Árvore. Mora em outro bairro? Consulte pelo WhatsApp.</p>
            <ul className="bai">
              {NEIGHBORHOODS.map((b) => {
                const pagina = paginaDoBairro(b);
                return <li key={b}>{pagina ? <Link to={`${pagina.path}/`}>{b}</Link> : <span>{b}</span>}</li>;
              })}
            </ul>
          </div>
          <canvas id="maca" role="img" aria-label="Maca portátil" />
        </div>
        <div className="cta r">
          <div>
            <h2>Vamos marcar <em>sua avaliação?</em></h2>
            <p>Segunda a sexta, das 7h às 20h. Sábado, das 7h às 12h. As mensagens são respondidas todos os dias.</p>
            <div className="txtlinks"><Link to={pageHref(RoutePath.Contact)}>Prefere preencher uma ficha? <Seta /></Link></div>
          </div>
          <BotaoWhats href={wa}>(11) 99250-1384</BotaoWhats>
        </div>
      </section>
    </>
  );
};

export default Home;
