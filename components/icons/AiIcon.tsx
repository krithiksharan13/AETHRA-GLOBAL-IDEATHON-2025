
import React from 'react';

export const AiIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-8 h-8 ${className}`} viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M8 16a4 4 0 1 0 8 0h-8z"></path>
    <path d="M12 12v-6"></path>
    <path d="M8.5 8.5l-1 -1"></path>
    <path d="M15.5 8.5l1 -1"></path>
    <path d="M12 2v2"></path>
    <path d="M4 8h2"></path>
    <path d="M18 8h2"></path>
  </svg>
);
