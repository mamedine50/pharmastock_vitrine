import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, Camera, TrendingUp, BarChart2, MessageCircle, CheckCircle } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

interface AICardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  bullets: string[];
  promise: string;
  badge?: string;
  badgeColor?: string;
  span2?: boolean;
  comingSoon?: boolean;
  delay: number;
  inView: boolean;
}

const AICard: React.FC<AICardProps> = ({
  icon, title, description, bullets, promise,
  badge, badgeColor, span2, comingSoon, delay, inView,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, delay, ease }}
    whileHover={!comingSoon ? { y: -4, borderColor: '#A78BFA', boxShadow: '0 16px 40px rgba(124,58,237,0.12)' } : {}}
    className={span2 ? 'ai-card-span2' : ''}
    style={{
      backgroundColor: '#FFFFFF',
      border: '1.5px solid #E9E4FF',
      borderRadius: '20px',
      padding: '32px',
      position: 'relative',
      opacity: comingSoon ? 0.8 : 1,
      transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
    }}
  >
    {badge && (
      <span style={{
        position: 'absolute', top: '20px', right: '20px',
        fontSize: '11px', fontWeight: 700, letterSpacing: '0.03em',
        color: badgeColor === 'gold' ? '#92400E' : '#FFFFFF',
        backgroundColor: badgeColor === 'gold' ? '#FCD116' : '#7C3AED',
        borderRadius: '999px', padding: '4px 12px',
      }}>
        {badge}
      </span>
    )}

    {/* Icon */}
    <motion.div
      animate={{ rotate: [0, 3, -3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        width: '52px', height: '52px', borderRadius: '14px',
        background: comingSoon ? '#F3F4F6' : 'linear-gradient(135deg, #7C3AED, #1B7A3E)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px', color: comingSoon ? '#9CA3AF' : 'white',
        boxShadow: comingSoon ? 'none' : '0 6px 16px rgba(124,58,237,0.25)',
      }}
    >
      {icon}
    </motion.div>

    <h3 style={{ fontSize: '20px', fontWeight: 700, color: comingSoon ? '#9CA3AF' : '#0F1B14', marginBottom: '12px', letterSpacing: '-0.01em' }}>
      {title}
    </h3>
    <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: 1.65, marginBottom: '20px' }}>
      {description}
    </p>

    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {bullets.map(b => (
        <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '14px', color: comingSoon ? '#9CA3AF' : '#4B5563', lineHeight: 1.5 }}>
          <CheckCircle size={14} style={{ color: comingSoon ? '#D1D5DB' : '#1B7A3E', flexShrink: 0, marginTop: '3px' }} />
          {b}
        </li>
      ))}
    </ul>

    <div style={{
      background: comingSoon ? '#F9FAFB' : 'linear-gradient(135deg, #F5F3FF, #F0FDF4)',
      border: `1px solid ${comingSoon ? '#F3F4F6' : '#DDD6FE'}`,
      borderRadius: '10px', padding: '12px 16px',
      fontSize: '14px', fontWeight: 600,
      color: comingSoon ? '#9CA3AF' : '#7C3AED',
    }}>
      {promise}
    </div>
  </motion.div>
);

