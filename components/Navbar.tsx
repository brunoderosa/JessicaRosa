import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HeartPulse } from 'lucide-react';
import { RoutePath } from '../types';
import { whatsappLink } from '../lib/whatsapp';
import { normalizePath } from '../lib/seo';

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
    { label: 'Contato', path: RoutePath.Contact },
  ];

  const isActive = (path: string) => normalizePath(location.pathname) === path;


  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-3 glass shadow-sm' : 'py-5 md:py-6 bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
               <HeartPulse className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl text-[#2D1A1E] leading-none">Jessica Rosa</span>
              <span className="text-[13px] text-[#6e5559] font-medium mt-1">Fisioterapeuta · CREFITO-3 384266-F</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-[15px] font-semibold transition-all hover:text-primary ${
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
              className="bg-dark text-white px-5 py-2.5 rounded-full font-semibold text-[15px] hover:bg-primary transition-all"
            >
              Agendar avaliação
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary p-2" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen}>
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
              to={item.path}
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