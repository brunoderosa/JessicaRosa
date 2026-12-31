import React from 'react';
import { Link } from 'react-router-dom';
import { BotaoWhats } from '../components/Blocos';
import Foto from '../components/Foto';
import { Certo, Seta } from '../components/Icones';
import { SERVICES_DATA } from '../constants';
import { LANDING_BY_PATH, NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_EXTRA_LANDING, SERVICE_ID_TO_LANDING } from '../lib/landing';
import { whatsappLink } from '../lib/whatsapp';

/** Como o serviço aparece na mensagem do WhatsApp, quando o título não cabe bem na frase. */
const NOME_NA_MENSAGEM: Record<string, string> = {
  'Mat Pilates Domiciliar': 'Mat Pilates',
  'Terapias Manuais – Drenagem Linfática': 'drenagem linfática',
};

const Services: React.FC = () => (
  <>
    <section className="pag">
      <span className="olho">Atendimento em domicílio</span>
      <h1>Fisioterapia e Pilates <em>em casa.</em></h1>
      <p className="intro">Tratamentos baseados em evidências científicas, na sua casa, na Saúde, Vila Mariana e região.</p>
    </section>

    <section className="semtopo linhas">
      {SERVICES_DATA.map((s, i) => {
        const paginas = [SERVICE_ID_TO_LANDING[s.id], SERVICE_ID_TO_EXTRA_LANDING[s.id]].filter(Boolean);
        return (
          <div key={s.id} id={s.id} className="linha">
            <div className="foto p43">
              <Foto src={s.image} alt={s.imageAlt} width={1400} height={1050} principal={i === 0} />
            </div>
            <div>
              <h2>{s.title}</h2>
              <p>{s.fullDescription}</p>
              {s.benefits && (
                <>
                  <p className="ind">Indicado para:</p>
                  <ul className="lista">{s.benefits.map((b) => <li key={b}><Certo /><span>{b}</span></li>)}</ul>
                </>
              )}
              <BotaoWhats href={whatsappLink(`Olá Jessica! Vi seu site e gostaria de saber mais sobre ${NOME_NA_MENSAGEM[s.title] ?? s.title} em casa.`)}>Solicitar orçamento</BotaoWhats>
              {paginas.length > 0 && (
                <div className="txtlinks">
                  {paginas.map((p, n) => (
                    <Link key={p} to={`${p}/`}>
                      {n === 0 ? `Saiba mais sobre ${LANDING_BY_PATH[p].label.toLowerCase()}` : LANDING_BY_PATH[p].label} <Seta />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>

    <section className="serv">
      <h2>Atendimento em casa <em>por bairro</em></h2>
      <p className="mais">Veja como funciona o atendimento perto de você.</p>
      <ul className="bai">
        {NEIGHBORHOOD_LANDINGS.map((p) => <li key={p.path}><Link to={`${p.path}/`}>{p.label}</Link></li>)}
      </ul>
      <blockquote className="cita solta">“Reconecte-se com seu bem-estar. Cuide do seu corpo com tratamentos personalizados”</blockquote>
    </section>
  </>
);

export default Services;
