import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Store, Building2, Network } from 'lucide-react';

const cards = [
  {
    icon: <Store size={22} />,
    title: 'Pharmacies de quartier',
    subtitle: '100 – 500 références',
    description: "Pour les petites équipes (2-5 employés). Configuration en 1 jour. ROI rapide grâce à l'IA Anti-Gaspillage.",
    tag: null,
  },
  {
    icon: <Building2 size={22} />,
    title: 'Pharmacies urbaines',
    subtitle: '500 – 1 500 références',
    description: 'Pour les volumes élevés. Toutes les IA activées. OCR illimité. Bilans détaillés par employé.',
    tag: null,
  },
  {
    icon: <Network size={22} />,
    title: 'Chaînes de pharmacies',
    subtitle: 'Multi-sites · 1 500+ références',
    description: 'Multi-pharmacies en architecture sécurisée. Dashboard consolidé avec IA prédictive globale.',
    tag: 'Bientôt disponible',
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const ForWho: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="pour-qui" className="section-padded" style={{ backgroundColor: '#FFFFFF', padding: '96px 28px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1B7A3E', marginBottom: '14px' }}>
            POUR QUI
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: '#0F1B14', lineHeight: 1.15, letterSpacing: '-0.01em', margin: '0 auto', maxWidth: '600px' }}>
            Conçu pour les pharmacies indépendantes.
          </h2>
          <p style={{ marginTop: '16px', fontSize: '19px', color: '#4B5563', maxWidth: '560px', margin: '16px auto 0', lineHeight: 1.55 }}>
            Que vous gériez 100 ou 2 000 références, avec 2 ou 20 employés, PharmaStock s'adapte à votre réalité.
          </p>
        </motion.div>

        <div className="for-who-grid">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1, ease }}
              whileHover={card.tag ? {} : { y: -4, boxShadow: '0 12px 32px rgba(27,122,62,0.12)', borderColor: '#86EFAC' }}
              style={{
                backgroundColor: '#F9FAFB',
                border: '1.5px solid #F3F4F6',
                borderRadius: '16px',
                padding: '32px',
                position: 'relative',
                opacity: card.tag ? 0.72 : 1,
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
              }}
            >
              {card.tag && (
                <span style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#9CA3AF', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB', borderRadius: '999px', padding: '3px 10px' }}>
                  {card.tag}
                </span>
              )}
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', backgroundColor: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1B7A3E', marginBottom: '18px' }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#0F1B14', marginBottom: '4px' }}>{card.title}</h3>
              <p style={{ fontSize: '12px', fontWeight: 600, color: '#1B7A3E', marginBottom: '12px' }}>{card.subtitle}</p>
              <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: 1.6 }}>{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .for-who-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        @media (max-width: 860px) { .for-who-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .for-who-grid { grid-template-columns: 1fr; } .section-padded { padding: 64px 20px !important; } }
      `}</style>
    </section>
  );
};

export default ForWho;
