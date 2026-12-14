import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import LogoMark from './LogoMark';
import { CONTACT_INFO, SERVICES_DATA } from '../constants';
import { RoutePath } from '../types';
import { NEIGHBORHOOD_LANDINGS, SERVICE_ID_TO_LANDING } from '../lib/landing';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2D1A1E] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
          
          {/* Brand Identity Section */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="inline-flex items-center space-x-3 group">
              <span className="group-hover:scale-105 transition-transform">
                <LogoMark className="w-12 h-12" bg="#F9EBED" fg="#A95E6C" />
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-white leading-none">Jessica <span className="text-[#E9C4CB]">Rosa</span></span>
                <span className="text-[13px] text-[#E9C4CB] font-medium mt-1">Fisioterapeuta</span>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed font-medium text-base max-w-sm">
              Fisioterapia com foco em reabilitação musculoesquelética e Pilates domiciliar.
              Unindo ciência e acolhimento para devolver sua autonomia no conforto do seu lar.
            </p>
            <p className="text-white/70 text-sm font-bold">
              Jessica Rosa · Fisioterapeuta · {CONTACT_INFO.crefito}
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href={`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram da Jessica Rosa"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group"
              >
                <Instagram size={18} className="text-white/60 group-hover:text-white" />
              </a>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Enviar e-mail"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group"
              >
                <Mail size={18} className="text-white/60 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[13px] font-bold tracking-[0.04em] text-[#E9C4CB]">Navegação</h4>
            <ul className="space-y-4">
              {[
                { label: 'Início', path: RoutePath.Home },
                { label: 'Sobre Mim', path: RoutePath.About },
                { label: 'Serviços', path: RoutePath.Services },
                { label: 'Como funciona', path: RoutePath.HowItWorks },
                { label: 'Avaliações', path: RoutePath.Reviews },
                { label: 'Contato', path: RoutePath.Contact },
                { label: 'Privacidade e cookies', path: RoutePath.Privacy }
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/60 hover:text-[#E9C4CB] font-bold text-sm transition-colors flex items-center group">
                    <ArrowUpRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-[13px] font-bold tracking-[0.04em] text-[#E9C4CB]">Especialidades</h4>
            <ul className="space-y-4">
              {SERVICES_DATA.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link to={SERVICE_ID_TO_LANDING[service.id] ? `${SERVICE_ID_TO_LANDING[service.id]}/` : `${RoutePath.Services}#${service.id}`} className="text-white/60 hover:text-[#E9C4CB] font-bold text-sm transition-colors block">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/fisioterapia-pos-operatoria/" className="text-white/60 hover:text-[#E9C4CB] font-bold text-sm transition-colors block">
                  Fisioterapia Pós-Operatória
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-[13px] font-bold tracking-[0.04em] text-[#E9C4CB]">Atendimento</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Phone size={18} className="text-[#E9C4CB]" />
                </div>
                <div>
                  <p className="text-[13px] font-bold  text-white/60 mb-1">WhatsApp</p>
                  <a href={`https://wa.me/${CONTACT_INFO.phone}`} target="_blank" rel="noopener noreferrer" className="text-white/80 font-bold font-serif italic text-lg leading-none hover:text-[#E9C4CB]">11 99250-1384</a>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-lg">
                  <MapPin size={18} className="text-[#E9C4CB]" />
                </div>
                <div>
                  <p className="text-[13px] font-bold  text-white/60 mb-1">Localização</p>
                  <p className="text-white/60 text-sm font-medium leading-relaxed">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bairros atendidos */}
        <div className="pb-10 mb-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="text-[13px] font-bold tracking-[0.04em] text-[#E9C4CB]">Atendemos em casa:</span>
          {NEIGHBORHOOD_LANDINGS.map((p) => (
            <Link key={p.path} to={`${p.path}/`} className="text-white/60 hover:text-[#E9C4CB] font-bold text-sm transition-colors">
              {p.label}
            </Link>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-[13px] text-white/60 font-bold tracking-[0.04em]">
              © {currentYear} Jessica Rosa · Todos os direitos reservados
            </p>
            <div className="h-4 w-px bg-white/10 hidden md:block" />
            <div className="flex items-center space-x-6">
              <span className="text-[13px] font-bold text-white/50  border border-white/10 px-3 py-1 rounded-full">
                {CONTACT_INFO.crefito}
              </span>
              <span className="text-[13px] font-bold text-white/50  border border-white/10 px-3 py-1 rounded-full">
                Pilates certificado
              </span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Subtle Background Glows */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-primary/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />
    </footer>
  );
};

export default Footer;