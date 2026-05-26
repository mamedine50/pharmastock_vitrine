import React from 'react';
import { Shield, Lock, Database, CheckCircle } from 'lucide-react';

const items = [
  {
    icon: Shield,
    title: 'Hébergement Europe',
    text: 'Supabase EU-West (Frankfurt), infrastructure de niveau entreprise.',
  },
  {
    icon: Lock,
    title: 'Cryptage TLS/SSL',
    text: 'Toutes les communications sont chiffrées en transit et au repos.',
  },
  {
    icon: Database,
    title: 'Sauvegardes quotidiennes',
    text: 'Récupération possible en cas de problème, sans perte de données.',
  },
  {
    icon: CheckCircle,
    title: 'Conforme RGPD',
    text: 'Vos données vous appartiennent, exportables à tout moment.',
  },
];

const Confiance: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Vos données méritent le meilleur
          </h2>
          <p className="text-lg text-slate-600">
            Standards de sécurité internationaux, transparence totale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-900 text-emerald-400 mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-1.5">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Confiance;
