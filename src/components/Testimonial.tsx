import React from 'react';
import { motion } from 'framer-motion';

const Testimonial: React.FC = () => {
  return (
    <section
      id="temoignage"
      style={{
        backgroundColor: '#0F1B14',
        padding: '120px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(27,122,62,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Caption */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            fontSize: '11px',
            fontWeight: 600,
            color: '#FCD116',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '48px',
          }}
        >
          Ils l'utilisent
        </motion.p>

        {/* Opening quote mark */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          aria-hidden="true"
          style={{
            position: 'relative',
            marginBottom: '8px',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: '-20px',
              left: '50%',
              transform: 'translateX(-calc(50% + 240px))',
              fontSize: '120px',
              lineHeight: 1,
              color: '#FCD116',
              opacity: 0.15,
              fontFamily: 'Georgia, serif',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            "
          </span>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{
            margin: 0,
            fontSize: 'clamp(22px, 3.2vw, 36px)',
            fontWeight: 500,
            color: '#FFFFFF',
            lineHeight: 1.4,
            letterSpacing: '-0.01em',
            fontStyle: 'italic',
          }}
        >
          "Avant PharmaStock, je ne savais même pas combien je perdais. Aujourd'hui, mon stock
          travaille pour moi, pas contre moi. J'ai récupéré{' '}
          <span style={{ color: '#FCD116', fontStyle: 'normal', fontWeight: 700 }}>625 000 FCFA</span>{' '}
          dès le premier mois."
        </motion.blockquote>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '48px',
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1B7A3E 0%, #4ADE80 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 700,
              color: '#FFFFFF',
              flexShrink: 0,
              border: '2px solid rgba(252,209,22,0.3)',
            }}
          >
            BL
          </div>

          <div style={{ textAlign: 'left' }}>
            <p
              style={{
                margin: 0,
                fontSize: '17px',
                fontWeight: 600,
                color: '#FFFFFF',
                lineHeight: 1.3,
              }}
            >
              Dr Babacar Ly
            </p>
            <p
              style={{
                margin: '2px 0 0',
                fontSize: '14px',
                color: '#9CA3AF',
              }}
            >
              Pharmacien titulaire — Pharmacie La Pikinoise, Dakar
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;
