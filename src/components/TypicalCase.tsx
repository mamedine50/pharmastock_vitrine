import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingDown, TrendingUp } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

const beforeItems = [
  '425 000 FCFA perdus en péremption (non détectée)',
  '287 médicaments dormants (zombies invisibles)',
  '2h/jour de saisie manuelle de factures',
  'Aucune prédiction de la demande',
  'Bilans approximatifs en fin de mois',
];

const afterItems = [
  "Pertes réduites à 52 000 FCFA/mois (-87%)",
  "Zombies réduits à 12 — l'IA a tout débusqué",
  "Factures traitées en 10 secondes par l'IA",
  "Commandes optimisées par l'IA prédictive",
  'Bilans temps réel par employé',
];

const TypicalCase: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="cas-typique"
      className="typical-pad"
      style={{ backgroundColor: '#0F1B14', padding: '120px 28px', position: 'relative', overflow: 'hidden' }}
    >
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
        width: '800px', height: '500px',
        background: 'radial-gradient(ellipse at top center, rgba(124,58,237,0.15) 0%, rgba(27,122,62,0.1) 40%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FCD116', marginBottom: '16px' }}>
            AVANT / APRÈS L'IA
          </p>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2, letterSpacing: '-0.02em', margin: '0 auto', maxWidth: '680px' }}>
            Imaginez votre pharmacie augmentée par l'IA.
          </h2>
          <p style={{ marginTop: '16px', fontSize: '19px', color: 'rgba(255,255,255,0.75)', maxWidth: '680px', margin: '16px auto 0', lineHeight: 1.6 }}>
            Une pharmacie de quartier à Dakar. 4 employés. 387 références. 12 millions FCFA de CA mensuel. Voici ce que l'IA peut transformer.
          </p>
        </motion.div>

        <div className="case-grid">
          {/* BEFORE */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            style={{ backgroundColor: 'rgba(220,38,38,0.06)', border: '1px solid rgba(220,38,38,0.18)', borderRadius: '16px', padding: '32px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '9px', backgroundColor: 'rgba(220,38,38,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <TrendingDown size={18} color="#FCA5A5" />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#FCA5A5' }}>AVANT L'IA</p>
                <p style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#FCA5A5' }}>Le quotidien typique</p>
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {beforeItems.map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '15px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>
                  <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'rgba(220,38,38,0.2)', border: '1px solid rgba(220,38,38,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px', fontSize: '10px', color: '#FCA5A5', fontWeight: 700 }}>✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* AFTER */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            style={{ backgroundColor: 'rgba(27,122,62,0.08)', border: '1px solid rgba(27,122,62,0.25)', borderRadius: '16px', padding: '32px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '9px', backgroundColor: 'rgba(27,122,62,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <TrendingUp size={18} color="#4ADE80" />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4ADE80' }}>APRÈS 90 JOURS AVEC L'IA</p>
                <p style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#4ADE80' }}>La transformation</p>
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {afterItems.map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '15px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
                  <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'rgba(27,122,62,0.25)', border: '1px solid rgba(74,222,128,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px', fontSize: '10px', color: '#4ADE80', fontWeight: 700 }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Impact card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease }}
          style={{
            marginTop: '48px',
            maxWidth: '700px', margin: '48px auto 0',
            backgroundColor: '#1A2820',
            border: '1px solid rgba(252,209,22,0.2)',
            borderRadius: '20px', padding: '40px',
            textAlign: 'center',
          }}
        >
          <p style={{ margin: '0 0 12px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(252,209,22,0.7)' }}>
            Économies estimées sur 90 jours grâce à l'IA
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 'clamp(40px, 6vw, 60px)', fontWeight: 800, color: '#FCD116', letterSpacing: '-0.03em', lineHeight: 1 }}>
              + 1 119 000
            </span>
            <span style={{ fontSize: '22px', fontWeight: 700, color: '#FCD116' }}>FCFA</span>
          </div>
          <p style={{ margin: '12px 0 0', fontSize: '14px', color: '#9CA3AF', lineHeight: 1.6 }}>
            Cas représentatif. Les résultats réels varient selon le profil.
          </p>
        </motion.div>
      </div>

      <style>{`
        .case-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        @media (max-width: 680px) { .case-grid { grid-template-columns: 1fr; gap: 16px; } .typical-pad { padding: 72px 20px !important; } }
      `}</style>
    </section>
  );
};

export default TypicalCase;
