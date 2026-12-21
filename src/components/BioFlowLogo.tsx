import React from 'react';

interface BioFlowLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'default' | 'light';
}

/**
 * Marca visual inspirada no Manual Resumido da BIO FLOW®:
 * - Círculo: integralidade e continuidade
 * - Folhas: vida, regeneração e crescimento
 * - Borboleta: transformação
 * - Ondas: fluxo, movimento e equilíbrio
 *
 * Nota: quando o arquivo vetorial oficial definitivo da clínica chegar,
 * basta substituir o SVG deste componente único para atualizar todo o ecossistema.
 */
export const BioFlowLogo: React.FC<BioFlowLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  tone = 'default',
}) => {
  const iconDimensions = size === 'sm' ? 38 : size === 'lg' ? 56 : 44;
  const primaryStroke = tone === 'light' ? '#F7F4EE' : '#5F88A8';
  const deepStroke = tone === 'light' ? '#FFFFFF' : '#1F4E79';
  const goldStroke = '#C8A26A';

  const mark = (
    <svg
      width={iconDimensions}
      height={iconDimensions}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="bf-logo-mark"
    >
      {/* Círculo contínuo de integralidade */}
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke={primaryStroke}
        strokeWidth="1.35"
        strokeDasharray="148 16"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Ondas orgânicas de fluxo e equilíbrio */}
      <path
        d="M15 43.5C20.5 40.5 26 40.5 32 43.5C38 46.5 43.5 46.5 49 43.5"
        stroke={primaryStroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M19.5 48C24 46 28 46 32 48C36 50 40 50 44.5 48"
        stroke={goldStroke}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Folhas de vida e regeneração */}
      <path
        d="M32 38C25.5 36 21 30.5 21 24C27 24 31.5 28.5 32 35.2"
        stroke={primaryStroke}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 38C38.5 36 43 30.5 43 24C37 24 32.5 28.5 32 35.2"
        stroke={primaryStroke}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Borboleta delicada de transformação */}
      <path
        d="M32 23.5C29.4 17.4 23.2 15.8 21.6 19.8C20.6 22.3 24.8 25.6 32 25.1C39.2 25.6 43.4 22.3 42.4 19.8C40.8 15.8 34.6 17.4 32 23.5Z"
        fill={goldStroke}
        fillOpacity="0.2"
        stroke={goldStroke}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Eixo central de equilíbrio */}
      <path
        d="M32 16.5V38"
        stroke={deepStroke}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );

  if (variant === 'mark') {
    return mark;
  }

  return (
    <span className={`bf-logo bf-logo--${variant} bf-logo--${size} bf-logo--${tone}`}>
      {mark}
      <span className="bf-logo-text">
        <span className="bf-logo-wordmark">
          BIO FLOW<sup className="bf-logo-reg">®</sup>
        </span>
        <span className="bf-logo-sub">Reabilitação e Saúde Integrativa</span>
      </span>
    </span>
  );
};
