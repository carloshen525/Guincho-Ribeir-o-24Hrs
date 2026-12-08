import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Coverage from './components/Coverage';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileQuickBar from './components/MobileQuickBar';
import { businessInfo } from './data/content';

export default function App() {
  useEffect(() => {
    const title = `${businessInfo.name} | Guincho 24 Horas em ${businessInfo.city}`;
    const description = `Atendimento rápido de guincho e reboque em ${businessInfo.city} e região. Solicite atendimento pelo WhatsApp.`;

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0c0e] text-white selection:bg-[#E51920] selection:text-white">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <Services />
        <Benefits />
        <Coverage />
        <FinalCta />
      </main>

      <Footer />

      <FloatingWhatsApp />
      <MobileQuickBar />
    </div>
  );
}
