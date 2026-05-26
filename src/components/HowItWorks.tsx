import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UploadCloud, Cpu, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: <UploadCloud size={20} />,
    title: 'Connectez votre stock',
    description: "Importez votre inventaire en moins de 10 minutes. L'IA commence à analyser dès la première heure.",
  },
  {
    number: '02',
    icon: <Cpu size={20} />,
    title: 'Utilisez au quotidien',
    description: "Vos employés enregistrent les ventes, vous photographiez les factures. Les 5 IA tournent en arrière-plan, silencieusement.",
  },
  {
    number: '03',
    icon: <TrendingUp size={20} />,
    title: "L'IA vous fait gagner",
    description: "Au bout de 30 jours, vous voyez les premières économies concrètes. L'IA ne dort jamais. Ni en week-end. Ni les jours fériés.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const HowItWorks: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="comment" className="section-padded" style={{ backgroundColor: '#F9FAFB', padding: '100px 28px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1B7A3E', marginBottom: '14px' }}>
            COMMENT ÇA MARCHE
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: '#0F1B14', lineHeight: 1.15, letterSpacing: '-0.01em', margin: '0 auto', maxWidth: '560px' }}>
            Trois étapes. L'IA fait le reste.
          </h2>
          <p style={{ marginTop: '16px', fontSize: '19px', color: '#4B5563', maxWidth: '600px', margin: '16px auto 0', lineHeight: 1.55 }}>
            PharmaStock est conçu pour être adopté en moins d'une journée. L'IA tourne en arrière-plan, sans rien demander de plus.
          </p>
        </motion.div>

        <div className="steps-grid">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease }}
              style={{ position: 'relative' }}
            >
              <div aria-hidden="true" style={{
                position: 'absolute', top: '-8px', left: '-4px',
                fontSize: '80px', fontWeight: 800, color: '#1B7A3E',
                opacity: 0.07, lineHeight: 1, letterSpacing: '-0.04em',
                userSelect: 'none', pointerEvents: 'none',
              }}>
                {step.number}
              </div>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: 'linear-gradient(135deg, #7C3AED, #1B7A3E)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#FFFFFF', marginBottom: '20px',
                  boxShadow: '0 6px 16px rgba(124,58,237,0.25)',
                }}>
                  {step.icon}
                </div>
                <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#7C3AED', marginBottom: '8px' }}>
                  Étape {step.number}
                </p>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0F1B14', marginBottom: '12px', lineHeight: 1.25 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '16px', color: '#4B5563', lineHeight: 1.65 }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px 40px; }
        @media (max-width: 860px) { .steps-grid { grid-template-columns: repeat(2, 1fr); gap: 32px 28px; } }
        @media (max-width: 600px) { .steps-grid { grid-template-columns: 1fr; gap: 36px; } .section-padded { padding: 64px 20px !important; } }
      `}</style>
    </section>
  );
};

export default HowItWorks;
