import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { publications } from '@/lib/data';
import { PublicationCard } from '@/components/cards/PublicationCard';
import { domains } from '@/lib/domain-config';

export default function ResearchPage() {
  const [filter, setFilter] = useState<string>('all');
  
  const filteredPubs = filter === 'all' 
    ? publications 
    : publications.filter(p => p.domain === filter || p.domainSecondary === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mb-12">
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Research Library
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            A comprehensive archive of peer-reviewed studies, methodological frameworks, and whitepapers published by SCRI researchers and our academic partners.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-border pb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-full font-sans text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-foreground text-background shadow-sm' 
                : 'bg-card hover:bg-muted text-foreground border border-border'
            }`}
          >
            All Publications
          </button>
          {Object.values(domains).map(domain => (
            <button
              key={domain.name}
              onClick={() => setFilter(domain.name.toLowerCase())}
              className={`px-5 py-2.5 rounded-full font-sans text-sm font-medium transition-colors`}
              style={{
                backgroundColor: filter === domain.name.toLowerCase() ? domain.color : 'hsl(var(--card))',
                color: filter === domain.name.toLowerCase() ? '#fff' : 'hsl(var(--foreground))',
                border: filter === domain.name.toLowerCase() ? 'none' : '1px solid hsl(var(--border))'
              }}
            >
              {domain.name}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredPubs.map(pub => (
            <PublicationCard key={pub.id} publication={pub} />
          ))}
          {filteredPubs.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground font-sans">
              No publications found for this filter.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
