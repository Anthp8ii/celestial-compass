import React from 'react';

export const CompassIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h2.25m13.5 0H21" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m17.657 6.343-1.591 1.591M6.343 17.657l-1.591 1.591m12.728-1.591L16.066 14.5m-8.132-8.132L6.343 6.343" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.25 9.75-2.25 4.5-2.25-4.5 2.25-4.5 2.25 4.5z" />
  </svg>
);