import React from 'react';
import { ArrowRight } from 'lucide-react';
import WaxPattern from './WaxPattern';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const DashboardMockup: React.FC = () => (
  <div className="relative">
    <div className="absolute -inset-4 bg-gradient-to-tr from-pharma-green-100 via-transparent to-terracotta/10 rounded-3xl blur-2xl opacity-60" aria-hidden="true" />
    <div className="relative bg-white rounded-2xl shadow-mockup overflow-hidden border border-edge transform lg:rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
      <svg
        viewBox="0 0 600 420"
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Aperçu du tableau de bord PharmaStock"
      >
        <rect x="0" y="0" width="600" height="32" fill="#FAFAF7" />
        <circle cx="18" cy="16" r="5" fill="#FF5F57" />
        <circle cx="36" cy="16" r="5" fill="#FEBC2E" />
        <circle cx="54" cy="16" r="5" fill="#28C840" />
        <rect x="180" y="8" width="240" height="16" rx="4" fill="white" stroke="#E5E0D5" />
        <text x="300" y="19" fontSize="9" fill="#475569" textAnchor="middle" fontFamily="Inter, sans-serif">
          app.pharmastock.sn
        </text>
        <line x1="0" y1="32" x2="600" y2="32" stroke="#E5E0D5" />

        <rect x="0" y="32" width="130" height="388" fill="#F5E6D3" opacity="0.35" />
        <rect x="10" y="48" width="110" height="28" rx="6" fill="#D1FAE5" />
        <circle cx="24" cy="62" r="4" fill="#065F46" />
        <text x="36" y="66" fontSize="9" fill="#065F46" fontFamily="Inter, sans-serif" fontWeight="600">
          Dashboard
        </text>
        {['Stock', 'Ventes', 'Rapports', 'Paramètres'].map((label, i) => (
          <g key={label}>
            <circle cx="24" cy={94 + i * 28} r="3" fill="#475569" />
            <text x="36" y={98 + i * 28} fontSize="9" fill="#475569" fontFamily="Inter, sans-serif">
              {label}
            </text>
          </g>
        ))}

        <text x="148" y="60" fontSize="14" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="700">
          Tableau de bord
        </text>
        <text x="148" y="75" fontSize="9" fill="#475569" fontFamily="Inter, sans-serif">
          Aperçu — aujourd'hui
        </text>

        <g>
          <rect x="148" y="92" width="138" height="62" rx="8" fill="#D1FAE5" />
          <text x="158" y="108" fontSize="8" fill="#065F46" fontFamily="Inter, sans-serif" fontWeight="600">
            CA DU JOUR
          </text>
          <text x="158" y="130" fontSize="16" fill="#065F46" fontFamily="Inter, sans-serif" fontWeight="700">
            245 000
          </text>
          <text x="220" y="130" fontSize="9" fill="#065F46" fontFamily="Inter, sans-serif">
            FCFA
          </text>
          <text x="158" y="146" fontSize="7" fill="#10B981" fontFamily="Inter, sans-serif">
            ↑ vs hier
          </text>
        </g>
        <g>
          <rect x="296" y="92" width="138" height="62" rx="8" fill="#DBEAFE" />
          <text x="306" y="108" fontSize="8" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontWeight="600">
            VENTES
          </text>
          <text x="306" y="130" fontSize="16" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontWeight="700">
            47
          </text>
          <text x="306" y="146" fontSize="7" fill="#475569" fontFamily="Inter, sans-serif">
            transactions
          </text>
        </g>
        <g>
          <rect x="444" y="92" width="138" height="62" rx="8" fill="#FED7AA" />
          <text x="454" y="108" fontSize="8" fill="#9A3412" fontFamily="Inter, sans-serif" fontWeight="600">
            ALERTES STOCK
          </text>
          <text x="454" y="130" fontSize="16" fill="#9A3412" fontFamily="Inter, sans-serif" fontWeight="700">
            3
          </text>
          <text x="454" y="146" fontSize="7" fill="#9A3412" fontFamily="Inter, sans-serif">
            à recommander
          </text>
        </g>

        <rect x="148" y="168" width="286" height="170" rx="8" fill="white" stroke="#E5E0D5" />
        <text x="160" y="186" fontSize="9" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="700">
          Ventes 7 derniers jours
        </text>
        <line x1="160" y1="316" x2="424" y2="316" stroke="#E5E0D5" />
        {[
          { d: 'Lun', h: 38 },
          { d: 'Mar', h: 54 },
          { d: 'Mer', h: 46 },
          { d: 'Jeu', h: 72 },
          { d: 'Ven', h: 88 },
          { d: 'Sam', h: 96 },
          { d: 'Dim', h: 62 },
        ].map((bar, i) => {
          const x = 172 + i * 36;
          const y = 316 - bar.h;
          return (
            <g key={bar.d}>
              <rect x={x} y={y} width="24" height={bar.h} rx="3" fill="#10B981" opacity={0.4 + (i * 0.08)} />
              <text x={x + 12} y="330" fontSize="8" fill="#475569" textAnchor="middle" fontFamily="Inter, sans-serif">
                {bar.d}
              </text>
            </g>
          );
        })}

        <rect x="444" y="168" width="138" height="170" rx="8" fill="white" stroke="#E5E0D5" />
        <text x="456" y="186" fontSize="9" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="700">
          Top produits
        </text>
        {[
          { n: 'Doliprane 500mg', v: '32' },
          { n: 'Paracétamol', v: '28' },
          { n: 'Amoxicilline 1g', v: '19' },
        ].map((p, i) => (
          <g key={p.n}>
            <circle cx="460" cy={210 + i * 32} r="3" fill="#10B981" />
            <text x="470" y={213 + i * 32} fontSize="8" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="600">
              {p.n}
            </text>
            <text x="470" y={224 + i * 32} fontSize="7" fill="#475569" fontFamily="Inter, sans-serif">
              {p.v} ventes
            </text>
          </g>
        ))}

        <rect x="148" y="352" width="434" height="52" rx="8" fill="#FAFAF7" stroke="#E5E0D5" />
        <text x="160" y="370" fontSize="8" fill="#475569" fontFamily="Inter, sans-serif" fontWeight="600">
          DERNIÈRE ACTIVITÉ
        </text>
        <circle cx="164" cy="388" r="3" fill="#10B981" />
        <text x="174" y="391" fontSize="8" fill="#0F172A" fontFamily="Inter, sans-serif">
          Vente Wave · 4 articles · 12 500 FCFA — il y a 2 min
        </text>
      </svg>
    </div>
  </div>
);

