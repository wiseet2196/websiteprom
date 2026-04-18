import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, toggleLanguage, language } = useLanguage();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: t('nav.home'), href: '#' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.timeline'), href: '#timeline' },
    { name: t('nav.faq'), href: '#faq' },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      {/* Main Navbar */}
      <nav className="bg-transparent py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <span className="text-white text-4xl">PROM</span>
            <ArrowUpRight className="text-orange-500 w-8 h-8 stroke-[3]" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white/90 hover:text-orange-400 font-semibold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* Language Toggle */}
            <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-white hover:text-orange-400 transition-colors font-semibold"
            >
                <Globe size={20} />
                <span>{t('nav.lang')}</span>
            </button>

            {/* CTA Button */}
            <a 
              href="#register" 
              className="bg-white text-slate-900 px-6 py-2.5 rounded-lg font-bold hover:bg-orange-50 transition-colors shadow-lg"
            >
              {t('nav.register')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
                onClick={toggleLanguage}
                className="text-white flex items-center gap-1 font-semibold"
            >
                <Globe size={20} />
                <span className="text-sm">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button className="text-white" onClick={toggleMenu}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t mt-4 p-4 flex flex-col gap-4 shadow-xl mx-4 rounded-xl">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-slate-800 font-semibold py-2 border-b border-gray-100"
              >
                {link.name}
              </a>
            ))}
             <a 
              href="#register" 
              onClick={() => setIsMenuOpen(false)}
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-center mt-2"
            >
              {t('nav.register')}
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;