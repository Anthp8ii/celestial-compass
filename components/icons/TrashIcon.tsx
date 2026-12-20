import React from 'react';

export const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75v.01M12 12v.01M12 14.25v.01" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.75a7.5 7.5 0 0115 0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 9.75c0 4.142-3.358 7.5-7.5 7.5s-7.5-3.358-7.5-7.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.75a7.5 7.5 0 0015 0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 9.75c0-4.142-3.358-7.5-7.5-7.5s-7.5 3.358-7.5 7.5" />
  </svg>
);
