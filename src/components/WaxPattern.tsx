import React from 'react';

type Props = {
  className?: string;
  color?: string;
  opacity?: number;
  id?: string;
};

const WaxPattern: React.FC<Props> = ({
  className = '',
  color = '#065F46',
  opacity = 0.05,
  id = 'wax-pattern',
}) => {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} patternUnits="userSpaceOnUse" width="60" height="60">
          <path
            d="M30 4 L56 30 L30 56 L4 30 Z"
            stroke={color}
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M30 16 L44 30 L30 44 L16 30 Z"
            stroke={color}
            strokeWidth="0.8"
            fill="none"
          />
          <circle cx="30" cy="30" r="1.5" fill={color} />
          <path
            d="M0 30 L4 30 M56 30 L60 30 M30 0 L30 4 M30 56 L30 60"
            stroke={color}
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

export default WaxPattern;
