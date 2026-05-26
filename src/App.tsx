import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pourquoi from './components/Pourquoi';
import Features from './components/Features';
import CommentCaMarche from './components/CommentCaMarche';
import Tarification from './components/Tarification';
import Confiance from './components/Confiance';
import FAQ from './components/FAQ';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Pourquoi />
        <Features />
        <CommentCaMarche />
        <Tarification />
        <Confiance />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
};

export default App;
