import React from 'react';

export const WaveDivider: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 1440 72"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`bf-wave-divider ${flip ? 'bf-wave-divider--flip' : ''} ${className}`}
  >
    <path
      d="M0 36C240 6 480 6 720 36C960 66 1200 66 1440 36"
      stroke="#5F88A8"
      strokeOpacity="0.22"
      strokeWidth="1.2"
    />
    <path
      d="M0 44C260 16 520 16 760 44C1000 72 1220 68 1440 42"
      stroke="#C8A26A"
      strokeOpacity="0.28"
      strokeWidth="1"
    />
  </svg>
);

export const BotanicalSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 160"
    fill="none"
    aria-hidden="true"
    className={`bf-botanical-sprig ${className}`}
  >
    <path
      d="M58 152C56 112 62 66 78 14"
      stroke="#5F88A8"
      strokeOpacity="0.34"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M61 116C40 112 24 98 20 82C38 82 54 94 61 116Z"
      stroke="#5F88A8"
      strokeOpacity="0.32"
      strokeWidth="1.15"
      fill="#5F88A8"
      fillOpacity="0.05"
    />
    <path
      d="M65 86C86 80 102 66 108 48C90 50 74 64 65 86Z"
      stroke="#C8A26A"
      strokeOpacity="0.45"
      strokeWidth="1.15"
      fill="#C8A26A"
      fillOpacity="0.06"
    />
    <path
      d="M69 54C52 48 40 36 38 22C52 24 64 36 69 54Z"
      stroke="#5F88A8"
      strokeOpacity="0.28"
      strokeWidth="1.1"
    />
    <circle cx="78" cy="14" r="2.5" fill="#C8A26A" fillOpacity="0.55" />
  </svg>
);

export const ButterflyEmblem: React.FC<{ size?: number; className?: string }> = ({
  size = 20,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M14 13.5C11.2 6.8 4.4 5.5 3 9.8C2 12.8 6.4 16.5 14 15.8C21.6 16.5 26 12.8 25 9.8C23.6 5.5 16.8 6.8 14 13.5Z"
      stroke="#C8A26A"
      strokeWidth="1.25"
      fill="#C8A26A"
      fillOpacity="0.14"
      strokeLinejoin="round"
    />
    <path
      d="M14 15.8C10.8 16.4 7.4 19.2 8.2 21.8C9 24 12.5 22.8 14 18.8C15.5 22.8 19 24 19.8 21.8C20.6 19.2 17.2 16.4 14 15.8Z"
      stroke="#5F88A8"
      strokeWidth="1.15"
      fill="#5F88A8"
      fillOpacity="0.08"
      strokeLinejoin="round"
    />
    <path d="M14 8V21.5" stroke="#1F4E79" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

export const InstagramIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);
