import React from 'react';
import { ArrowRight } from 'lucide-react';
import WaxPattern from './WaxPattern';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const CTAFinal: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pharma-green-500 to-pharma-green-700">
      <WaxPattern color="#FFFFFF" opacity={0.08} id="wax-cta" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-sand text-pharma-green-700 text-xs font-semibold uppercase tracking-wider mb-6">
          Limité 2026
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-5 leading-tight">
          Prêt à rejoindre le programme pilote ?
        </h2>

        <p className="text-lg sm:text-xl text-pharma-green-100 max-w-2xl mx-auto mb-10 leading-relaxed">
          Quelques places encore disponibles. Première discussion sans engagement, modalités sur mesure.
        </p>

        <a
          href={ACCESS_URL}
          className="inline-flex items-center gap-2 px-7 py-4 rounded-lg bg-white text-pharma-green-700 text-base font-semibold hover:scale-105 hover:shadow-2xl transition-all shadow-xl group"
        >
          Demander un accès maintenant
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
};

export default CTAFinal;
