import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import AppMockup from './AppMockup';

interface HeroProps {
  onOpenDemo: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

const Hero: React.FC<HeroProps> = ({ onOpenDemo }) => {
  const scrollToAI = () => {
    document.getElementById('ia-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="hero-section"
      style={{
        backgroundColor: '#FFFFFF',
        padding: '100px 28px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* AI decorative glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-60px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '600px',
          background: 'radial-gradient(ellipse at top center, rgba(124,58,237,0.08) 0%, rgba(27,122,62,0.05) 50%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

        {/* AI Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #F5F3FF, #FAF5FF)',
            border: '1px solid #DDD6FE',
            borderRadius: '999px',
            padding: '8px 18px',
            fontSize: '13px',
            fontWeight: 500,
            color: '#7C3AED',
            marginBottom: '32px',
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'flex' }}
          >
            <Sparkles size={14} />
          </motion.span>
          Propulsé par l'intelligence artificielle
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
          className="hero-h1"
          style={{
            fontSize: '72px',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            margin: '0',
          }}
        >
          <span style={{ color: '#0F1B14' }}>L'intelligence artificielle</span>
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #1B7A3E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            qui sauve votre pharmacie.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="hero-subtitle"
          style={{
            marginTop: '28px',
            fontSize: '22px',
            fontWeight: 400,
            color: '#4B5563',
            lineHeight: 1.5,
            maxWidth: '750px',
            margin: '28px auto 0',
          }}
        >
          PharmaStock combine{' '}
          <strong style={{ color: '#7C3AED', fontWeight: 600 }}>5 intelligences artificielles</strong>{' '}
          pour détecter le gaspillage, automatiser les ventes et faire économiser à votre pharmacie
          jusqu'à{' '}
          <strong style={{ color: '#0F1B14', fontWeight: 600 }}>500 000 FCFA par mois</strong>.
          Sans changer vos habitudes.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="hero-ctas"
          style={{ marginTop: '44px', display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.button
            onClick={onOpenDemo}
            whileHover={{ y: -2, boxShadow: '0 12px 32px rgba(124,58,237,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, #7C3AED 0%, #1B7A3E 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '18px 36px',
              fontSize: '17px',
              fontWeight: 600,
              boxShadow: '0 8px 24px rgba(124,58,237,0.3)',
              minHeight: '56px',
              cursor: 'pointer',
            }}
          >
            <Sparkles size={16} />
            Réserver ma démo IA gratuite
            <ArrowRight size={17} />
          </motion.button>

          <motion.button
            onClick={scrollToAI}
            whileHover={{ backgroundColor: '#F9FAFB' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'transparent',
              color: '#0F1B14',
              border: 'none',
              borderRadius: '10px',
              padding: '18px 24px',
              fontSize: '16px',
              fontWeight: 500,
              minHeight: '56px',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease',
            }}
          >
            Voir l'IA en action
            <ChevronDown size={16} />
          </motion.button>
        </motion.div>

        {/* Trust row */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="hero-trust"
          style={{
            marginTop: '20px',
            fontSize: '13px',
            color: '#9CA3AF',
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <span>✓ 5 IA en 1 plateforme</span>
          <span>✓ Démo personnalisée 30 min</span>
          <span>✓ Sans engagement</span>
        </motion.p>
      </div>

      {/* Mockup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease }}
        className="hero-mockup"
        style={{ maxWidth: '1200px', margin: '80px auto 0', overflowX: 'auto' }}
      >
        <AppMockup />
      </motion.div>

      <style>{`
        @media (max-width: 767px) {
          .hero-section { padding: 52px 16px 40px !important; }
          .hero-h1 { font-size: 38px !important; line-height: 1.1 !important; }
          .hero-subtitle { font-size: 18px !important; }
          .hero-mockup { margin-top: 40px !important; }
        }
        @media (max-width: 480px) {
          .hero-h1 { font-size: 32px !important; }
          .hero-ctas { flex-direction: column !important; align-items: stretch !important; }
          .hero-ctas button { width: 100% !important; justify-content: center !important; }
          .hero-trust { font-size: 11px !important; gap: 10px !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
