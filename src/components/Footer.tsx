import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" style={{ backgroundColor: '#0A1409', padding: '80px 28px 32px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="footer-logo"><Logo size="md" variant="mono-white" /></div>

        <p style={{ marginTop: '16px', fontSize: '14px', color: 'rgba(255,255,255,0.45)', fontStyle: 'italic' }}>
          L'IA au service de votre pharmacie
        </p>

        <nav style={{ marginTop: '48px', display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['À propos', 'Contact', 'Mentions légales', 'Confidentialité'].map(label => (
            <a
              key={label}
              href="#"
              style={{ fontSize: '14px', fontWeight: 500, color: '#9CA3AF', transition: 'color 0.15s' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9CA3AF')}
            >
              {label}
            </a>
          ))}
        </nav>

        <div style={{ width: '100%', height: '1px', backgroundColor: '#1A2820', margin: '48px 0 28px' }} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <p style={{ fontSize: '14px', color: 'rgba(156,163,175,0.6)', textAlign: 'center' }}>
            © {year} PharmaStock. Tous droits réservés.
          </p>
          <p style={{ fontSize: '14px', color: 'rgba(156,163,175,0.5)', textAlign: 'center' }}>
            Conçu à Dakar, Sénégal
          </p>
        </div>
      </div>

      <style>{`
        .footer-logo svg { width: 190px; max-width: 100%; }
        @media (max-width: 600px) {
          .site-footer { padding: 56px 20px 28px !important; }
          .site-footer nav { gap: 20px !important; }
          .footer-logo svg { width: 150px; }
        }
        @media (max-width: 360px) {
          .footer-logo svg { width: 130px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