const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-sand"
    >
      <WaxPattern color="#065F46" opacity={0.06} id="wax-hero" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sand-dark/80 backdrop-blur text-xs sm:text-sm font-medium text-pharma-green-700 mb-6 border border-edge">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pharma-green-500 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pharma-green-500" />
              </span>
              Programme Pilote 2026 · Accès sur invitation
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ink mb-6 leading-[1.05]">
              Reprenez le{' '}
              <span className="italic text-terracotta">contrôle</span>{' '}
              de votre pharmacie
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
              PharmaStock est la première plateforme intelligente de gestion conçue pour les
              pharmaciens d'Afrique de l'Ouest. Du stock aux ventes, en passant par l'OCR des
              factures et les prédictions IA — tout dans une seule plateforme.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={ACCESS_URL}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-pharma-green-500 text-white text-base font-semibold hover:bg-pharma-green-700 transition-all shadow-lg hover:shadow-xl group"
              >
                Demander un accès
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#fonctionnalites"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/70 backdrop-blur text-ink text-base font-semibold border border-edge hover:border-slate-400 hover:bg-white transition-colors"
              >
                Voir les fonctionnalités
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
              <span>Sans engagement</span>
              <span className="text-slate-400">·</span>
              <span>✓ Conforme Ordre</span>
              <span className="text-slate-400">·</span>
              <span>✓ Données sécurisées en Europe</span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
