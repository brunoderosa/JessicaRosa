import React from 'react';
import { Link } from 'react-router-dom';
import LogoFull from './LogoFull';
import { CONTACT_INFO, SERVICES_DATA } from '../constants';
import { pageHref } from '../lib/seo';
import { RoutePath } from '../types';
import { NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_LANDING } from '../lib/landing';

const link = 'inline-block py-1 hover:text-[#242122] hover:underline underline-offset-4';
const title = 'mb-3 font-semibold text-[#242122] !tracking-normal';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-[#5C5758] text-[15px] leading-relaxed">
      <div className="max-w-6xl mx-auto px-5">
        <div className="border-t border-[#E3E0DE] py-12 md:py-16 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex" aria-label="Jessica Rosa, fisioterapeuta - início"><LogoFull /></Link>
            <p className="mt-5 max-w-sm">
              Fisioterapia com foco em reabilitação musculoesquelética e Pilates domiciliar.
              Unindo ciência e acolhimento para devolver sua autonomia no conforto do seu lar.
            </p>
            <p className="mt-4">Jessica Rosa · Fisioterapeuta · {CONTACT_INFO.crefito}<br />Pilates certificado</p>
          </div>

          <div className="lg:col-span-2">
            <h4 className={title}>Navegação</h4>
            <ul>
              {[
                { label: 'Início', path: RoutePath.Home },
                { label: 'Sobre Mim', path: RoutePath.About },
                { label: 'Serviços', path: RoutePath.Services },
                { label: 'Como funciona', path: RoutePath.HowItWorks },
                { label: 'Avaliações', path: RoutePath.Reviews },
                { label: 'Blog', path: RoutePath.Blog },
                { label: 'Contato', path: RoutePath.Contact },
                { label: 'Privacidade e cookies', path: RoutePath.Privacy }
              ].map((l) => <li key={l.path}><Link to={pageHref(l.path)} className={link}>{l.label}</Link></li>)}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className={title}>Especialidades</h4>
            <ul>
              {SERVICES_DATA.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link to={SERVICE_ID_TO_LANDING[service.id] ? `${SERVICE_ID_TO_LANDING[service.id]}/` : `${pageHref(RoutePath.Services)}#${service.id}`} className={link}>{service.title}</Link>
                </li>
              ))}
              <li><Link to="/fisioterapia-pos-operatoria/" className={link}>Fisioterapia Pós-Operatória</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h4 className={title}>Atendimento</h4>
            <p>{CONTACT_INFO.location}</p>
            <ul className="mt-2">
              <li><a href={`https://wa.me/${CONTACT_INFO.phone}`} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp 11 99250-1384</a></li>
              <li><a href={`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className={link}>Instagram {CONTACT_INFO.instagram}</a></li>
              <li><a href={`mailto:${CONTACT_INFO.email}`} className={link}>{CONTACT_INFO.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E3E0DE] py-8">
          <p className="flex flex-wrap gap-x-5">
            <span className="py-1">Atendemos em casa:</span>
            {NEIGHBORHOOD_LANDINGS.map((p) => <Link key={p.path} to={`${p.path}/`} className={link}>{p.label}</Link>)}
          </p>
          <p className="mt-6">© {currentYear} Jessica Rosa · Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
