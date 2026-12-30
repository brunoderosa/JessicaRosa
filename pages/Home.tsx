import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BotaoWhats, LinhaLink, Perguntas, Reembolso } from '../components/Blocos';
import Depoimentos from '../components/Depoimentos';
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
  { q: 'O que eu preciso ter em casa?', a: 'Só um espaço livre do tamanho de um tapete de yoga, com um pouco de folga em volta. Para a drenagem e a massagem, um espaço para a maca portátil.' },
  { q: 'O atendimento é por convênio?', a: 'Não, é particular. Se o seu plano reembolsa fisioterapia, você recebe recibo e pode pedir o reembolso, de acordo com as regras dele.' },
  { q: 'Quanto custa?', a: 'O valor depende do tipo de atendimento, da frequência das sessões e do bairro. Me conte pelo WhatsApp o que você precisa e onde mora, e eu passo o valor antes de marcarmos a avaliação. O deslocamento e o material já estão incluídos.' },
  { q: 'Preciso de pedido médico?', a: 'Não é obrigatório para fazer a avaliação. Se você tiver pedido, laudos ou exames, separe para a primeira sessão. Alguns planos exigem o pedido para reembolsar.' },
  { q: 'E se eu precisar desmarcar?', a: 'Avise pelo WhatsApp com a maior antecedência possível, para remarcarmos.' },
];

// Partes da frase; a segunda entra em itálico rosé, como nos títulos.
const FRASE = ['Meu objetivo não é apenas tratar uma dor, mas devolver a', 'liberdade do movimento', 'a cada paciente.'];
const palavras = (trecho: string, inicio: number) =>
  trecho.split(' ').map((p, i) => <React.Fragment key={i}>{i > 0 && ' '}<span style={{ '--i': inicio + i } as React.CSSProperties}>{p}</span></React.Fragment>);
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
      {/* Abertura: no celular, a foto da mesa; no computador, a de braços cruzados. A primeira tela é pré-carregada em scripts/prerender.mjs. */}
      <section className="hero" id="inicio">
        <div className="abre">
          <p className="nome" id="nm">Jessica Rosa</p>
          <span className="olho"><span className="pc">Fisioterapia em casa · </span>Zona Sul de São Paulo</span>
          <h1>Fisioterapia e Pilates <em>no conforto da sua casa.</em></h1>
          <p className="apoio">Fisioterapia, Mat Pilates e Terapias Manuais com a fisioterapeuta Jessica Rosa, na Saúde, Vila Mariana, Jabaquara e região.</p>
          <p className="prova">
            <span className="est" aria-hidden="true">★★★★★</span>
            <span><Link className="lnk" to={pageHref(RoutePath.Reviews)}>5,0 no Google</Link><span className="pc">, com mais de 50 avaliações</span></span>
          </p>
          <p className="cred"><span>Pós-graduada pela São Camilo</span><span>{CONTACT_INFO.crefito}</span></p>
          <BotaoWhats href={wa} id="cta-abertura">Agendar pelo WhatsApp</BotaoWhats>
        </div>
        <div className="pessoa">
          <picture>
            <source media="(max-width: 699px)" srcSet="/images/jessica-rosa-planejando-atendimento-800.webp 800w, /images/jessica-rosa-planejando-atendimento-1100.webp 1100w, /images/jessica-rosa-planejando-atendimento.webp 1400w" sizes="100vw" />
            <img id="ps" src="/images/jessica-rosa-fisioterapeuta-abertura.webp" srcSet="/images/jessica-rosa-fisioterapeuta-abertura-900.webp 900w, /images/jessica-rosa-fisioterapeuta-abertura.webp 1500w" sizes="54vw" width={1500} height={1667} fetchPriority="high" alt="Jessica Rosa, fisioterapeuta, sorrindo, de jaleco branco" />
          </picture>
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
            <img src="/images/jessica-rosa-fisioterapeuta-maos-unidas.webp" width={1000} height={1251} loading="lazy" decoding="async" alt="Jessica Rosa, fisioterapeuta, sorrindo com as mãos unidas, em uma sala de parede cor-de-rosa" />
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
                {palavras(FRASE[0], 0)} <em>{palavras(FRASE[1], 10)}</em> {palavras(FRASE[2], 13)}
              </blockquote>
              <p className="assina"><b>Jessica Rosa</b><small>{CONTACT_INFO.crefito}</small></p>
            </div>
            <div className="l3" id="l3" role="img" aria-label="Rosa do logo da Jessica Rosa, dentro de um aro" />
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

      <Depoimentos />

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
          <Perguntas itens={DUVIDAS} />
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
            <h2>Me acompanhe <em>no Instagram</em></h2>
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
        <div className="marcar">
          <picture className="r">
            <source media="(max-width: 699px)" srcSet="/images/jessica-rosa-fisioterapeuta-abertura-900.webp" />
            <img src="/images/jessica-rosa-planejando-atendimento.webp" width={1400} height={933} loading="lazy" decoding="async" alt="Jessica Rosa, fisioterapeuta, sorrindo, de jaleco branco" />
          </picture>
          <div className="r" style={atraso(1)}>
            <h2>Vamos marcar <em>sua avaliação?</em></h2>
            <p>Me conte pelo WhatsApp o que você está sentindo.</p>
            <BotaoWhats href={wa}>Agendar pelo WhatsApp</BotaoWhats>
            <p className="num">(11) 99250-1384</p>
            <dl>
              <div><dt>Segunda a sexta</dt><dd>7h às 20h</dd></div>
              <div><dt>Sábado</dt><dd>7h às 12h</dd></div>
            </dl>
            <p className="obs">As mensagens são respondidas todos os dias.</p>
            <div className="txtlinks"><Link to={pageHref(RoutePath.Contact)}>Prefere preencher uma ficha? <Seta /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
