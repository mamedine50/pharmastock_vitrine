import React from 'react';
import { ArrowRight } from 'lucide-react';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/40 via-white to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-36">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-medium text-emerald-700 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Programme Pilote 2026 — Accès sur invitation
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
            Reprenez le contrôle de votre pharmacie
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
            PharmaStock est la première plateforme de gestion intelligente conçue
            pour les pharmaciens d'Afrique de l'Ouest.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <a
              href={ACCESS_URL}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald-500 text-white text-base font-semibold hover:bg-emerald-600 transition-colors shadow-sm hover:shadow-md group"
            >
              Demander un accès
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#fonctionnalites"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white text-slate-900 text-base font-semibold border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-colors"
            >
              Voir les fonctionnalités
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-emerald-500">✓</span> Sans engagement
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-emerald-500">✓</span> Conforme Ordre des Pharmaciens
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-emerald-500">✓</span> Données sécurisées en Europe
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
