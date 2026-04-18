import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-slate-900 text-white pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
             <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Saudi Business Skyline" 
                className="w-full h-full object-cover"
             />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                {t('hero.title')} <br className="hidden md:block" />
                <span className="text-orange-500">{t('hero.titleHighlight')}</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mb-10 leading-relaxed">
                {t('hero.description')}
            </p>

            {/* Trust Points */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 mb-10 text-sm md:text-base font-medium">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                    <CheckCircle2 className="text-orange-500 w-5 h-5" />
                    <span>{t('hero.trust1')}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                    <CheckCircle2 className="text-orange-500 w-5 h-5" />
                    <span>{t('hero.trust2')}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                    <CheckCircle2 className="text-orange-500 w-5 h-5" />
                    <span>{t('hero.trust3')}</span>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a 
                    href="#register" 
                    className="bg-orange-600 hover:bg-orange-700 text-white text-lg font-bold py-4 px-10 rounded-xl transition-all shadow-[0_0_20px_rgba(249,115,22,0.5)] text-center"
                >
                    {t('hero.ctaPrimary')}
                </a>
                <a 
                    href="https://wa.me/966500000000" 
                    className="bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white text-lg font-bold py-4 px-10 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                    <MessageCircle />
                    {t('hero.ctaSecondary')}
                </a>
            </div>

        </div>
    </section>
  );
};

export default Hero;