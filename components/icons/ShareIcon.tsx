import React from 'react';

export const ShareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.195.025.39.042.586.042h4.414c.196 0 .39-.017.586-.042m-5.586 0a2.251 2.251 0 0 1 2.25-2.25H15m-2.25-2.25a2.25 2.25 0 0 0-2.25-2.25H9.75m4.5 4.5a2.25 2.25 0 0 1 2.25 2.25v.75m3-3a2.25 2.25 0 0 0-2.25-2.25H9.75m9.75 4.5c0 1.24-.934 2.25-2.09 2.25A2.25 2.25 0 0 1 15 15.75v-1.5m3 0a2.25 2.25 0 0 0-2.25-2.25H9.75" 
    />
  </svg>
);
