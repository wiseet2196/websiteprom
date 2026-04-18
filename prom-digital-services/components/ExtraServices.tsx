import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ExtraServices: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 md:p-12 text-center max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('extra.title')}</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
                {t('extra.desc')}
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-right rtl:text-right ltr:text-left">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h4 className="font-bold text-slate-800 mb-2">{t('extra.s1.title')}</h4>
                    <p className="text-sm text-gray-500">{t('extra.s1.desc')}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h4 className="font-bold text-slate-800 mb-2">{t('extra.s2.title')}</h4>
                    <p className="text-sm text-gray-500">{t('extra.s2.desc')}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h4 className="font-bold text-slate-800 mb-2">{t('extra.s3.title')}</h4>
                    <p className="text-sm text-gray-500">{t('extra.s3.desc')}</p>
                </div>
            </div>
            <div className="mt-8">
                <span className="font-bold text-orange-600 text-lg">{t('extra.cta')}</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ExtraServices;