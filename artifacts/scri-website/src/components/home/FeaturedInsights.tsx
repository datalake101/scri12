import React from 'react';
import { Link } from 'wouter';
import { InsightCard } from '@/components/cards/InsightCard';
import { insights } from '@/lib/data';

export function FeaturedInsights() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-4">
              Latest Insights
            </h2>
            <p className="font-serif text-3xl md:text-5xl font-medium text-foreground leading-[1.1]">
              Translation of data into narrative.
            </p>
          </div>
          <Link 
            href="/insights"
            className="shrink-0 font-sans font-medium text-sm text-[var(--color-brand)] border-b border-[var(--color-brand)] pb-1 hover:opacity-80 transition-opacity"
          >
            View all insights →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {insights.slice(0, 3).map((insight) => (
            <InsightCard key={insight.slug} insight={insight} className="h-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
