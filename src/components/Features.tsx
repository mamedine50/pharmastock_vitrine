import React from 'react';
import {
  Package,
  ScanLine,
  Wallet,
  Users,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Gestion de stock en temps réel',
    text: "Suivez vos médicaments par lot et date de péremption. Alertes automatiques avant rupture ou expiration.",
  },
  {
    icon: ScanLine,
    title: 'OCR factures fournisseurs',
    text: "Photographiez une facture Laborex, Sodipharm ou COPHARMED, l'IA extrait automatiquement les produits, prix et quantités.",
  },
  {
    icon: Wallet,
    title: 'Module ventes et facturation',
    text: "Encaissez en quelques secondes. Wave, Orange Money, espèces ou crédit client. Factures automatiques.",
  },
  {
    icon: Users,
    title: 'Gestion multi-employés',
    text: "Codes PIN à 6 chiffres pour chaque employé. Permissions granulaires (vendeur, gestionnaire, pharmacien titulaire).",
  },
  {
    icon: BarChart3,
    title: 'Rapports et prédictions IA',
    text: "Tableau de bord en temps réel. Top produits, marges, prévisions de stock. Exportable Excel.",
  },
  {
    icon: ShieldCheck,
    title: 'Conformité Ordre des Pharmaciens',
    text: "Traçabilité complète des transactions. Préparation simplifiée des contrôles et inspections.",
  },
];

const Features: React.FC = () => {
  return (
    <section id="fonctionnalites" className="py-20 sm:py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Tout ce dont votre pharmacie a besoin
          </h2>
          <p className="text-lg text-slate-600">
            Une plateforme unique, pensée pour le quotidien des officines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group p-6 lg:p-7 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all"
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 mb-5 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
