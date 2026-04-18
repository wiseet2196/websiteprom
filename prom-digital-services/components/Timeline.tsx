import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Timeline: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      id: 1,
      title: t('timeline.s1.title'),
      description: t('timeline.s1.desc')
    },
    {
      id: 2,
      title: t('timeline.s2.title'),
      description: t('timeline.s2.desc')
    },
    {
      id: 3,
      title: t('timeline.s3.title'),
      description: t('timeline.s3.desc')
    },
    {
      id: 4,
      title: t('timeline.s4.title'),
      description: t('timeline.s4.desc')
    },
    {
      id: 5,
      title: t('timeline.s5.title'),
      description: t('timeline.s5.desc')
    }
  ];

  return (
    <section id="timeline" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('timeline.title')}
            </h2>
            <p className="text-gray-400">{t('timeline.subtitle')}</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line for Desktop */}
            <div className="absolute right-1/2 rtl:right-1/2 ltr:left-1/2 transform translate-x-1/2 rtl:translate-x-1/2 ltr:-translate-x-1/2 h-full w-1 bg-slate-700 hidden md:block rounded-full"></div>

            <div className="space-y-12">
                {steps.map((step, index) => (
                    <div key={step.id} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                        
                        {/* Text Side */}
                        <div className={`flex-1 text-center ${index % 2 === 0 ? 'md:text-left rtl:md:text-left ltr:md:text-right pl-0 md:pl-12 rtl:md:pl-12 ltr:md:pr-12' : 'md:text-right rtl:md:text-right ltr:md:text-left pr-0 md:pr-12 rtl:md:pr-12 ltr:md:pl-12'}`}>
                            <h3 className="text-xl font-bold text-orange-500 mb-2">{step.title}</h3>
                            <p className="text-gray-300 leading-relaxed">{step.description}</p>
                        </div>

                        {/* Number Circle */}
                        <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-orange-600 border-4 border-slate-800 flex items-center justify-center text-xl md:text-2xl font-bold shadow-[0_0_15px_rgba(234,88,12,0.5)] shrink-0">
                            {step.id}
                        </div>

                        {/* Empty Side for Balance */}
                        <div className="flex-1 hidden md:block"></div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;