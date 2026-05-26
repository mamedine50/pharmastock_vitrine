import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pourquoi from './components/Pourquoi';
import Features from './components/Features';
import CommentCaMarche from './components/CommentCaMarche';
import ProgrammePilote from './components/ProgrammePilote';
import Confiance from './components/Confiance';
import FAQ from './components/FAQ';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink antialiased font-sans">
      <Navbar />
      <main>
        <Hero />
        <Pourquoi />
        <Features />
        <CommentCaMarche />
        <ProgrammePilote />
        <Confiance />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
};

export default App;
