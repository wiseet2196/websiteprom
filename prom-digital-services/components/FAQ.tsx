import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const faqs = [
    { question: t('faq.q1'), answer: t('faq.a1') },
    { question: t('faq.q2'), answer: t('faq.a2') },
    { question: t('faq.q3'), answer: t('faq.a3') },
    { question: t('faq.q4'), answer: t('faq.a4') },
    { question: t('faq.q5'), answer: t('faq.a5') }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">{t('faq.title')}</h2>
        </div>

        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-gray-200 rounded-xl overflow-hidden transition-all hover:border-orange-200">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-5 text-right rtl:text-right ltr:text-left bg-slate-50 hover:bg-slate-100 transition-colors"
            >
                <span className="font-bold text-slate-800">{question}</span>
                {isOpen ? <ChevronUp className="text-orange-500" /> : <ChevronDown className="text-gray-400" />}
            </button>
            {isOpen && (
                <div className="p-5 bg-white text-gray-600 leading-relaxed border-t border-gray-100 animate-fadeIn">
                    {answer}
                </div>
            )}
        </div>
    );
};

export default FAQ;