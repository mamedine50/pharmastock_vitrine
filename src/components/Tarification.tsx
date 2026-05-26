import React from 'react';
import { Check } from 'lucide-react';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const includes = [
  'Plateforme complète sans limitation',
  'Formation initiale 1h30 incluse',
  'Support prioritaire (réponse sous 4h ouvrées)',
  'Évolutions prioritaires des features',
  'Tarif gelé pendant 12 mois',
  'Données exportables à tout moment',
  'Résiliation possible avec préavis 30 jours',
  "Pas d'engagement de durée",
];

const Tarification: React.FC = () => {
  return (
    <section id="tarification" className="py-20 sm:py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Programme Pilote 2026
          </h2>
          <p className="text-lg text-slate-600">
            Tarif gelé pendant 12 mois pour les pharmacies pilotes.
          </p>
        </div>

        <div className="max-w-[500px] mx-auto">
          <div className="relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow p-8 sm:p-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold mb-5">
              Programme Pilote
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">PharmaStock Pilote</h3>

            <p className="text-sm text-slate-500 mb-5">
              Frais de mise en service : <span className="font-semibold text-slate-700">700 000 FCFA</span> (une fois)
            </p>

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl sm:text-6xl font-bold text-slate-900 tracking-tight">80 000</span>
              <span className="text-lg text-slate-500 font-medium">FCFA / mois</span>
            </div>

            <div className="border-t border-slate-200 my-6" />

            <ul className="space-y-3 mb-8">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span className="text-slate-700 text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={ACCESS_URL}
              className="block w-full text-center px-6 py-3.5 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors shadow-sm"
            >
              Demander un accès
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tarification;
