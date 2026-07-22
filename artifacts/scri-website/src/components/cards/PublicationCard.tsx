import React from 'react';
import { Link } from 'wouter';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { domains } from '@/lib/domain-config';

interface PublicationCardProps {
  publication: {
    id: string;
    title: string;
    domain: string;
    domainSecondary?: string;
    year: number;
    methodology: string;
    abstract: string;
    authors: string[];
  };
  className?: string;
}

export function PublicationCard({ publication, className = '' }: PublicationCardProps) {
  const config = domains[publication.domain];

  return (
    <Link 
      href={`/research/${publication.id}`}
      className={`group block bg-card rounded-[20px] p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex gap-2">
          <DomainIconBadge domain={publication.domain} size="sm" />
          {publication.domainSecondary && (
            <DomainIconBadge domain={publication.domainSecondary} size="sm" />
          )}
        </div>
        <div className="text-right">
          <span className="inline-block bg-muted px-3 py-1 rounded-full text-xs font-mono font-medium">
            {publication.year}
          </span>
        </div>
      </div>
      
      <h3 className="font-serif text-xl md:text-2xl font-medium text-foreground mb-4 group-hover:text-[var(--color-brand)] transition-colors line-clamp-2">
        {publication.title}
      </h3>
      
      <p className="font-sans text-muted-foreground text-sm mb-6 line-clamp-3">
        {publication.abstract}
      </p>
      
      <div className="flex flex-wrap gap-y-4 justify-between items-end border-t border-border pt-4 mt-auto">
        <div className="flex flex-col gap-1">
          <span className="font-sans text-xs text-muted-foreground uppercase tracking-wider">Methodology</span>
          <span className="font-mono text-sm font-medium">{publication.methodology}</span>
        </div>
        
        <div className="flex flex-col gap-1 text-right">
          <span className="font-sans text-xs text-muted-foreground uppercase tracking-wider">Authors</span>
          <span className="font-sans text-sm font-medium">{publication.authors.join(', ')}</span>
        </div>
      </div>
    </Link>
  );
}
