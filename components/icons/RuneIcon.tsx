import React from 'react';

export const RuneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75l15 10.5m-15-10.5v10.5m15-10.5v10.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15" />
  </svg>
);