import React from 'react';
import { domains, DomainName } from '@/lib/domain-config';

interface DomainIconBadgeProps {
  domain: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function DomainIconBadge({ domain, className = '', size = 'md' }: DomainIconBadgeProps) {
  const config = domains[domain.toLowerCase()];
  
  if (!config) return null;
  
  const Icon = config.icon;
  
  const sizeClasses = {
    sm: 'w-8 h-8 p-1.5 rounded-[8px]',
    md: 'w-12 h-12 p-2.5 rounded-[12px]',
    lg: 'w-16 h-16 p-3.5 rounded-[16px]'
  };

  return (
    <div 
      className={`flex items-center justify-center shrink-0 ${sizeClasses[size]} ${className}`}
      style={{
        backgroundColor: `${config.color}15`,
        color: config.color
      }}
    >
      <Icon className="w-full h-full" />
    </div>
  );
}
