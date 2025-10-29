
import React from 'react';

export const EarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${className}`} viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M6 10a7 7 0 1 1 13 3.6a10 10 0 0 1 -2 2a3 3 0 0 0 -2 3a4 4 0 0 1 -6.8 2.3"></path>
    <path d="M11 10a3 3 0 1 1 5.8 1.5"></path>
  </svg>
);
