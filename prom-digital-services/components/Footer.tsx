import React from 'react';
import { ArrowUpRight, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
            
            {/* Logo & About */}
            <div className="md:col-span-1">
                <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter mb-4">
                    <span className="text-white text-3xl">PROM</span>
                    <ArrowUpRight className="text-orange-500 w-6 h-6 stroke-[3]" />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {t('footer.about')}
                </p>
                <div className="flex gap-4">
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors">
                        <Instagram size={20} />
                    </a>
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors">
                        <MessageCircle size={20} />
                    </a>
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">{t('footer.links')}</h4>
                <ul className="space-y-3 text-gray-400">
                    <li><a href="#" className="hover:text-orange-500 transition-colors">{t('nav.home')}</a></li>
                    <li><a href="#about" className="hover:text-orange-500 transition-colors">{t('nav.about')}</a></li>
                    <li><a href="#services" className="hover:text-orange-500 transition-colors">{t('nav.services')}</a></li>
                    <li><a href="#faq" className="hover:text-orange-500 transition-colors">{t('nav.faq')}</a></li>
                </ul>
            </div>

            {/* Legal */}
            <div>
                <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">{t('footer.legal')}</h4>
                <ul className="space-y-3 text-gray-400">
                    <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.privacy')}</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.terms')}</a></li>
                    <li><a href="#register" className="hover:text-orange-500 transition-colors">{t('footer.consult')}</a></li>
                </ul>
            </div>

            {/* Contact */}
            <div>
                <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">{t('footer.contact')}</h4>
                <ul className="space-y-4 text-gray-400">
                    <li className="flex gap-3">
                        <span className="text-orange-500 font-bold">{t('footer.phone')}</span>
                        <span dir="ltr">+966 5X XXX XXXX</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-orange-500 font-bold">{t('footer.email')}</span>
                        <span>info@prom.sa</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-orange-500 font-bold">{t('footer.address')}</span>
                        <span>{t('footer.addressText')}</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-gray-500 text-sm">
            {t('footer.copy')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;