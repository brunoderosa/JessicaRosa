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


  return (
    <nav className={`fixed w-full z-50 bg-white py-3 border-b transition-colors duration-300 ${scrolled || isOpen ? 'border-[#E3E0DE]' : 'border-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex justify-between items-center">
          <Link to="/" aria-label="Jessica Rosa, fisioterapeuta - início">
            <LogoFull />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={pageHref(item.path)}
                className={`text-[15px] font-semibold transition-colors hover:text-[#242122] ${
                  isActive(item.path) ? 'text-[#242122]' : 'text-[#5C5758]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-dark text-white px-5 py-2.5 rounded-full font-semibold text-[15px] hover:opacity-85 transition-opacity"
            >
              Agendar avaliação
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#242122] p-2 -mr-2" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white py-6 px-5 space-y-5">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={pageHref(item.path)}
              onClick={() => setIsOpen(false)}
              className={`block text-xl font-semibold ${
                isActive(item.path) ? 'text-[#242122]' : 'text-[#5C5758]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-dark text-white py-4 rounded text-center font-semibold text-lg"
          >
            Fazer Agendamento
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;