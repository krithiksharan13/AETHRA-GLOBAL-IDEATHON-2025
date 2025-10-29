
import React from 'react';

export const WheelchairIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${className}`} viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <circle cx="8" cy="16" r="5" stroke="currentColor" fill="none"></circle>
    <circle cx="19" cy="19" r="2" stroke="currentColor" fill="none"></circle>
    <path d="M19 17a3 3 0 0 0 -3 -3h-3.4" stroke="currentColor" fill="none"></path>
    <path d="M3 3h1a2 2 0 0 1 2 2v6" stroke="currentColor" fill="none"></path>
    <path d="M6 8h11" stroke="currentColor" fill="none"></path>
    <path d="M15 8a2 2 0 1 1 4 0c0 .591 -.238 1.132 -.638 1.533" stroke="currentColor" fill="none"></path>
  </svg>
);
