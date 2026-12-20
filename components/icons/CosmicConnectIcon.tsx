import React from 'react';

export const CosmicConnectIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Crystal Orb */}
    <circle cx="12" cy="12" r="7.5" />
    
    {/* Stand */}
    <path d="M12 20v2" />
    <path d="M9 22h6" />
    <path d="M10 20a2 2 0 004 0" />

    {/* Reflection inside orb */}
    <path d="M9.5 9a2.5 2.5 0 015 0" />
  </svg>
);
