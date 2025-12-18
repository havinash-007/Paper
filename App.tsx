
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import BentoGrid from './components/BentoGrid';
import IntegrationMesh from './components/IntegrationMesh';
import Analytics from './components/Analytics';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import NoiseOverlay from './components/NoiseOverlay';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen selection:bg-gray-100">
      <NoiseOverlay />
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
           style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
      
      <Header />
      
      <main className="relative z-10">
        <Hero />
        <SocialProof />
        <BentoGrid />
        <IntegrationMesh />
        <Analytics />
        <Testimonials />
        <Pricing />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
