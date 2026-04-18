import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import Timeline from './components/Timeline';
import FAQ from './components/FAQ';
import RegistrationForm from './components/RegistrationForm';
import ExtraServices from './components/ExtraServices';
import Footer from './components/Footer';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Header />
        <main className="flex-grow">
          <Hero />
          <WhyUs />
          <Services />
          <Timeline />
          <FAQ />
          <RegistrationForm />
          <ExtraServices />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;