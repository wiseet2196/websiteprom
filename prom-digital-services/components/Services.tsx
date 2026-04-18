import React from 'react';
import { Building2, Megaphone, Users, Landmark } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const { t, dir } = useLanguage();
  const arrow = dir === 'rtl' ? <span>&larr;</span> : <span>&rarr;</span>;

  const services = [
    {
      icon: <Building2 size={40} />,
      title: t('services.c1.title'),
      description: t('services.c1.desc'),
      cta: t('services.c1.cta')
    },
    {
      icon: <Megaphone size={40} />,
      title: t('services.c2.title'),
      description: t('services.c2.desc'),
      cta: t('services.c2.cta')
    },
    {
      icon: <Users size={40} />,
      title: t('services.c3.title'),
      description: t('services.c3.desc'),
      cta: t('services.c3.cta')
    },
     {
      icon: <Landmark size={40} />,
      title: t('services.c4.title'),
      description: t('services.c4.desc'),
      cta: t('services.c4.cta')
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                {t('services.title')}
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border border-slate-100 flex flex-col">
                    <div className="bg-orange-100 text-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                        {service.description}
                    </p>
                    <a href="#register" className="text-orange-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        {service.cta} <span aria-hidden="true">{arrow}</span>
                    </a>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Services;