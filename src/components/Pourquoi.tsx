import React from 'react';
import { Globe, ShieldCheck, Sparkles } from 'lucide-react';

const items = [
  {
    icon: Globe,
    title: 'Conçu localement',
    text: "Comprend Wave, Orange Money, virements bancaires, espèces. Conforme aux pratiques sénégalaises et ouest-africaines.",
  },
  {
    icon: ShieldCheck,
    title: 'Sécurisé mondialement',
    text: "Données hébergées en Europe (Supabase), cryptage TLS, sauvegardes quotidiennes. Conforme RGPD.",
  },
  {
    icon: Sparkles,
    title: 'Évolutif intelligemment',
    text: "OCR des factures fournisseurs, prédictions de rupture par IA, rapports automatiques.",
  },
];

const Pourquoi: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Pensé pour la réalité des pharmacies d'Afrique de l'Ouest
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="p-6 lg:p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-200 hover:bg-white hover:shadow-sm transition-all"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pourquoi;
