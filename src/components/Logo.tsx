import React from 'react';

type LogoVariant = 'full' | 'compact' | 'icon' | 'mono-white';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: LogoVariant;
  /** Override rendered width in px */
  width?: number;
}

/**
 * All variants use a fixed viewBox so the SVG scales cleanly at any size.
 * The icon+wordmark layout is:
 *   - Icon box: x=0, y=0, w=100, h=100  (inside a 340×100 canvas)
 *   - Text starts at x=116, baseline y=62
 * ViewBox is intentionally wide (340px) so "PharmaStock" never clips.
 */

const Logo: React.FC<LogoProps> = ({ size = 'md', variant = 'compact', width }) => {
  const mono = variant === 'mono-white';

  const iconFill   = mono ? 'rgba(255,255,255,0.15)' : '#1B7A3E';
  const iconStroke = mono ? 'rgba(255,255,255,0.3)'  : 'none';
  const textPrimary  = mono ? '#FFFFFF' : '#0F1B14';
  const textAccent   = mono ? 'rgba(255,255,255,0.75)' : '#1B7A3E';
  const taglineColor = mono ? 'rgba(255,255,255,0.5)'  : '#9CA3AF';

  const defaultWidth: Record<'sm' | 'md' | 'lg', number> = { sm: 148, md: 190, lg: 252 };
  const renderedWidth = width ?? defaultWidth[size];

  /* ── icon only ── */
  if (variant === 'icon') {
    return (
      <svg
        width={renderedWidth} height={renderedWidth}
        viewBox="0 0 100 100" fill="none"
        aria-label="PharmaStock"
        style={{ display: 'block', maxWidth: '100%', flexShrink: 0 }}
      >
        <rect x="8" y="8" width="84" height="84" rx="18" fill="#1B7A3E" />
        <rect x="43" y="22" width="14" height="56" fill="white" />
        <rect x="22" y="43" width="56" height="14" fill="white" />
        <path d="M50 30 C65 40,35 50,50 60 C65 70,35 75,50 85"
              stroke="#FCD116" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  /* ── full (icon + wordmark + tagline) ── */
  if (variant === 'full') {
    // canvas: 380 wide × 140 tall
    const W = 380; const H = 140;
    return (
      <svg
        width={renderedWidth} height={Math.round(renderedWidth * H / W)}
        viewBox={`0 0 ${W} ${H}`} fill="none"
        aria-label="PharmaStock"
        style={{ display: 'block', maxWidth: '100%', flexShrink: 0 }}
      >
        {/* icon box */}
        <rect x="0" y="10" width="84" height="84" rx="16"
              fill={iconFill} stroke={iconStroke} strokeWidth="1.5" />
        <rect x="33" y="22" width="14" height="56" fill="white" />
        <rect x="12" y="43" width="56" height="14" fill="white" />
        <path d="M40 30 C55 40,25 50,40 60 C55 70,25 75,40 85"
              stroke="#FCD116" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* wordmark */}
        <text x="100" y="62"
              fontFamily="Inter, Arial, sans-serif"
              fontSize="32" fontWeight="700" letterSpacing="-0.5">
          <tspan fill={textPrimary}>Pharma</tspan>
          <tspan fill={textAccent}>Stock</tspan>
        </text>
        {/* tagline */}
        <text x="100" y="94"
              fontFamily="Inter, Arial, sans-serif"
              fontSize="13.5" fontWeight="400" fill={taglineColor}>
          L'IA au service de votre pharmacie
        </text>
      </svg>
    );
  }

  /* ── compact + mono-white (icon + wordmark, no tagline) ── */
  // canvas: 340 wide × 100 tall  — extra 40px right margin so text never clips
  const W = 340; const H = 100;
  return (
    <svg
      width={renderedWidth} height={Math.round(renderedWidth * H / W)}
      viewBox={`0 0 ${W} ${H}`} fill="none"
      aria-label="PharmaStock"
      style={{ display: 'block', maxWidth: '100%', flexShrink: 0 }}
    >
      {/* icon box */}
      <rect x="0" y="4" width="84" height="84" rx="16"
            fill={iconFill} stroke={iconStroke} strokeWidth="1.5" />
      <rect x="33" y="16" width="14" height="56" fill="white" />
      <rect x="12" y="37" width="56" height="14" fill="white" />
      <path d="M40 24 C55 34,25 46,40 56 C55 66,25 71,40 81"
            stroke="#FCD116" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* wordmark */}
      <text x="100" y="58"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="30" fontWeight="700" letterSpacing="-0.5">
        <tspan fill={textPrimary}>Pharma</tspan>
        <tspan fill={textAccent}>Stock</tspan>
      </text>
    </svg>
  );
};

export default Logo;
