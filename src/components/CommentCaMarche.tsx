import React from 'react';
import { Send, Video, Rocket } from 'lucide-react';

const steps = [
  {
    n: '1',
    title: 'Demandez un accès',
    text: "Remplissez le formulaire en 2 minutes. Notre équipe vous contacte sous 48h pour comprendre votre besoin.",
    icon: Send,
  },
  {
    n: '2',
    title: 'Qualification et formation',
    text: "Échange téléphonique pour valider l'adéquation. Modalités tarifaires discutées sur mesure. Formation Zoom 1h30 personnalisée.",
    icon: Video,
  },
  {
    n: '3',
    title: 'Démarrage en 24h',
    text: "Votre pharmacie utilise PharmaStock dès le lendemain de la formation. Support prioritaire pendant 30 jours.",
    icon: Rocket,
  },
];

const CommentCaMarche: React.FC = () => {
  return (
    <section id="comment-ca-marche" className="py-20 sm:py-28 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink mb-4 leading-tight">
            Démarrer en 3 étapes
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            De la demande au démarrage en 5 jours.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 left-[12%] right-[12%] -translate-y-1/2 border-t-2 border-dashed border-pharma-green-500/30"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {steps.map(({ n, title, text, icon: Icon }) => (
              <div
                key={n}
                className="relative bg-white rounded-2xl border border-edge p-7 lg:p-8 shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-4 -right-2 font-serif text-7xl lg:text-8xl font-bold text-terracotta/15 select-none leading-none"
                >
                  {n}
                </span>

                <div className="relative">
                  <h3 className="text-xl font-serif font-semibold text-ink mb-3">{title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-6">{text}</p>
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-pharma-green-100 text-pharma-green-700">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommentCaMarche;
