import React from 'react';

interface LuminaireIllustrationProps {
  variant: 'ring' | 'monolith';
  title: string;
}

export const LuminaireIllustration: React.FC<LuminaireIllustrationProps> = ({ variant, title }) => {
  if (variant === 'ring') {
    return (
      <div
        role="img"
        aria-label={`${title} architectural elevation diagram`}
        className="relative w-full h-full bg-[#181613] flex flex-col items-center justify-center p-8 overflow-hidden select-none"
      >
        <div
          className="absolute inset-0 opacity-35 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(201, 167, 110, 0.28), transparent 64%)',
          }}
        />
        <svg viewBox="0 0 320 240" className="w-full max-w-[260px] h-auto relative z-10">
          {/* Ceiling Canopy */}
          <line x1="60" y1="18" x2="260" y2="18" stroke="#C9A76E" strokeWidth="1.5" strokeOpacity="0.45" />
          <rect x="132" y="18" width="56" height="6" fill="#C9A76E" fillOpacity="0.85" />
          {/* Coaxial suspension wires */}
          <line x1="142" y1="24" x2="80" y2="92" stroke="#F8F6F1" strokeWidth="0.6" strokeOpacity="0.35" />
          <line x1="178" y1="24" x2="240" y2="92" stroke="#F8F6F1" strokeWidth="0.6" strokeOpacity="0.35" />
          <line x1="150" y1="24" x2="108" y2="132" stroke="#F8F6F1" strokeWidth="0.6" strokeOpacity="0.35" />
          <line x1="170" y1="24" x2="212" y2="132" stroke="#F8F6F1" strokeWidth="0.6" strokeOpacity="0.35" />
          <line x1="160" y1="24" x2="160" y2="166" stroke="#F8F6F1" strokeWidth="0.6" strokeOpacity="0.25" />

          {/* Concentric Illuminated Brass Rings */}
          <ellipse
            cx="160"
            cy="96"
            rx="105"
            ry="22"
            fill="none"
            stroke="#C9A76E"
            strokeWidth="3.5"
          />
          <ellipse
            cx="160"
            cy="96"
            rx="105"
            ry="22"
            fill="none"
            stroke="#F8F6F1"
            strokeWidth="0.8"
            strokeOpacity="0.7"
          />

          <ellipse
            cx="160"
            cy="134"
            rx="72"
            ry="16"
            fill="none"
            stroke="#C9A76E"
            strokeWidth="3"
          />
          <ellipse
            cx="160"
            cy="134"
            rx="72"
            ry="16"
            fill="none"
            stroke="#F8F6F1"
            strokeWidth="0.7"
            strokeOpacity="0.7"
          />

          <ellipse
            cx="160"
            cy="168"
            rx="42"
            ry="10"
            fill="none"
            stroke="#C9A76E"
            strokeWidth="2.5"
          />

          {/* Dimension Hairlines */}
          <line x1="55" y1="205" x2="265" y2="205" stroke="#F8F6F1" strokeWidth="0.5" strokeOpacity="0.3" />
          <line x1="55" y1="200" x2="55" y2="210" stroke="#F8F6F1" strokeWidth="0.5" strokeOpacity="0.3" />
          <line x1="265" y1="200" x2="265" y2="210" stroke="#F8F6F1" strokeWidth="0.5" strokeOpacity="0.3" />
          <text
            x="160"
            y="222"
            textAnchor="middle"
            fill="#C9A76E"
            fontSize="9"
            letterSpacing="2"
            fontFamily="DM Sans, sans-serif"
          >
            Ø 1600 / 1100 / 650 MM
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} architectural elevation diagram`}
      className="relative w-full h-full bg-[#181613] flex flex-col items-center justify-center p-8 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(201, 167, 110, 0.25), transparent 62%)',
        }}
      />
      <svg viewBox="0 0 320 240" className="w-full max-w-[260px] h-auto relative z-10">
        <line x1="80" y1="18" x2="240" y2="18" stroke="#C9A76E" strokeWidth="1.5" strokeOpacity="0.45" />
        <rect x="112" y="18" width="96" height="6" fill="#C9A76E" fillOpacity="0.85" />

        {/* Three Staggered Vertical Pendants */}
        {/* Left */}
        <line x1="128" y1="24" x2="128" y2="80" stroke="#F8F6F1" strokeWidth="0.7" strokeOpacity="0.45" />
        <rect x="122" y="80" width="12" height="58" rx="1" fill="none" stroke="#C9A76E" strokeWidth="1.4" />
        <line x1="128" y1="86" x2="128" y2="132" stroke="#F8F6F1" strokeWidth="2.2" strokeOpacity="0.85" />

        {/* Center */}
        <line x1="160" y1="24" x2="160" y2="104" stroke="#F8F6F1" strokeWidth="0.7" strokeOpacity="0.45" />
        <rect x="154" y="104" width="12" height="72" rx="1" fill="none" stroke="#C9A76E" strokeWidth="1.4" />
        <line x1="160" y1="110" x2="160" y2="170" stroke="#F8F6F1" strokeWidth="2.4" strokeOpacity="0.9" />

        {/* Right */}
        <line x1="192" y1="24" x2="192" y2="66" stroke="#F8F6F1" strokeWidth="0.7" strokeOpacity="0.45" />
        <rect x="186" y="66" width="12" height="52" rx="1" fill="none" stroke="#C9A76E" strokeWidth="1.4" />
        <line x1="192" y1="72" x2="192" y2="112" stroke="#F8F6F1" strokeWidth="2" strokeOpacity="0.85" />

        {/* Dimension Scale */}
        <line x1="90" y1="205" x2="230" y2="205" stroke="#F8F6F1" strokeWidth="0.5" strokeOpacity="0.3" />
        <text
          x="160"
          y="222"
          textAnchor="middle"
          fill="#C9A76E"
          fontSize="9"
          letterSpacing="2"
          fontFamily="DM Sans, sans-serif"
        >
          2100 MM STAGGERED DROP
        </text>
      </svg>
    </div>
  );
};
