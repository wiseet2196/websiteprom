import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Header
    'nav.home': 'الرئيسية',
    'nav.about': 'عن بروم',
    'nav.services': 'خدمات التأسيس',
    'nav.timeline': 'خطوات العمل',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.register': 'سجّل بياناتك الآن',
    'nav.lang': 'English',
    
    // Hero
    'hero.title': 'نأسس شركتك في السعودية',
    'hero.titleHighlight': 'من الألف للياء',
    'hero.description': 'بروم للخدمات الرقمية تساعدك في تأسيس شركتك في المملكة، وفتح السجل التجاري، والحصول على التراخيص، مع حلول متكاملة للعلاقات العامة والموارد البشرية والمحاسبة.',
    'hero.trust1': 'فريق متخصص في المستثمرين الأجانب',
    'hero.trust2': 'متابعة كاملة حتى بدء نشاطك',
    'hero.trust3': 'التزام بالأنظمة واللوائح السعودية',
    'hero.ctaPrimary': 'ابدأ تأسيس شركتك الآن',
    'hero.ctaSecondary': 'تواصل واتساب',
    
    // WhyUs
    'whyus.saudi.title': 'لماذا تأسيس شركتك في السعودية؟',
    'whyus.saudi.p1.title': 'سوق كبير ونمو اقتصادي قوي',
    'whyus.saudi.p1.desc': 'المملكة تشهد تحولاً اقتصادياً ضخماً يوفر فرصاً استثمارية غير مسبوقة في كافة القطاعات.',
    'whyus.saudi.p2.title': 'تسهيلات للمستثمر الأجنبي',
    'whyus.saudi.p2.desc': 'مبادرات حكومية مستمرة لتسهيل دخول الشركات العالمية ورواد الأعمال للسوق السعودي.',
    'whyus.saudi.p3.title': 'بيئة تشريعية واضحة',
    'whyus.saudi.p3.desc': 'أنظمة ولوائح حديثة تضمن حقوق المستثمرين وتعزز من جاذبية بيئة الأعمال.',
    'whyus.prom.title': 'لماذا بروم شريك مناسب لك؟',
    'whyus.prom.p1.title': 'خبرة في الهيكلة',
    'whyus.prom.p1.desc': 'خبرة في تأسيس وتأسيس هياكل الشركات للمستثمرين من خارج المملكة بأفضل الممارسات.',
    'whyus.prom.p2.title': 'فريق قانوني ومحاسبي',
    'whyus.prom.p2.desc': 'فريق متكامل يغنيك عن التعامل مع جهات متعددة، نوفر لك الحلول تحت سقف واحد.',
    'whyus.prom.p3.title': 'إدارة رقمية كاملة',
    'whyus.prom.p3.desc': 'إدارة رقمية متطورة لكل خطوات التأسيس والمتابعة لضمان السرعة والدقة.',

    // Services
    'services.title': 'خدماتنا لتأسيس وإدارة أعمالك',
    'services.c1.title': 'تأسيس الشركة في المملكة',
    'services.c1.desc': 'نساعدك في اختيار الكيان القانوني المناسب، واستخراج السجل التجاري، وفتح الملف الضريبي، والتسجيل في الغرفة التجارية، وفتح الحساب البنكي.',
    'services.c1.cta': 'ابدأ التأسيس',
    'services.c2.title': 'خدمات العلاقات العامة',
    'services.c2.desc': 'بناء الصورة الذهنية لشركتك، إعداد البيانات الصحفية، إدارة المحتوى والقنوات الرقمية، والتنسيق مع الجهات ذات العلاقة لتعزيز حضور علامتك.',
    'services.c2.cta': 'اطلب الخدمة',
    'services.c3.title': 'خدمات الموارد البشرية',
    'services.c3.desc': 'إعداد عقود الموظفين وفق نظام العمل السعودي، لوائح تنظيم العمل، سياسات الحضور والانصراف، إدارة ملفات الموظفين، وتسهيل إجراءات الاستقدام.',
    'services.c3.cta': 'اطلب الخدمة',
    'services.c4.title': 'الخدمات الحكومية والبنكية',
    'services.c4.desc': 'تخليص كافة المعاملات الحكومية وفتح الحسابات البنكية التجارية، ومتابعة التراخيص الخاصة بالنشاط لضمان الامتثال الكامل.',
    'services.c4.cta': 'اطلب الخدمة',

    // Timeline
    'timeline.title': 'كيف نبدأ معك خطوة بخطوة؟',
    'timeline.subtitle': 'رحلة واضحة المعالم من الفكرة إلى الشركة القائمة',
    'timeline.s1.title': 'تعبئة نموذج التسجيل الإلكتروني',
    'timeline.s1.desc': 'تسجل بياناتك الأساسية ونوع الخدمة المطلوبة عبر موقعنا بسهولة.',
    'timeline.s2.title': 'مكالمة استشارية أولية',
    'timeline.s2.desc': 'يتواصل معك أحد مستشارينا لفهم وضعك الحالي وأهدافك الاستثمارية بدقة.',
    'timeline.s3.title': 'تجهيز الخطة والإجراءات',
    'timeline.s3.desc': 'نجهز لك هيكلة الشركة المناسبة، والكيان القانوني، وقائمة الوثائق المطلوبة.',
    'timeline.s4.title': 'تنفيذ إجراءات التأسيس',
    'timeline.s4.desc': 'نتولى التقديم على المنصات الحكومية المعنية حتى إصدار السجلات والتراخيص الرسمية.',
    'timeline.s5.title': 'خدمات ما بعد التأسيس',
    'timeline.s5.desc': 'نوفر لك خدمات العلاقات العامة، الموارد البشرية، لضمان انطلاقة منظمة وقوية.',

    // FAQ
    'faq.title': 'الأسئلة الشائعة حول تأسيس الشركات',
    'faq.q1': 'كم يستغرق وقت تأسيس الشركة؟',
    'faq.a1': 'تختلف المدة حسب نوع النشاط والكيان القانوني، ولكن بشكل عام يمكن إصدار السجل التجاري خلال أيام معدودة بعد اكتمال الوثائق، وتراخيص التشغيل قد تستغرق وقتاً أطول قليلاً.',
    'faq.q2': 'هل أحتاج للحضور شخصيًا إلى السعودية؟',
    'faq.a2': 'في معظم الخطوات لا يشترط الحضور الشخصي ويمكننا إتمام الإجراءات بالوكالة، ولكن قد تتطلب بعض الإجراءات البنكية النهائية حضور المدير العام.',
    'faq.q3': 'هل يشترط وجود شريك سعودي؟',
    'faq.a3': 'لا، تتيح المملكة العربية السعودية الآن للمستثمرين الأجانب التملك بنسبة 100% في معظم القطاعات والأنشطة التجارية.',
    'faq.q4': 'ما هي أقل رأس مال ممكن؟',
    'faq.a4': 'لا يوجد حد أدنى لرأس المال لمعظم أنواع الشركات ذات المسؤولية المحدودة، ولكن نظام الاستثمار الأجنبي قد يتطلب معايير معينة حسب النشاط.',
    'faq.q5': 'ما هي الرسوم الحكومية المتوقعة؟',
    'faq.a5': 'تختلف الرسوم بناءً على نوع النشاط وعدد سنوات السجل والاشتراك في الغرفة التجارية. سنقوم بتزويدك بتقدير تفصيلي للتكاليف بعد دراسة طلبك.',

    // Form
    'form.success.title': 'تم استلام طلبك بنجاح!',
    'form.success.desc': 'شكراً لثقتكم في بروم. سيقوم فريقنا بمراجعة البيانات والتواصل معكم خلال 24–48 ساعة عمل.',
    'form.title': 'سجّل بياناتك لبدء إجراءات تأسيس شركتك',
    'form.desc': 'يرجى تعبئة البيانات التالية ليتمكن فريق بروم من دراسة حالتك والتواصل معك بتفاصيل دقيقة وخطة عمل واضحة.',
    'form.sec1': 'أولاً: البيانات الأساسية',
    'form.name': 'الاسم الكامل',
    'form.mobile': 'رقم الجوال (مع كود الدولة)',
    'form.email': 'البريد الإلكتروني',
    'form.country': 'الدولة الحالية',
    'form.sec2': 'ثانياً: بيانات الشركة المطلوبة في السعودية',
    'form.companyName': 'اسم الشركة المقترح (إن وجد)',
    'form.activity': 'نشاط الشركة',
    'form.selectActivity': 'اختر النشاط...',
    'form.act.tech': 'تقنية معلومات',
    'form.act.trade': 'تجارة وتجزئة',
    'form.act.contracting': 'مقاولات',
    'form.act.consulting': 'استشارات',
    'form.act.logistics': 'لوجستيات',
    'form.act.other': 'أخرى',
    'form.serviceType': 'نوع الخدمة المطلوبة',
    'form.srv.est': 'تأسيس شركة',
    'form.srv.pr': 'علاقات عامة',
    'form.srv.hr': 'موارد بشرية',
    'form.srv.other': 'أخرى',
    'form.sec3': 'ثالثاً: أسئلة عن شركة خارج المملكة',
    'form.q.hasCompany': 'هل لديكم شركة قائمة خارج المملكة مضى على تأسيسها أكثر من سنة؟',
    'form.yes': 'نعم',
    'form.no': 'لا',
    'form.hqCountry': 'دولة المقر',
    'form.legalEntity': 'نوع الكيان القانوني',
    'form.q.financials': 'هل لديكم قوائم مالية مدققة للسنة المالية الأخيرة؟',
    'form.note.noCompany': 'في حال عدم وجود شركة خارج المملكة، يمكننا مساعدتكم في الاستحواذ على شركة قائمة بالخارج بما يتوافق مع اشتراطات الاستثمار الأجنبي (اختياري).',
    'form.sec4': 'رابعاً: ملاحظات إضافية',
    'form.placeholder.notes': 'تفاصيل أخرى تود إضافتها (طبيعة النشاط، عدد الشركاء، الميزانية المتوقعة...)',
    'form.submit': 'إرسال الطلب الآن',
    'form.footer': 'سيتم التواصل معكم خلال 24–48 ساعة عمل لتزويدكم بكافة التفاصيل والمتطلبات.',

    // Extra Services
    'extra.title': 'أكثر من مجرد تأسيس شركة',
    'extra.desc': 'بعد تأسيس شركتك، بروم للخدمات الرقمية تبقى شريكك في إدارة العلاقات العامة، تنظيم شؤون الموارد البشرية، وضبط حساباتك المالية.',
    'extra.s1.title': 'العلاقات العامة',
    'extra.s1.desc': 'بناء حضور قوي لعلامتك في السوق السعودي',
    'extra.s2.title': 'الموارد البشرية',
    'extra.s2.desc': 'عقود، لوائح، وإدارة ملفات الموظفين باحترافية',
    'extra.s3.title': 'الخدمات المالية',
    'extra.s3.desc': 'إعداد تقارير مالية دقيقة وضبط الحسابات',
    'extra.cta': 'سجّل بياناتك الآن، ودعنا نتولى التفاصيل.',

    // Footer
    'footer.about': 'بروم للخدمات الرقمية – شريككم الاستراتيجي في تأسيس وإدارة الأعمال في المملكة العربية السعودية بكفاءة وموثوقية.',
    'footer.links': 'روابط سريعة',
    'footer.legal': 'معلومات هامة',
    'footer.contact': 'بيانات التواصل',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الاستخدام',
    'footer.consult': 'طلب استشارة',
    'footer.phone': 'هاتف:',
    'footer.email': 'بريد:',
    'footer.address': 'عنوان:',
    'footer.addressText': 'الرياض، المملكة العربية السعودية',
    'footer.copy': 'جميع الحقوق محفوظة © بروم للخدمات الرقمية 2025',
  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.about': 'About Prom',
    'nav.services': 'Services',
    'nav.timeline': 'Process',
    'nav.faq': 'FAQ',
    'nav.register': 'Register Now',
    'nav.lang': 'عربي',
    
    // Hero
    'hero.title': 'We establish your company in Saudi Arabia',
    'hero.titleHighlight': 'From A to Z',
    'hero.description': 'Prom Digital Services helps you establish your company in the Kingdom, issue commercial registration, and obtain licenses, with integrated solutions for Public Relations, HR, and Accounting.',
    'hero.trust1': 'Specialized team for foreign investors',
    'hero.trust2': 'Full follow-up until activity starts',
    'hero.trust3': 'Commitment to Saudi regulations',
    'hero.ctaPrimary': 'Start Establishment Now',
    'hero.ctaSecondary': 'Contact via WhatsApp',

    // WhyUs
    'whyus.saudi.title': 'Why establish in Saudi Arabia?',
    'whyus.saudi.p1.title': 'Large market & strong growth',
    'whyus.saudi.p1.desc': 'The Kingdom is witnessing a huge economic transformation providing unprecedented investment opportunities in all sectors.',
    'whyus.saudi.p2.title': 'Facilities for foreign investors',
    'whyus.saudi.p2.desc': 'Continuous government initiatives to facilitate the entry of global companies and entrepreneurs into the Saudi market.',
    'whyus.saudi.p3.title': 'Clear legislative environment',
    'whyus.saudi.p3.desc': 'Modern regulations and laws ensuring investor rights and enhancing business environment attractiveness.',
    'whyus.prom.title': 'Why Prom is your partner?',
    'whyus.prom.p1.title': 'Structuring Experience',
    'whyus.prom.p1.desc': 'Experience in establishing and structuring companies for investors from outside the Kingdom with best practices.',
    'whyus.prom.p2.title': 'Legal & Accounting Team',
    'whyus.prom.p2.desc': 'An integrated team saving you from dealing with multiple entities, we provide solutions under one roof.',
    'whyus.prom.p3.title': 'Full Digital Management',
    'whyus.prom.p3.desc': 'Advanced digital management for all establishment and follow-up steps to ensure speed and accuracy.',

    // Services
    'services.title': 'Our services to manage your business',
    'services.c1.title': 'Company Establishment in KSA',
    'services.c1.desc': 'We help you choose the right legal entity, issue commercial registration, open tax file, register with Chamber of Commerce, and open bank account.',
    'services.c1.cta': 'Start Establishment',
    'services.c2.title': 'Public Relations Services',
    'services.c2.desc': 'Building your company brand image, preparing press releases, managing digital content, and coordinating with entities.',
    'services.c2.cta': 'Request Service',
    'services.c3.title': 'Human Resources Services',
    'services.c3.desc': 'Preparing employee contracts according to Saudi labor law, work regulations, attendance policies, and recruitment.',
    'services.c3.cta': 'Request Service',
    'services.c4.title': 'Government & Banking Services',
    'services.c4.desc': 'Clearing all government transactions, opening commercial bank accounts, and following up on activity licenses.',
    'services.c4.cta': 'Request Service',

    // Timeline
    'timeline.title': 'How do we start step by step?',
    'timeline.subtitle': 'A clear journey from idea to established company',
    'timeline.s1.title': 'Fill electronic registration form',
    'timeline.s1.desc': 'Register your basic data and required service type via our website easily.',
    'timeline.s2.title': 'Initial consultation call',
    'timeline.s2.desc': 'One of our consultants will contact you to understand your current situation and investment goals accurately.',
    'timeline.s3.title': 'Preparing plan and procedures',
    'timeline.s3.desc': 'We prepare the appropriate company structure, legal entity, and list of required documents.',
    'timeline.s4.title': 'Executing establishment procedures',
    'timeline.s4.desc': 'We handle submission to relevant government platforms until official records and licenses are issued.',
    'timeline.s5.title': 'Post-establishment services',
    'timeline.s5.desc': 'We provide PR and HR services to ensure an organized and strong launch.',

    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'How long does establishment take?',
    'faq.a1': 'Duration varies by activity. Generally, commercial registration can be issued within days after documents are complete. Licenses may take longer.',
    'faq.q2': 'Do I need to visit Saudi Arabia?',
    'faq.a2': 'Most steps do not require personal presence. We can act by power of attorney. Some banking procedures may require the General Manager.',
    'faq.q3': 'Is a Saudi partner required?',
    'faq.a3': 'No, Saudi Arabia allows foreign investors to own 100% in most sectors and commercial activities.',
    'faq.q4': 'What is the minimum capital?',
    'faq.a4': 'There is no minimum capital for most Limited Liability Companies, though specific activities may have requirements.',
    'faq.q5': 'What are the government fees?',
    'faq.a5': 'Fees vary based on activity and duration. We will provide a detailed cost estimate after studying your request.',

    // Form
    'form.success.title': 'Request Received Successfully!',
    'form.success.desc': 'Thank you for trusting Prom. Our team will review your data and contact you within 24–48 business hours.',
    'form.title': 'Register to start establishment',
    'form.desc': 'Please fill the following data so Prom team can study your case and contact you with a clear action plan.',
    'form.sec1': 'First: Basic Data',
    'form.name': 'Full Name',
    'form.mobile': 'Mobile Number (with country code)',
    'form.email': 'Email',
    'form.country': 'Current Country',
    'form.sec2': 'Second: Required Company Data in Saudi Arabia',
    'form.companyName': 'Proposed Company Name (if any)',
    'form.activity': 'Company Activity',
    'form.selectActivity': 'Select Activity...',
    'form.act.tech': 'Information Technology',
    'form.act.trade': 'Trade & Retail',
    'form.act.contracting': 'Contracting',
    'form.act.consulting': 'Consulting',
    'form.act.logistics': 'Logistics',
    'form.act.other': 'Other',
    'form.serviceType': 'Required Service Type',
    'form.srv.est': 'Company Establishment',
    'form.srv.pr': 'Public Relations',
    'form.srv.hr': 'Human Resources',
    'form.srv.other': 'Other',
    'form.sec3': 'Third: Questions about foreign company',
    'form.q.hasCompany': 'Do you have an existing company outside the Kingdom (>1 year)?',
    'form.yes': 'Yes',
    'form.no': 'No',
    'form.hqCountry': 'HQ Country',
    'form.legalEntity': 'Legal Entity Type',
    'form.q.financials': 'Do you have audited financial statements for the last fiscal year?',
    'form.note.noCompany': 'If no foreign company exists, we can help you acquire one abroad to comply with investment requirements (Optional).',
    'form.sec4': 'Fourth: Additional Notes',
    'form.placeholder.notes': 'Other details (activity nature, partners count, expected budget...)',
    'form.submit': 'Send Request Now',
    'form.footer': 'We will contact you within 24–48 business hours to provide all details.',

    // Extra Services
    'extra.title': 'More than just establishment',
    'extra.desc': 'Prom Digital Services remains your partner in managing PR, HR affairs, and financial accounts.',
    'extra.s1.title': 'Public Relations',
    'extra.s1.desc': 'Building strong presence for your brand in Saudi market',
    'extra.s2.title': 'Human Resources',
    'extra.s2.desc': 'Contracts, regulations, and professional employee file management',
    'extra.s3.title': 'Financial Services',
    'extra.s3.desc': 'Accurate financial reports and account control',
    'extra.cta': 'Register now, and let us handle the details.',

    // Footer
    'footer.about': 'Prom Digital Services – Your strategic partner in establishing and managing businesses in Saudi Arabia efficiently.',
    'footer.links': 'Quick Links',
    'footer.legal': 'Important Info',
    'footer.contact': 'Contact Info',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.consult': 'Request Consultation',
    'footer.phone': 'Phone:',
    'footer.email': 'Email:',
    'footer.address': 'Address:',
    'footer.addressText': 'Riyadh, Kingdom of Saudi Arabia',
    'footer.copy': 'All rights reserved © Prom Digital Services 2025',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    // Update the document direction and language attribute
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', language);
  }, [dir, language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};