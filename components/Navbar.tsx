import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LogoFull from './LogoFull';
import { RoutePath } from '../types';
import { whatsappLink } from '../lib/whatsapp';
import { normalizePath, pageHref } from '../lib/seo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', path: RoutePath.Home },
    { label: 'Sobre', path: RoutePath.About },
    { label: 'Serviços', path: RoutePath.Services },
    { label: 'Blog', path: RoutePath.Blog },
    { label: 'Contato', path: RoutePath.Contact },
  ];

  const isActive = (path: string) => {
    const current = normalizePath(location.pathname);
    return current === path || (path === RoutePath.Blog && current.startsWith(`${RoutePath.Blog}/`));
  };

  // No Início o topo é vinho: menu claro até a página rolar
  const light = normalizePath(location.pathname) === RoutePath.Home && !scrolled && !isOpen;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled || isOpen ? 'py-3 glass shadow-sm' : 'py-5 md:py-6 bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" aria-label="Jessica Rosa, fisioterapeuta - início">
            <LogoFull dark={light} />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={pageHref(item.path)}
                className={`nav-link text-[15px] font-semibold ${
                  light ? 'text-white' : isActive(item.path) ? 'text-primary' : 'text-[#6E5A5D]'
                } ${isActive(item.path) ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 rounded-full font-semibold text-[15px] transition-all ${light ? 'bg-white text-[#4A1228] hover:bg-[#F6D3DA]' : 'bg-dark text-white hover:bg-primary'}`}
            >
              Agendar avaliação
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`p-2 ${light ? 'text-white' : 'text-primary'}`} aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 py-8 px-8 space-y-6 shadow-2xl animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={pageHref(item.path)}
              onClick={() => setIsOpen(false)}
              className={`block text-2xl font-bold ${
                isActive(item.path) ? 'text-primary' : 'text-[#6E5A5D]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-primary text-white py-5 rounded-2xl text-center font-bold text-lg"
          >
            Fazer Agendamento
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;