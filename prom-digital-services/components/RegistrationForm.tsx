import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const RegistrationForm: React.FC = () => {
  const [hasForeignCompany, setHasForeignCompany] = useState<boolean | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
        setFormSubmitted(true);
    }, 1000);
  };

  if (formSubmitted) {
    return (
        <section id="register" className="py-20 bg-slate-100">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white rounded-3xl p-12 shadow-xl text-center">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={48} />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">{t('form.success.title')}</h3>
                    <p className="text-gray-600 text-lg">
                        {t('form.success.desc')}
                    </p>
                </div>
            </div>
        </section>
    );
  }

  return (
    <section id="register" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('form.title')}
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
                {t('form.desc')}
            </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white text-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl space-y-8">
            
            {/* 1. Basic Info */}
            <div>
                <h3 className="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{t('form.sec1')}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2">{t('form.name')} *</label>
                        <input type="text" required className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">{t('form.mobile')} *</label>
                        <input type="tel" required placeholder="+966..." className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">{t('form.email')} *</label>
                        <input type="email" required className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">{t('form.country')} *</label>
                        <input type="text" required className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
                    </div>
                </div>
            </div>

            {/* 2. Company Info */}
            <div>
                <h3 className="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{t('form.sec2')}</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2">{t('form.companyName')}</label>
                        <input type="text" className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">{t('form.activity')}</label>
                        <select className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition">
                            <option value="">{t('form.selectActivity')}</option>
                            <option value="tech">{t('form.act.tech')}</option>
                            <option value="trade">{t('form.act.trade')}</option>
                            <option value="contracting">{t('form.act.contracting')}</option>
                            <option value="consulting">{t('form.act.consulting')}</option>
                            <option value="logistics">{t('form.act.logistics')}</option>
                            <option value="other">{t('form.act.other')}</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-3">{t('form.serviceType')}</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-orange-50 hover:border-orange-300 transition">
                            <input type="checkbox" className="w-4 h-4 text-orange-600 accent-orange-500" />
                            <span className="text-sm">{t('form.srv.est')}</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-orange-50 hover:border-orange-300 transition">
                            <input type="checkbox" className="w-4 h-4 text-orange-600 accent-orange-500" />
                            <span className="text-sm">{t('form.srv.pr')}</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-orange-50 hover:border-orange-300 transition">
                            <input type="checkbox" className="w-4 h-4 text-orange-600 accent-orange-500" />
                            <span className="text-sm">{t('form.srv.hr')}</span>
                        </label>
                         <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-orange-50 hover:border-orange-300 transition">
                            <input type="checkbox" className="w-4 h-4 text-orange-600 accent-orange-500" />
                            <span className="text-sm">{t('form.srv.other')}</span>
                        </label>
                    </div>
                </div>
            </div>

            {/* 3. Conditional Foreign Company */}
            <div>
                 <h3 className="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{t('form.sec3')}</h3>
                 <div className="mb-4">
                    <p className="font-semibold mb-3">{t('form.q.hasCompany')}</p>
                    <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                                type="radio" 
                                name="hasCompany" 
                                className="w-5 h-5 accent-orange-500" 
                                onChange={() => setHasForeignCompany(true)}
                            />
                            <span>{t('form.yes')}</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                                type="radio" 
                                name="hasCompany" 
                                className="w-5 h-5 accent-orange-500"
                                onChange={() => setHasForeignCompany(false)} 
                            />
                            <span>{t('form.no')}</span>
                        </label>
                    </div>
                 </div>

                 {hasForeignCompany === true && (
                     <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 animate-fadeIn space-y-4">
                         <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold mb-2">{t('form.hqCountry')}</label>
                                <input type="text" className="w-full bg-white border border-gray-300 rounded-lg p-3" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">{t('form.legalEntity')}</label>
                                <input type="text" className="w-full bg-white border border-gray-300 rounded-lg p-3" />
                            </div>
                         </div>
                         <div>
                             <p className="font-semibold mb-2 text-sm">{t('form.q.financials')}</p>
                             <div className="flex gap-6">
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="financials" className="w-4 h-4 accent-orange-500" />
                                    <span>{t('form.yes')}</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="financials" className="w-4 h-4 accent-orange-500" />
                                    <span>{t('form.no')}</span>
                                </label>
                             </div>
                         </div>
                     </div>
                 )}

                {hasForeignCompany === false && (
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800 animate-fadeIn">
                        {t('form.note.noCompany')}
                    </div>
                )}
            </div>

            {/* 4. Notes */}
            <div>
                 <h3 className="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{t('form.sec4')}</h3>
                 <textarea 
                    rows={4} 
                    placeholder={t('form.placeholder.notes')}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none transition"
                 ></textarea>
            </div>

            <div className="text-center pt-4">
                <button 
                    type="submit" 
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xl py-4 px-12 rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-3 mx-auto"
                >
                    <Send size={20} />
                    {t('form.submit')}
                </button>
                <p className="text-gray-500 text-sm mt-4">
                    {t('form.footer')}
                </p>
            </div>

        </form>
      </div>
    </section>
  );
};

export default RegistrationForm;