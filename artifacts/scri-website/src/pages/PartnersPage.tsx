import React from 'react';
import { motion } from 'framer-motion';

export default function PartnersPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Funding & Partners
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            Our independence is guaranteed by a diversified funding model comprising federal research grants, academic endowments, and independent philanthropic foundations.
          </p>
        </div>

        <div className="mb-24">
          <h2 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-8">
            Core Academic Partners
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="bg-card h-32 rounded-[20px] border border-border flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <span className="font-serif font-medium text-lg">University {i}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-border pt-16">
          <div>
            <h2 className="font-serif text-3xl font-medium text-foreground mb-6">Funding Philosophy</h2>
            <div className="prose prose-lg dark:prose-invert font-sans text-muted-foreground">
              <p>
                SCRI maintains strict editorial and methodological independence from all funding sources. No funder is permitted preview access to our data, nor do they possess veto rights over our publications.
              </p>
              <p>
                To maintain this independence, we cap private philanthropic contributions at 15% of our annual operating budget, relying primarily on competitive federal research grants.
              </p>
            </div>
          </div>
          <div className="bg-muted/30 p-8 rounded-[32px]">
            <h3 className="font-sans font-medium text-lg mb-6">2023 Funding Breakdown</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between font-sans text-sm mb-1">
                  <span>Federal Tri-Agency Grants</span>
                  <span className="font-mono">62%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-[var(--color-brand)] h-2 rounded-full" style={{ width: '62%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-sans text-sm mb-1">
                  <span>Academic Endowment Support</span>
                  <span className="font-mono">23%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-[var(--color-brand)] h-2 rounded-full" style={{ width: '23%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-sans text-sm mb-1">
                  <span>Independent Philanthropy</span>
                  <span className="font-mono">15%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-[var(--color-brand)] h-2 rounded-full" style={{ width: '15%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
