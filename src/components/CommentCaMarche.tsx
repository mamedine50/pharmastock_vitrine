import React from 'react';

const steps = [
  {
    n: '1',
    title: 'Demandez un accès',
    text: "Remplissez le formulaire d'accès en 2 minutes. Notre équipe vous contacte sous 48h.",
  },
  {
    n: '2',
    title: 'Formation et configuration',
    text: "Session Zoom de 1h30 pour configurer votre stock, vos employés et votre catalogue produits.",
  },
  {
    n: '3',
    title: 'Démarrez en 24h',
    text: "Votre pharmacie utilise PharmaStock dès le lendemain. Support prioritaire pendant 30 jours.",
  },
];

const CommentCaMarche: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Démarrer en 3 étapes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative p-6 lg:p-8 rounded-2xl bg-slate-50 border border-slate-200"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 text-white font-bold text-lg mb-5">
                {s.n}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommentCaMarche;
