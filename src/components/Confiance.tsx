import React from 'react';
import { Shield, Lock, Database, CheckCircle } from 'lucide-react';

const items = [
  {
    icon: Shield,
    title: 'Hébergement Europe',
    text: "Vos données stockées sur Supabase en Frankfurt, infrastructure professionnelle utilisée par milliers d'entreprises mondiales.",
  },
  {
    icon: Lock,
    title: 'Cryptage TLS/SSL',
    text: "Toutes les communications entre votre navigateur et nos serveurs sont protégées par le protocole TLS 1.3.",
  },
  {
    icon: Database,
    title: 'Sauvegardes quotidiennes',
    text: "Sauvegardes automatiques chaque nuit. Récupération possible des 30 derniers jours en cas de problème.",
  },
  {
    icon: CheckCircle,
    title: 'Exportables RGPD',
    text: "Vos données vous appartiennent. Export complet CSV ou JSON à tout moment. Suppression définitive sous 30 jours sur demande.",
  },
];

const Confiance: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink mb-4 leading-tight">
            Vos données méritent le meilleur
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Standards de sécurité internationaux, transparence totale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-pharma-green-100 text-pharma-green-700 mb-5">
                <Icon className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-ink mb-2">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Confiance;
