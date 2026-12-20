import React from 'react';

export const CardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 3.75h13.5A2.25 2.25 0 0121 6v12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V6a2.25 2.25 0 012.25-2.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5V6m0 12v-1.5m6.364-7.864l-1.06 1.06M6.697 17.303l-1.06-1.06m0-9.182l1.06 1.06m9.182 9.182l1.06-1.06M19.5 12h-1.5M6 12H4.5" />
  </svg>
);
