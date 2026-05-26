import React from 'react';
import { Home, Pill, ShoppingCart, Sparkles, Users, Brain } from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  ai?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, ai }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '9px',
      padding: '8px 10px',
      borderRadius: '7px',
      backgroundColor: active ? '#F0FDF4' : ai ? '#F5F3FF' : 'transparent',
      cursor: 'pointer',
      marginBottom: '2px',
    }}
  >
    <span style={{ color: active ? '#1B7A3E' : ai ? '#7C3AED' : '#9CA3AF', display: 'flex', flexShrink: 0 }}>
      {icon}
    </span>
    <span style={{ fontSize: '12px', fontWeight: active || ai ? 600 : 400, color: active ? '#1B7A3E' : ai ? '#7C3AED' : '#6B7280', whiteSpace: 'nowrap' }}>
      {label}
    </span>
  </div>
);

const AppMockup: React.FC = () => (
  <div
    className="mockup-float"
    style={{
      width: '100%',
      maxWidth: '1060px',
      margin: '0 auto',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 24px 64px rgba(0,0,0,0.13), 0 4px 16px rgba(0,0,0,0.06)',
      border: '1px solid rgba(0,0,0,0.05)',
      backgroundColor: '#FFFFFF',
      userSelect: 'none',
      position: 'relative',
    }}
  >
    {/* Floating AI badge */}
    <div
      className="ai-badge-floating"
      style={{
        position: 'absolute',
        top: '-16px',
        right: '32px',
        background: 'linear-gradient(135deg, #7C3AED, #1B7A3E)',
        color: 'white',
        padding: '8px 16px',
        borderRadius: '12px',
        fontSize: '13px',
        fontWeight: 600,
        boxShadow: '0 8px 24px rgba(124,58,237,0.35)',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      <Sparkles size={13} />
      IA en analyse
    </div>

    {/* macOS chrome */}
    <div style={{ backgroundColor: '#F0F0F0', borderBottom: '1px solid #E0E0E0', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ display: 'flex', gap: '6px' }}>
        <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#FF5F57' }} />
        <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
        <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#28C840' }} />
      </div>
      <div style={{ flex: 1, maxWidth: '280px', margin: '0 auto', backgroundColor: '#E4E4E4', borderRadius: '5px', padding: '3px 12px', fontSize: '11px', color: '#6B7280', textAlign: 'center' }}>
        app.pharmastock.sn
      </div>
    </div>

    {/* App body */}
    <div className="mockup-body" style={{ display: 'flex', minHeight: '420px' }}>
      {/* Sidebar */}
      <aside className="mockup-sidebar" style={{ width: '172px', backgroundColor: '#FAFAFA', borderRight: '1px solid #F3F4F6', padding: '16px 8px', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 8px 14px', borderBottom: '1px solid #F3F4F6', marginBottom: '10px' }}>
          <div style={{ width: '26px', height: '26px', borderRadius: '6px', backgroundColor: '#1B7A3E', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 100 100" fill="none">
              <rect x="8" y="8" width="84" height="84" rx="18" fill="#1B7A3E" />
              <rect x="43" y="22" width="14" height="56" fill="white" />
              <rect x="22" y="43" width="56" height="14" fill="white" />
            </svg>
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#0F1B14' }}>PharmaStock</span>
        </div>
        <NavItem icon={<Home size={14} />} label="Accueil" active />
        <NavItem icon={<Pill size={14} />} label="Médicaments" />
        <NavItem icon={<ShoppingCart size={14} />} label="Ventes" />
        <NavItem icon={<Brain size={14} />} label="5 IA" ai />
        <NavItem icon={<Users size={14} />} label="Employés" />
        <div style={{ marginTop: 'auto', padding: '10px 8px 0', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#1B7A3E)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700, color: 'white' }}>PH</div>
          <div>
            <p style={{ margin: 0, fontSize: '10px', fontWeight: 600, color: '#0F1B14' }}>Titulaire</p>
            <p style={{ margin: 0, fontSize: '9px', color: '#9CA3AF' }}>Admin</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '18px 20px', overflowY: 'auto', backgroundColor: '#FFFFFF', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#0F1B14' }}>Tableau de bord</h2>
            <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#9CA3AF' }}>Voici l'état de votre pharmacie.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', backgroundColor: '#F5F3FF', border: '1px solid #DDD6FE', borderRadius: '6px', padding: '4px 10px', fontSize: '10px', fontWeight: 600, color: '#7C3AED', flexShrink: 0 }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#7C3AED' }} />
            5 IA actives
          </div>
        </div>

        {/* IA Master Card */}
        <div style={{ background: 'linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 100%)', border: '1px solid #DDD6FE', borderRadius: '12px', padding: '16px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div style={{ background: 'linear-gradient(135deg, #7C3AED, #1B7A3E)', padding: '8px', borderRadius: '8px', display: 'flex' }}>
              <Sparkles color="white" size={14} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#0F1B14' }}>Votre assistant IA</p>
              <p style={{ margin: 0, fontSize: '10px', color: '#7C3AED' }}>3 nouvelles recommandations</p>
            </div>
            <span style={{ background: '#DCFCE7', color: '#15803D', padding: '3px 8px', borderRadius: '999px', fontSize: '9px', fontWeight: 700, whiteSpace: 'nowrap' }}>● En analyse</span>
          </div>

          {[
            { dot: '#DC2626', label: 'Urgent', title: 'DOLIPRANE 500MG', desc: "Expire dans 4j · L'IA recommande promo -30% → récupère 87 500 FCFA" },
            { dot: '#D97706', label: 'Attention', title: 'EFFERALGAN 500MG', desc: "Stock bas · L'IA prédit rupture sous 7j · Commander 100 unités" },
            { dot: '#7C3AED', label: 'Info', title: 'AMOXICILLINE 500MG', desc: 'Zombie détecté · 287 unités dormantes · 145 000 FCFA bloqués' },
          ].map(row => (
            <div key={row.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: row.dot, flexShrink: 0, marginTop: '5px' }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#0F1B14' }}>{row.title}</span>
                  <span style={{ fontSize: '8px', fontWeight: 700, color: row.dot, backgroundColor: `${row.dot}18`, border: `1px solid ${row.dot}40`, borderRadius: '3px', padding: '1px 5px', textTransform: 'uppercase' }}>{row.label}</span>
                </div>
                <p style={{ margin: '2px 0 0', fontSize: '10px', color: '#6B7280', lineHeight: 1.4 }}>{row.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* KPIs */}
        <div className="kpi-grid">
          {[
            { label: 'CA du mois', val: '12,4M', unit: 'FCFA', trend: '+8%' },
            { label: 'Stock total', val: '387', unit: 'réf.' },
            { label: 'Alertes IA', val: '3', unit: 'actives', hi: true },
            { label: 'Économies IA', val: '425k', unit: 'FCFA', ai: true },
          ].map(k => (
            <div key={k.label} style={{ backgroundColor: k.hi ? '#FFF7F7' : k.ai ? '#F5F3FF' : '#FAFAFA', border: `1px solid ${k.hi ? '#FECACA' : k.ai ? '#DDD6FE' : '#F3F4F6'}`, borderRadius: '8px', padding: '10px 12px' }}>
              <p style={{ fontSize: '9px', fontWeight: 500, color: '#9CA3AF', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{k.label}</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
                <span style={{ fontSize: '16px', fontWeight: 800, color: k.hi ? '#DC2626' : k.ai ? '#7C3AED' : '#0F1B14', letterSpacing: '-0.02em', lineHeight: 1 }}>{k.val}</span>
                <span style={{ fontSize: '9px', color: '#6B7280' }}>{k.unit}</span>
                {k.trend && <span style={{ fontSize: '9px', fontWeight: 600, color: '#1B7A3E', marginLeft: 'auto' }}>{k.trend}</span>}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>

    <style>{`
      .ai-badge-floating { animation: float 3s ease-in-out infinite; }
      .kpi-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      @media (max-width: 860px) {
        .kpi-grid { grid-template-columns: repeat(2, 1fr); gap: 6px; }
        .mockup-body { min-height: 340px; }
      }
      @media (max-width: 600px) {
        .mockup-sidebar { display: none !important; }
        .mockup-body { min-height: 300px; }
        .kpi-grid { grid-template-columns: repeat(2, 1fr); gap: 6px; }
        .ai-badge-floating { right: 8px !important; font-size: 11px !important; padding: 6px 10px !important; }
      }
    `}</style>
  </div>
);

export default AppMockup;
