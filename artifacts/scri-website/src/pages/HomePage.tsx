import React from 'react';
import { HeroNetwork } from '@/components/home/HeroNetwork';
import { StatStrip } from '@/components/home/StatStrip';
import { DomainCards } from '@/components/home/DomainCards';
import { FeaturedInsights } from '@/components/home/FeaturedInsights';
import { WeaveDivider } from '@/components/layout/WeaveDivider';
import { CanadaMap } from '@/components/interactive/CanadaMap';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroNetwork />
      <StatStrip />
      <WeaveDivider />
      <DomainCards />
      <WeaveDivider />
      
      <section className="py-20 md:py-32 bg-background relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-16">
            <h2 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-4">
              Geospatial Analysis
            </h2>
            <p className="font-serif text-3xl md:text-5xl font-medium text-foreground leading-[1.1] mb-6">
              The national picture, down to the regional truth.
            </p>
            <p className="font-sans text-lg text-muted-foreground leading-relaxed">
              Our open data repository correlates thousands of provincial and territorial metrics to reveal structural disparities across Canada.
            </p>
          </div>
          
          <CanadaMap />
          
          <div className="mt-12 text-center">
            <Link 
              href="/data" 
              className="inline-block bg-[var(--color-brand)] text-white font-sans font-medium px-8 py-4 rounded-full hover:bg-[var(--color-brand)]/90 transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
            >
              Enter Data Explorer Hub
            </Link>
          </div>
        </div>
      </section>

      <FeaturedInsights />
    </motion.div>
  );
}
