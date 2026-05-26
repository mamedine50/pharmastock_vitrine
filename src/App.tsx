import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ForWho from './components/ForWho';
import AISection from './components/AISection';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import TypicalCase from './components/TypicalCase';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';

const App: React.FC = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  return (
    <div style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar onOpenDemo={openDemo} />
      <main>
        <Hero onOpenDemo={openDemo} />
        <ForWho />
        <AISection />
        <HowItWorks />
        <Benefits />
        <TypicalCase />
        <CTASection onOpenDemo={openDemo} />
      </main>
      <Footer />
      <DemoModal isOpen={demoOpen} onClose={closeDemo} />
    </div>
  );
};

export default App;
