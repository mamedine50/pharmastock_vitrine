import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, Zap, Target, Clock, Info } from 'lucide-react';

interface CounterProps {
  target: number;
  decimals?: number;
  active: boolean;
  duration?: number;
}

function Counter({ target, decimals = 0, active, duration = 1800 }: CounterProps) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(decimals > 0 ? parseFloat((eased * target).toFixed(decimals)) : Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration, decimals]);
  return <>{decimals > 0 ? val.toFixed(decimals) : val}</>;
}

const STATS = [
  { icon: <Sparkles size={20} />, prefix: '+', value: 500, suffix: 'k', unit: 'FCFA / mois', decimals: 0, label: 'Économies typiques', detail: "Détectées par l'IA Anti-Gaspillage" },
  { icon: <Zap size={20} />, prefix: '', value: 10, suffix: 'x', unit: 'plus rapide', decimals: 0, label: 'Saisie des factures', detail: "Grâce à l'IA OCR" },
  { icon: <Target size={20} />, prefix: '', value: 98.7, suffix: '%', unit: 'de précision', decimals: 1, label: 'Reconnaissance OCR', detail: "Sur les factures Laborex" },
  { icon: <Clock size={20} />, prefix: '', value: 24, suffix: '/7', unit: 'sans pause', decimals: 0, label: "L'IA ne dort jamais", detail: 'Week-ends et jours fériés inclus' },
];

const ease = [0.16, 1, 0.3, 1] as const;

const Benefits: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="benefices" className="section-padded" style={{ backgroundColor: '#FFFFFF', padding: '100px 28px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1B7A3E', marginBottom: '14px' }}>
            BÉNÉFICES MESURÉS
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: '#0F1B14', lineHeight: 1.15, letterSpacing: '-0.01em', margin: '0 auto', maxWidth: '640px' }}>
            Ce que l'IA peut faire pour votre pharmacie.
          </h2>
          <p style={{ marginTop: '14px', fontSize: '17px', color: '#6B7280', maxWidth: '600px', margin: '14px auto 0', lineHeight: 1.55 }}>
            Estimations basées sur les données du marché pharmaceutique sénégalais et les profils types des pharmacies indépendantes.
          </p>
        </motion.div>

        <div ref={ref} className="benefits-grid">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.05 + i * 0.1, ease }}
              style={{ textAlign: 'center', backgroundColor: '#FAFAFA', borderRadius: '20px', padding: '36px 24px', border: '1.5px solid #F3F4F6' }}
            >
              <div style={{
                width: '52px', height: '52px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #7C3AED, #1B7A3E)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', margin: '0 auto 20px',
                boxShadow: '0 6px 16px rgba(124,58,237,0.2)',
              }}>
                {stat.icon}
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '0', lineHeight: 1, flexWrap: 'wrap', marginBottom: '8px' }}>
                <span style={{ fontSize: 'clamp(48px, 6vw, 68px)', fontWeight: 800, color: '#7C3AED', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  {stat.prefix}<Counter target={stat.value} decimals={stat.decimals} active={inView} />{stat.suffix}
                </span>
                {stat.unit && (
                  <span style={{ fontSize: 'clamp(14px, 1.8vw, 18px)', fontWeight: 600, color: '#7C3AED', lineHeight: 1, paddingBottom: '6px', marginLeft: '6px' }}>
                    {stat.unit}
                  </span>
                )}
              </div>
              <p style={{ fontSize: '15px', fontWeight: 600, color: '#0F1B14', marginBottom: '4px' }}>{stat.label}</p>
              <p style={{ fontSize: '13px', color: '#9CA3AF', lineHeight: 1.5, maxWidth: '200px', margin: '0 auto' }}>{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Transparency box */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55, ease }}
          style={{
            marginTop: '48px',
            backgroundColor: '#F9FAFB',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            maxWidth: '700px',
            margin: '48px auto 0',
          }}
        >
          <Info size={16} style={{ color: '#7C3AED', flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.65, margin: 0 }}>
            <strong style={{ color: '#0F1B14', fontWeight: 600 }}>Transparence :</strong>{' '}
            Ces chiffres sont des projections basées sur des profils types (CA mensuel 8-25M FCFA, 200-700 références).
            PharmaStock vient de lancer — nous publierons des résultats clients vérifiés dès que nos premières pharmacies partenaires auront 3 mois d'utilisation.
          </p>
        </motion.div>
      </div>

      <style>{`
        .benefits-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        @media (max-width: 900px) { .benefits-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .benefits-grid { grid-template-columns: 1fr; } .section-padded { padding: 64px 20px !important; } }
      `}</style>
    </section>
  );
};

export default Benefits;
