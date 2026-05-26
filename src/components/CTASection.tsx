import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CTASectionProps {
  onOpenDemo: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

const CTASection: React.FC<CTASectionProps> = ({ onOpenDemo }) => (
  <section
    id="cta"
    className="cta-section"
    style={{
      background: 'linear-gradient(135deg, #4C1D95 0%, #0E5028 100%)',
      padding: '120px 28px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    {/* Grid overlay */}
    <div
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }}
    />

    <div style={{ maxWidth: '750px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="cta-h2"
        style={{ fontSize: 'clamp(28px, 4.5vw, 48px)', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1.15 }}
      >
        Embauchez votre assistant IA dès aujourd'hui.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
        className="cta-subtitle"
        style={{ marginTop: '16px', fontSize: '19px', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}
      >
        30 minutes de démo personnalisée. L'IA vous montre ce qu'elle peut faire pour{' '}
        <em style={{ fontStyle: 'normal', fontWeight: 600 }}>VOTRE</em> pharmacie. Gratuit. Sans engagement.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
        style={{ marginTop: '44px' }}
      >
        <motion.button
          onClick={onOpenDemo}
          whileHover={{ y: -2, boxShadow: '0 20px 48px rgba(252,209,22,0.45)' }}
          whileTap={{ scale: 0.97 }}
          className="cta-btn"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            backgroundColor: '#FCD116', color: '#0F1B14',
            border: 'none', borderRadius: '12px',
            padding: '18px 36px', fontSize: '18px', fontWeight: 700,
            boxShadow: '0 8px 28px rgba(252,209,22,0.35)',
            minHeight: '58px', cursor: 'pointer',
          }}
        >
          <Sparkles size={18} />
          Réserver ma démo IA
          <ArrowRight size={20} />
        </motion.button>
      </motion.div>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35 }}
        href="https://wa.me/221XXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block', marginTop: '20px',
          fontSize: '15px', color: 'rgba(255,255,255,0.75)',
          textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.3)',
          textUnderlineOffset: '3px', transition: 'color 0.2s',
        }}
        onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF')}
        onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.75)')}
      >
        Ou discutons sur WhatsApp →
      </motion.a>
    </div>

    <style>{`
      @media (max-width: 600px) {
        .cta-section { padding: 72px 20px !important; }
        .cta-subtitle { font-size: 17px !important; }
        .cta-btn { width: 100% !important; justify-content: center !important; padding: 16px 24px !important; font-size: 16px !important; }
      }
    `}</style>
  </section>
);

export default CTASection;
