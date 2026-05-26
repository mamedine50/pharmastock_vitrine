import React from 'react';
import {
  Package,
  ScanLine,
  Receipt,
  Users,
  BarChart3,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Gestion de stock en temps réel',
    text: "Suivez vos médicaments par lot et date de péremption. Alertes automatiques 30 jours avant rupture ou expiration. Historique complet des mouvements.",
  },
  {
    icon: ScanLine,
    title: 'OCR factures fournisseurs',
    text: "Photographiez une facture Laborex, Sodipharm ou COPHARMED. L'IA extrait automatiquement les produits, prix et quantités. Vos commandes sont en stock en 30 secondes au lieu de 30 minutes.",
  },
  {
    icon: Receipt,
    title: 'Module ventes et facturation',
    text: "Encaissez en quelques secondes avec Wave, Orange Money, espèces ou crédit client. Factures automatiques avec votre logo. Suivi des impayés simplifié.",
  },
  {
    icon: Users,
    title: 'Gestion multi-employés',
    text: "Codes PIN à 6 chiffres pour chaque employé. Permissions granulaires (vendeur, gestionnaire, pharmacien titulaire). Suivi individuel des ventes par employé.",
  },
  {
    icon: BarChart3,
    title: 'Rapports et prédictions IA',
    text: "Tableau de bord temps réel : CA, marges, top produits. Prédictions de rupture par IA. Tous les rapports exportables Excel pour votre comptable.",
  },
  {
    icon: ShieldCheck,
    title: 'Conformité Ordre des Pharmaciens',
    text: "Traçabilité complète des transactions. Préparation simplifiée des contrôles et inspections. Conservation des données conforme à la réglementation pharmaceutique.",
  },
];

const OcrMockup: React.FC = () => (
  <svg
    viewBox="0 0 480 320"
    className="w-full h-auto block max-w-[480px] mx-auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Démonstration OCR factures : papier vers digital"
  >
    <g transform="translate(0 24) rotate(-3 100 140)">
      <rect x="20" y="20" width="170" height="240" rx="4" fill="white" stroke="#E5E0D5" strokeWidth="1.5" />
      <text x="36" y="44" fontSize="11" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="700">
        LABOREX
      </text>
      <text x="36" y="58" fontSize="7" fill="#475569" fontFamily="Inter, sans-serif">
        Facture n° 2026-001847
      </text>
      <line x1="36" y1="68" x2="174" y2="68" stroke="#E5E0D5" />
      {[
        { p: 'Doliprane 500mg', q: '× 50', m: '12 500' },
        { p: 'Amoxicilline 1g', q: '× 30', m: '18 000' },
        { p: 'Paracétamol 1g', q: '× 100', m: '15 000' },
        { p: 'Spasfon', q: '× 20', m: '8 400' },
        { p: 'Ibuprofène 400mg', q: '× 40', m: '11 200' },
        { p: 'Augmentin 1g', q: '× 15', m: '22 500' },
      ].map((row, i) => (
        <g key={i}>
          <text x="36" y={86 + i * 18} fontSize="7" fill="#0F172A" fontFamily="Inter, sans-serif">
            {row.p}
          </text>
          <text x="120" y={86 + i * 18} fontSize="7" fill="#475569" fontFamily="Inter, sans-serif">
            {row.q}
          </text>
          <text x="170" y={86 + i * 18} fontSize="7" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="end">
            {row.m}
          </text>
        </g>
      ))}
      <line x1="36" y1="202" x2="174" y2="202" stroke="#E5E0D5" />
      <text x="36" y="218" fontSize="8" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="700">
        TOTAL HT
      </text>
      <text x="170" y="218" fontSize="9" fill="#065F46" fontFamily="Inter, sans-serif" fontWeight="700" textAnchor="end">
        87 600 FCFA
      </text>
    </g>

    <g transform="translate(200 145)">
      <path
        d="M0 -8 Q30 -20 60 -8 L52 -16 M60 -8 L52 0"
        stroke="#E07856"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(20 -36)">
        <rect x="0" y="0" width="32" height="14" rx="7" fill="#E07856" />
        <text x="16" y="10" fontSize="7" fill="white" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700">
          IA
        </text>
      </g>
    </g>

    <g transform="translate(290 18)">
      <rect x="0" y="0" width="170" height="284" rx="20" fill="#1E3A5F" />
      <rect x="6" y="6" width="158" height="272" rx="16" fill="white" />
      <rect x="64" y="10" width="42" height="6" rx="3" fill="#1E3A5F" />

      <rect x="18" y="28" width="134" height="20" rx="4" fill="#D1FAE5" />
      <circle cx="28" cy="38" r="3" fill="#10B981" />
      <text x="36" y="41" fontSize="7" fill="#065F46" fontFamily="Inter, sans-serif" fontWeight="600">
        6 produits détectés
      </text>

      <text x="18" y="64" fontSize="8" fill="#475569" fontFamily="Inter, sans-serif" fontWeight="600">
        FOURNISSEUR
      </text>
      <text x="18" y="76" fontSize="9" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="700">
        Laborex
      </text>

      {[
        { p: 'Doliprane 500mg', q: '50' },
        { p: 'Amoxicilline 1g', q: '30' },
        { p: 'Paracétamol 1g', q: '100' },
        { p: 'Spasfon', q: '20' },
        { p: 'Ibuprofène 400mg', q: '40' },
        { p: 'Augmentin 1g', q: '15' },
      ].map((row, i) => (
        <g key={i}>
          <rect x="18" y={88 + i * 24} width="134" height="20" rx="4" fill="#FAFAF7" stroke="#E5E0D5" />
          <text x="24" y={101 + i * 24} fontSize="7" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="600">
            {row.p}
          </text>
          <text x="146" y={101 + i * 24} fontSize="7" fill="#10B981" fontFamily="Inter, sans-serif" fontWeight="700" textAnchor="end">
            × {row.q}
          </text>
        </g>
      ))}

      <rect x="18" y={240} width="134" height="24" rx="6" fill="#10B981" />
      <text x="85" y={256} fontSize="8" fill="white" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700">
        Valider et stocker
      </text>
    </g>
  </svg>
);

const Features: React.FC = () => {
  return (
    <section id="fonctionnalites" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink mb-4 leading-tight">
            Tout ce dont votre pharmacie a besoin
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Une plateforme unique, pensée pour le quotidien des officines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group p-6 lg:p-7 rounded-2xl bg-white border border-edge hover:border-pharma-green-500/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-pharma-green-100 text-pharma-green-700 mb-5 group-hover:bg-pharma-green-500 group-hover:text-white transition-colors">
                <Icon className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-ink mb-2">{title}</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 sm:mt-20 bg-sand-dark/60 rounded-3xl p-8 sm:p-12 lg:p-14 border border-edge">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <OcrMockup />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/15 text-terracotta text-xs font-semibold mb-5">
                <Sparkles className="w-3.5 h-3.5" />
                IA en action
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink mb-4 leading-tight">
                Stop à la saisie manuelle. Vos commandes en 30 secondes.
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-4">
                Photographiez n'importe quelle facture fournisseur. PharmaStock identifie les
                produits, calcule les prix unitaires et met à jour votre stock automatiquement.
                95% de précision sur les factures sénégalaises standards.
              </p>
              <p className="text-xs text-slate-500 italic">
                Précision basée sur tests internes 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