const AI_CARDS = [
  {
    icon: <Sparkles size={22} />,
    title: 'IA Anti-Gaspillage',
    badge: 'Notre pépite',
    badgeColor: 'gold',
    description: "L'IA scanne en permanence votre stock et détecte 4 types d'argent perdu : médicaments qui périment bientôt, zombies (stocks dormants), surstocks dangereux et ruptures imminentes.",
    bullets: [
      'Score de rotation par produit (0 à 100)',
      'Alertes péremption automatiques (4j, 30j, 90j)',
      'Détection des zombies (immobilisation > 90 jours)',
      'Recommandations chiffrées en FCFA',
      'Actions concrètes (promo, déstockage, retour fournisseur)',
    ],
    promise: '💰 Récupère en moyenne 425 000 FCFA dès le 1er mois*',
    span2: true,
  },
  {
    icon: <Camera size={22} />,
    title: 'IA OCR Laborex',
    description: 'Photographiez n\'importe quelle facture Laborex, Sodipharm ou Coopharma. L\'IA extrait automatiquement chaque ligne en 10 secondes.',
    bullets: [
      'Extraction CIP, quantités, prix, lots',
      'Détection automatique des péremptions',
      'Précision >98% sur factures standards',
      'Stock mis à jour en temps réel',
    ],
    promise: '⚡ 10 secondes au lieu de 2 heures',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'IA Prédictions',
    description: "L'IA analyse vos ventes passées, les saisons, les tendances pour prédire ce que vous allez vendre dans les 7-30 prochains jours.",
    bullets: [
      'Prédictions de demande par produit',
      'Suggestions de commandes optimales',
      'Évite ruptures et surstocks',
      'Détecte les pics saisonniers',
    ],
    promise: '🎯 -40% de ruptures, -25% de surstocks*',
  },
  {
    icon: <BarChart2 size={22} />,
    title: 'IA Analyse Bilans',
    description: "L'IA scrute les performances de votre équipe, détecte les tendances cachées et compare aux benchmarks du marché.",
    bullets: [
      'KPIs individuels par employé',
      "Détection des heures les plus productives",
      'Identification des produits stars',
      "Recommandations d'optimisation",
    ],
    promise: '📈 +30% de visibilité sur votre équipe*',
  },
  {
    icon: <MessageCircle size={22} />,
    title: 'IA Assistant',
    badge: 'Bientôt disponible',
    comingSoon: true,
    description: 'Posez vos questions à l\'IA en français ou wolof. Recevez des réponses instantanées sur vos données. Comme ChatGPT, mais pour votre pharmacie.',
    bullets: [
      '"Combien j\'ai vendu de DOLIPRANE cette semaine ?"',
      '"Quels sont mes 5 produits les plus rentables ?"',
      '"Quel employé a généré le plus de CA en mai ?"',
    ],
    promise: '🚀 Disponible Q3 2026',
  },
];

const AISection: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      id="ia-section"
      style={{ backgroundColor: '#F5F3FF', padding: '120px 28px' }}
      className="ai-section-pad"
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7C3AED', marginBottom: '14px' }}>
            INTELLIGENCE ARTIFICIELLE
          </p>
          <h2 style={{
            fontSize: 'clamp(28px, 4.5vw, 52px)',
            fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.01em',
            margin: '0 auto', maxWidth: '700px',
          }}>
            <span style={{ color: '#0F1B14' }}>5 intelligences artificielles.</span>
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #7C3AED, #1B7A3E)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Une seule plateforme.
            </span>
          </h2>
          <p style={{ marginTop: '20px', fontSize: '20px', color: '#4B5563', maxWidth: '680px', margin: '20px auto 0', lineHeight: 1.6 }}>
            Là où vos concurrents utilisent encore Excel, PharmaStock met 5 assistants IA au travail dans votre pharmacie.{' '}
            <strong style={{ color: '#0F1B14' }}>24h/24, 7j/7. Sans pause.</strong>
          </p>
        </motion.div>

        {/* Cards grid */}
        <div ref={ref} className="ai-grid">
          {AI_CARDS.map((card, i) => (
            <AICard
              key={card.title}
              {...card}
              delay={0.05 + i * 0.1}
              inView={inView}
            />
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6, ease }}
          style={{ marginTop: '80px', textAlign: 'center' }}
        >
          <p style={{ fontSize: '18px', color: '#4B5563', maxWidth: '680px', margin: '0 auto 8px', lineHeight: 1.65 }}>
            Toutes ces IA travaillent en arrière-plan. Vous ne voyez que les recommandations qui comptent.{' '}
            <strong style={{ color: '#0F1B14' }}>Pas besoin d'être expert.</strong>
          </p>
          <p style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '16px' }}>
            * Estimations basées sur les données du marché pharmaceutique sénégalais. Les résultats réels varient selon le profil.
          </p>
        </motion.div>
      </div>

      <style>{`
        .ai-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .ai-card-span2 { grid-column: span 2; }
        @media (max-width: 860px) {
          .ai-grid { grid-template-columns: 1fr; }
          .ai-card-span2 { grid-column: span 1; }
        }
        @media (max-width: 600px) {
          .ai-section-pad { padding: 72px 20px !important; }
        }
      `}</style>
    </section>
  );
};

export default AISection;
