import React from 'react';
import { StatCard } from '@/components/ui/StatCard';
import { globalStats } from '@/lib/data';

export function StatStrip() {
  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
          <div>
            <h2 className="font-sans font-semibold uppercase tracking-widest text-sm text-[var(--color-brand)] mb-2">
              Institute Impact
            </h2>
            <p className="font-serif text-2xl md:text-3xl font-medium text-foreground max-w-xl leading-tight">
              A decade of translating raw data into structural policy improvements.
            </p>
          </div>
        </div>

        {/* Scrollable on mobile, grid on desktop */}
        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 snap-x md:snap-none hide-scrollbar">
          {globalStats.map((stat, i) => (
            <div key={stat.label} className="min-w-[200px] md:min-w-0 snap-start">
              <StatCard 
                label={stat.label} 
                value={stat.value} 
                suffix={stat.label.includes('Communities') || stat.label.includes('Citations') ? '+' : ''}
                className="h-full bg-card/50"
              />
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
