import React from 'react';
import { Link } from 'wouter';
import { domains } from '@/lib/domain-config';

interface InsightCardProps {
  insight: {
    slug: string;
    title: string;
    domain: string;
    date: string;
    author: string;
    excerpt: string;
  };
  className?: string;
}

export function InsightCard({ insight, className = '' }: InsightCardProps) {
  const config = domains[insight.domain];
  
  // Format date nicely
  const formattedDate = new Date(insight.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <Link 
      href={`/insights/${insight.slug}`}
      className={`group flex flex-col bg-card rounded-[20px] p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden relative ${className}`}
    >
      {/* Decorative top border matching domain color */}
      <div 
        className="absolute top-0 left-0 right-0 h-1" 
        style={{ backgroundColor: config.color }} 
      />
      
      <div className="flex items-center gap-3 mb-4 mt-2">
        <span 
          className="font-sans text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-[8px]"
          style={{ backgroundColor: `${config.color}15`, color: config.color }}
        >
          {config.name}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {formattedDate}
        </span>
      </div>
      
      <h3 className="font-serif text-xl font-medium text-foreground mb-3 group-hover:text-[var(--color-brand)] transition-colors">
        {insight.title}
      </h3>
      
      <p className="font-sans text-muted-foreground text-sm mb-6 flex-grow">
        {insight.excerpt}
      </p>
      
      <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
        <span className="font-sans text-sm font-medium">{insight.author}</span>
        <span 
          className="font-sans text-sm font-medium transition-transform group-hover:translate-x-1"
          style={{ color: config.color }}
        >
          Read insight →
        </span>
      </div>
    </Link>
  );
}
