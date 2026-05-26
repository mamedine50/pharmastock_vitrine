import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

interface NavbarProps {
  onOpenDemo: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 200,
        height: '72px',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : '#ffffff',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: `1px solid ${scrolled ? '#F3F4F6' : 'transparent'}`,
        boxShadow: scrolled ? '0 1px 12px rgba(0,0,0,0.06)' : 'none',
        transition: 'box-shadow 0.3s ease, background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <div
        className="nav-inner"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 28px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="nav-logo"
          style={{ display: 'flex', alignItems: 'center', lineHeight: 0, flexShrink: 0 }}
          aria-label="PharmaStock — retour accueil"
        >
          <Logo size="sm" variant="compact" />
        </a>

        <motion.button
          onClick={onOpenDemo}
          whileHover={{ y: -1, boxShadow: '0 4px 14px rgba(124,58,237,0.3)' }}
          whileTap={{ scale: 0.97 }}
          className="nav-cta"
          style={{
            background: 'linear-gradient(135deg, #7C3AED 0%, #1B7A3E 100%)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 20px',
            fontSize: '14px',
            fontWeight: 600,
            boxShadow: '0 2px 8px rgba(124,58,237,0.2)',
            minHeight: '40px',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
          }}
        >
          <span className="hide-mobile-text">Réserver une démo</span>
          <span className="show-mobile-text">Démo</span>
        </motion.button>
      </div>

      <style>{`
        .hide-mobile-text { display: inline; }
        .show-mobile-text { display: none; }
        .nav-logo svg { width: 148px; max-width: 100%; }
        @media (max-width: 480px) {
          .hide-mobile-text { display: none; }
          .show-mobile-text { display: inline; }
          .nav-inner { padding: 0 16px !important; }
          .nav-cta { padding: 8px 14px !important; font-size: 13px !important; }
          .nav-logo svg { width: 120px; }
        }
        @media (max-width: 360px) {
          .nav-logo svg { width: 100px; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
