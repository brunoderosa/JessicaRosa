import React from 'react';
import { Chamada } from '../components/Blocos';
import { Certo } from '../components/Icones';
import { CONTACT_INFO } from '../constants';
import { whatsappDaPagina } from '../lib/mensagens';
import { RoutePath } from '../types';

const FATOS = [
  { titulo: 'Sessões de 50 minutos', texto: 'Individuais, com atenção só para você.' },
  { titulo: 'Eu levo o material', texto: 'Tapete, acessórios e maca portátil.' },
  { titulo: 'Recibo para reembolso', texto: 'Para pedir ao seu plano de saúde, quando ele oferece.' },
  { titulo: 'Pós em Ortopedia e Traumatologia', texto: 'Centro Universitário São Camilo.' },
  { titulo: 'Pilates certificado', texto: 'Para força, postura e autonomia entre as sessões.' },
  { titulo: 'Fisioterapeuta desde 2023', texto: 'Atendimento só em domicílio, na zona sul de SP.' },
];

const About: React.FC = () => (
  <>
    <section className="pag">
      <div className="duo pe">
        <div>
          <h1>Jessica Rosa, <em>fisioterapeuta em casa.</em></h1>
          <blockquote className="cita">“Acredito que o verdadeiro movimento começa quando o paciente se sente compreendido em sua totalidade.”</blockquote>
          <p className="intro mais">
            Sou Jessica Rosa, fisioterapeuta ({CONTACT_INFO.crefito}), e atendo na casa dos meus pacientes na zona sul de
            São Paulo. Minha formação técnica é a base para o seu bem-estar.
          </p>
          <ul className="marcas">
            <li><Certo />Pós-graduada pela São Camilo</li>
            <li><Certo />Ortopedia e Traumatologia</li>
            <li><Certo />{CONTACT_INFO.crefito}</li>
          </ul>
        </div>
        <div className="foto p45">
          <img
            src="/images/jessica-rosa-fisioterapeuta-abertura.webp"
            srcSet="/images/jessica-rosa-fisioterapeuta-abertura-900.webp 900w, /images/jessica-rosa-fisioterapeuta-abertura.webp 1500w"
            sizes="(max-width: 900px) 92vw, 540px"
            width={1500}
            height={1667}
            fetchPriority="high"
            alt="Jessica Rosa, fisioterapeuta, sorrindo de braços cruzados, de jaleco branco"
          />
        </div>
      </div>
    </section>

    <section>
      <div className="dois">
        <div className="r">
          <h2>Por que escolhi a fisioterapia <em>e o atendimento em casa</em></h2>
          <p>
            Escolhi a fisioterapia para acompanhar de perto a evolução de cada pessoa: o primeiro passo sem muleta,
            a escada subida sem medo, a dor que deixa de mandar na rotina.
          </p>
          <p>
            E escolhi atender em casa porque, para quem acabou de operar, está com dor ou tem dificuldade para sair,
            o deslocamento já é um obstáculo. No seu ambiente, adapto os exercícios à vida real.
          </p>
        </div>
        <ul className="fatos seis r">
          {FATOS.map((f) => <li key={f.titulo}><b>{f.titulo}</b>{f.texto}</li>)}
        </ul>
      </div>
    </section>

    <section className="semtopo">
      <div className="dois">
        <div className="foto p45 r">
          <img src="/images/jessica-rosa-fisioterapeuta-maos-unidas.webp" width={1000} height={1251} loading="lazy" decoding="async" alt="Jessica Rosa sentada à mesa, sorrindo, com as mãos unidas" />
        </div>
        <div className="r">
          <h2>Qualidade de vida em <em>cada detalhe.</em></h2>
          <p>Cada sessão é planejada após uma avaliação criteriosa, respeitando o seu ritmo e limitações.</p>
          <ul className="marcas">
            <li><Certo />Cuidado individual</li>
            <li><Certo />Ética profissional</li>
          </ul>
        </div>
      </div>
    </section>

    <section className="semtopo">
      <Chamada
        titulo={<>Vamos marcar <em>sua avaliação?</em></>}
        texto="Segunda a sexta, das 7h às 20h. Sábado, das 7h às 12h. As mensagens são respondidas todos os dias."
        href={whatsappDaPagina(RoutePath.About)}
        botao="Falar com a Jessica"
      />
    </section>
  </>
);

export default About;
