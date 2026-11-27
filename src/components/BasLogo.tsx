import React from 'react';

interface BasLogoProps {
  className?: string;
  inverted?: boolean;
}

/**
 * Vector emblem faithfully modeled after the BAS — Balança Acessoria e Serviços, LDA
 * corporate mark: stylized balance scale forming the letters B, A, and S.
 */
export const BasLogo: React.FC<BasLogoProps> = ({ className = 'w-10 h-10', inverted = false }) => {
  const fill = inverted ? '#FFFFFF' : '#1447A6';
  const dotFill = inverted ? '#0B1B34' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top figure head */}
      <circle cx="60" cy="14" r="6.8" fill={fill} />

      {/* Outstretched balance beam arms + central torso */}
      <path
        d="M54 23.5C47 24.5 34 28.5 22.5 29.5C20.2 29.7 19.5 32.5 21.8 33.2C32 36 45 33.8 54.5 33.8L54.5 40L65.5 40L65.5 33.8C75 33.8 88 36 98.2 33.2C100.5 32.5 99.8 29.7 97.5 29.5C86 28.5 73 24.5 66 23.5C64 23.2 56 23.2 54 23.5Z"
        fill={fill}
      />

      {/* Subtle fulcrum pin dot at center chest */}
      <circle cx="60" cy="28.5" r="1.7" fill={dotFill} />

      {/* Left scale strings holding the B */}
      <path
        d="M27 33L18.5 54M27 33L35.5 54"
        stroke={fill}
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right scale strings holding the S */}
      <path
        d="M93 33L84.5 54M93 33L101.5 54"
        stroke={fill}
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central letter A forming the pillar & base feet */}
      <path
        d="M55.5 37L34.5 96.5H29.5V102H50.5V96.5H44.5L49.2 81.5H70.8L75.5 96.5H69.5V102H90.5V96.5H85.5L64.5 37H55.5ZM51.6 73.5L60 47.5L68.4 73.5H51.6Z"
        fill={fill}
      />

      {/* Serif letter B suspended on the left */}
      <text
        x="11"
        y="89"
        fill={fill}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="47"
      >
        B
      </text>

      {/* Serif letter S suspended on the right */}
      <text
        x="80"
        y="89"
        fill={fill}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="47"
      >
        S
      </text>
    </svg>
  );
};
