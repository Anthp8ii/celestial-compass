import React from 'react';

export const QuestsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25L18 15V9.75l-2.25-2.25L13.5 9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 9.75L8.25 12l2.25-2.25" />
  </svg>
);