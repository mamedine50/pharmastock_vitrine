import React from 'react';

const GlobeAfrica: React.FC = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="32" r="26" stroke="#065F46" strokeWidth="2" fill="#D1FAE5" />
    <path d="M12 24 Q22 22 32 24 T52 22" stroke="#065F46" strokeWidth="1.2" fill="none" />
    <path d="M10 36 Q22 38 32 36 T54 38" stroke="#065F46" strokeWidth="1.2" fill="none" />
    <path d="M32 6 Q22 32 32 58 Q42 32 32 6 Z" stroke="#065F46" strokeWidth="1.2" fill="none" />
    <path d="M28 14 Q24 22 26 30 Q30 38 28 46 Q32 50 36 46 Q34 38 36 30 Q40 22 36 14 Z"
          fill="#065F46" opacity="0.4" />
    <circle cx="28" cy="32" r="3.5" fill="#E07856" stroke="white" strokeWidth="1.5">
      <animate attributeName="r" values="3.5;4.5;3.5" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const ShieldLock: React.FC = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M32 6 L52 14 V32 C52 44 42 54 32 58 C22 54 12 44 12 32 V14 Z"
          fill="#D1FAE5" stroke="#065F46" strokeWidth="2" strokeLinejoin="round" />
    <rect x="22" y="30" width="20" height="16" rx="2" fill="white" stroke="#065F46" strokeWidth="1.8" />
    <path d="M26 30 V24 C26 21 28 18 32 18 C36 18 38 21 38 24 V30"
          stroke="#065F46" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="32" cy="37" r="2.5" fill="#065F46" />
    <rect x="31" y="37" width="2" height="5" fill="#065F46" />
  </svg>
);

const BrainSpark: React.FC = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M22 18 C16 18 12 22 12 28 C12 31 14 34 16 36 C14 38 14 42 16 44 C14 46 16 50 20 50 C20 52 24 54 28 52 C30 54 34 54 36 52 C40 54 44 52 44 50 C48 50 50 46 48 44 C50 42 50 38 48 36 C50 34 52 31 52 28 C52 22 48 18 42 18 C40 14 36 12 32 14 C28 12 24 14 22 18 Z"
          fill="#D1FAE5" stroke="#065F46" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M32 18 V52 M22 26 Q28 30 26 38 Q24 44 32 46 M42 26 Q36 30 38 38 Q40 44 32 46"
          stroke="#065F46" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <g>
      <path d="M52 14 L54 18 L58 20 L54 22 L52 26 L50 22 L46 20 L50 18 Z" fill="#E07856" />
      <path d="M10 44 L11 46 L13 47 L11 48 L10 50 L9 48 L7 47 L9 46 Z" fill="#E07856" />
      <path d="M50 50 L51 52 L53 53 L51 54 L50 56 L49 54 L47 53 L49 52 Z" fill="#E07856" />
    </g>
  </svg>
);

const items = [
  {
    Icon: GlobeAfrica,
    title: 'Conçu localement',
    text: "Comprend Wave, Orange Money, virements bancaires et espèces. Gère les habitudes commerciales spécifiques à l'Afrique de l'Ouest comme les crédits clients, les négociations grossistes et la conformité Ordre des Pharmaciens.",
  },
  {
    Icon: ShieldLock,
    title: 'Sécurisé mondialement',
    text: "Vos données sont hébergées sur Supabase en Europe (Frankfurt), cryptées TLS et au repos. Sauvegardes quotidiennes automatiques. Vous pouvez exporter toutes vos données à tout moment. Conforme RGPD.",
  },
  {
    Icon: BrainSpark,
    title: 'Évolutif intelligemment',
    text: "OCR des factures fournisseurs (Laborex, Sodipharm, COPHARMED), prédictions de rupture par IA, rapports automatiques. La plateforme apprend de votre pharmacie pour s'améliorer chaque mois.",
  },
];

const Pourquoi: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink mb-4 leading-tight">
            Pensé pour la réalité des pharmacies d'Afrique de l'Ouest
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Pas une copie d'un logiciel européen. Un outil construit pour vos pratiques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {items.map(({ Icon, title, text }) => (
            <div key={title} className="text-center md:text-left group">
              <div className="inline-flex items-center justify-center mb-5">
                <Icon />
              </div>
              <h3 className="text-xl font-serif font-semibold text-ink mb-3">{title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pourquoi;
