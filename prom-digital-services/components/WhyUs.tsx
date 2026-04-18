import React from 'react';
import { TrendingUp, ShieldCheck, Globe, Briefcase, Users, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const WhyUs: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Why Saudi */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-slate-900 border-r-4 rtl:border-r-4 ltr:border-l-4 rtl:border-l-0 ltr:border-r-0 border-orange-500 rtl:pr-4 ltr:pl-4">
              {t('whyus.saudi.title')}
            </h2>
            <div className="space-y-6">
                <FeatureItem 
                    icon={<TrendingUp className="text-white w-6 h-6" />}
                    title={t('whyus.saudi.p1.title')}
                    description={t('whyus.saudi.p1.desc')}
                />
                <FeatureItem 
                    icon={<Globe className="text-white w-6 h-6" />}
                    title={t('whyus.saudi.p2.title')}
                    description={t('whyus.saudi.p2.desc')}
                />
                <FeatureItem 
                    icon={<ShieldCheck className="text-white w-6 h-6" />}
                    title={t('whyus.saudi.p3.title')}
                    description={t('whyus.saudi.p3.desc')}
                />
            </div>
          </div>

          {/* Why Prom */}
          <div className="space-y-8 bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 border-r-4 rtl:border-r-4 ltr:border-l-4 rtl:border-l-0 ltr:border-r-0 border-slate-900 rtl:pr-4 ltr:pl-4">
              {t('whyus.prom.title')}
            </h2>
             <div className="space-y-6">
                <FeatureItem 
                    variant="dark"
                    icon={<Briefcase className="text-orange-500 w-6 h-6" />}
                    title={t('whyus.prom.p1.title')}
                    description={t('whyus.prom.p1.desc')}
                />
                <FeatureItem 
                    variant="dark"
                    icon={<Users className="text-orange-500 w-6 h-6" />}
                    title={t('whyus.prom.p2.title')}
                    description={t('whyus.prom.p2.desc')}
                />
                <FeatureItem 
                    variant="dark"
                    icon={<LayoutDashboard className="text-orange-500 w-6 h-6" />}
                    title={t('whyus.prom.p3.title')}
                    description={t('whyus.prom.p3.desc')}
                />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

interface FeatureItemProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    variant?: 'light' | 'dark';
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description, variant = 'light' }) => {
    const bgClass = variant === 'light' ? 'bg-orange-500' : 'bg-slate-900';
    
    return (
        <div className="flex gap-4 items-start">
            <div className={`${bgClass} p-3 rounded-xl shadow-md shrink-0`}>
                {icon}
            </div>
            <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
        </div>
    );
};

export default WhyUs;