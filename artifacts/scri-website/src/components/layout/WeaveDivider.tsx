import React from 'react';
import { domains } from '@/lib/domain-config';

interface WeaveDividerProps {
  className?: string;
}

export function WeaveDivider({ className = '' }: WeaveDividerProps) {
  const domainColors = Object.values(domains).map(d => d.color);
  
  return (
    <div className={`w-full overflow-hidden h-3 opacity-60 ${className}`}>
      <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 12">
        <path d="M0,6 C150,0 300,12 500,6 C700,0 850,12 1000,6" fill="none" stroke={domainColors[0]} strokeWidth="1.5" />
        <path d="M0,6 C150,12 300,0 500,6 C700,12 850,0 1000,6" fill="none" stroke={domainColors[1]} strokeWidth="1.5" />
        <path d="M0,3 C200,-3 350,15 500,6 C650,-3 800,15 1000,6" fill="none" stroke={domainColors[2]} strokeWidth="1.5" />
        <path d="M0,9 C200,15 350,-3 500,6 C650,15 800,-3 1000,6" fill="none" stroke={domainColors[3]} strokeWidth="1.5" />
      </svg>
    </div>
  );
}
