import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const items: { q: string; a: string }[] = [
  {
    q: 'Pourquoi PharmaStock est-il sur invitation ?',
    a: "En 2026, nous accompagnons un nombre limité de pharmacies pilotes pour garantir un service de très haute qualité, intégrer leurs retours dans le produit et faire évoluer la plateforme avec elles. Les places sont limitées.",
  },
  {
    q: 'Comment se passe la formation ?',
    a: "Une session Zoom de 1h30 avec El Hadji, le fondateur. Nous configurons votre stock initial, créons les comptes employés, et passons en revue chaque module avec des cas pratiques de votre pharmacie. Un enregistrement vous est fourni pour consultation ultérieure.",
  },
  {
    q: 'Quels modes de paiement acceptez-vous ?',
    a: "Wave, Orange Money, virement bancaire, espèces. Le setup peut être payé en 2 fois (50% avant formation, 50% à J+15) sur demande. L'abonnement mensuel est facturé le 30 du mois suivant l'activation.",
  },
  {
    q: 'Mes données sont-elles sécurisées ?',
    a: "Oui. Vos données sont hébergées sur Supabase (UE-Frankfurt), cryptées en transit et au repos. Sauvegardes automatiques quotidiennes. Vous pouvez exporter toutes vos données (CSV, JSON) à tout moment. En cas de résiliation, vos données sont supprimées définitivement sous 30 jours.",
  },
  {
    q: 'Puis-je résilier à tout moment ?',
    a: "Oui, sans frais. Préavis de 30 jours, par simple email à support@pharmastock.sn. Aucune pénalité, aucune justification demandée. Les frais de mise en service ne sont pas remboursables.",
  },
  {
    q: 'PharmaStock fonctionne-t-il sans internet ?',
    a: "PharmaStock nécessite une connexion internet pour fonctionner pleinement. Le mode hors ligne pour les ventes urgentes est dans notre roadmap 2026.",
  },
  {
    q: 'Combien de temps faut-il pour démarrer ?',
    a: "Entre la demande d'accès et la pharmacie pleinement opérationnelle : 5 à 7 jours en moyenne. Demande (J0), validation et accord (J+2), formation (J+5), démarrage en production (J+7).",
  },
  {
    q: 'Y a-t-il une application mobile ?',
    a: "Pour l'instant PharmaStock est une application web qui fonctionne sur ordinateur, tablette et téléphone via le navigateur. Une application mobile native est dans notre roadmap 2026.",
  },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Questions fréquentes
          </h2>
          <p className="text-lg text-slate-600">
            Tout ce que vous devez savoir avant de rejoindre le programme.
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-slate-50 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="font-semibold text-slate-900 text-sm sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-answer-${i}`}
                    className="px-5 sm:px-6 pb-5 sm:pb-6 text-slate-600 leading-relaxed text-sm sm:text-base"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
