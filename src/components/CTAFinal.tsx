import React from 'react';
import { ArrowRight } from 'lucide-react';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const CTAFinal: React.FC = () => {
  return (
    <section className="bg-emerald-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
            Prêt à rejoindre le programme pilote 2026 ?
          </h2>
          <p className="text-lg sm:text-xl text-emerald-50 mb-10 leading-relaxed">
            Quelques places encore disponibles. Première discussion sans engagement.
          </p>
          <a
            href={ACCESS_URL}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-lg bg-white text-emerald-700 text-base font-semibold hover:bg-slate-100 transition-colors shadow-md group"
          >
            Demander un accès maintenant
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTAFinal;
