import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import WaxPattern from './WaxPattern';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const benefits = [
  'Accès anticipé à toutes les fonctionnalités',
  'Tarif gelé pendant 12 mois pour les pilotes',
  'Support prioritaire (réponse sous 4h ouvrées)',
  'Évolutions du produit influencées par vos retours',
  'Formation initiale 1h30 personnalisée incluse',
  'Aucun engagement de durée — résiliation possible avec préavis 30 jours',
];

const ProgrammePilote: React.FC = () => {
  return (
    <section id="programme-pilote" className="relative overflow-hidden bg-navy text-white py-20 sm:py-28">
      <WaxPattern color="#10B981" opacity={0.07} id="wax-pilote" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-6 flex-wrap justify-center">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Programme Pilote 2026
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-terracotta text-white text-xs font-semibold uppercase tracking-wider">
              Places limitées
            </span>
          </div>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Un nombre restreint de pharmacies accompagnées en 2026 pour bâtir l'outil ensemble.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <ul className="space-y-4">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <CheckCircle className="flex-shrink-0 w-5 h-5 text-pharma-green-100 mt-0.5" strokeWidth={2} />
                <span className="text-white/90 leading-relaxed text-sm sm:text-base">{b}</span>
              </li>
            ))}
          </ul>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-6 -left-2 font-serif text-7xl text-terracotta/40 select-none leading-none"
            >
              "
            </div>
            <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl leading-snug text-white pl-6 sm:pl-8">
              Le moment idéal pour rejoindre un produit, c'est avant qu'il ne soit parfait.
            </blockquote>
            <p className="mt-4 pl-6 sm:pl-8 text-sm text-slate-400">— L'équipe PharmaStock</p>
          </div>
        </div>

        <div className="mt-14 sm:mt-16 pt-10 border-t border-white/15 text-center">
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300 mb-8 leading-relaxed">
            Les modalités tarifaires et conditions précises sont discutées lors de notre premier
            échange afin de proposer une formule adaptée à votre pharmacie.
          </p>
          <a
            href={ACCESS_URL}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-pharma-green-500 text-white text-base font-semibold hover:bg-pharma-green-700 transition-all shadow-lg hover:shadow-xl group"
          >
            Demander un accès et discuter des modalités
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProgrammePilote;
