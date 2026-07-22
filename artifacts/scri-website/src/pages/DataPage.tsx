import React from 'react';
import { motion } from 'framer-motion';
import { CanadaMap } from '@/components/interactive/CanadaMap';
import { domains } from '@/lib/domain-config';

export default function DataPage() {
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
            Data Explorer Hub
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            Access our aggregated indices mapping the intersection of health, environment, agriculture, and societal structure across Canada's provinces and territories.
          </p>
        </div>

        <CanadaMap />

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-serif text-3xl font-medium mb-6">Data Methodology</h3>
            <p className="font-sans text-muted-foreground leading-relaxed mb-4">
              Our indices are composite scores (0-100) generated through multivariate regression of over 40 distinct socio-economic, environmental, and health indicators sourced from Statistics Canada, CIHI, Environment Canada, and our own proprietary longitudinal surveys.
            </p>
            <p className="font-sans text-muted-foreground leading-relaxed">
              A score of 50 represents the national median baseline for the period 2015-2018. All data is anonymized and aggregated at the provincial/territorial level to protect individual privacy while maintaining statistical significance for macro-policy analysis.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-[32px] border border-border">
            <h3 className="font-serif text-2xl font-medium mb-6">Open Data Access</h3>
            <p className="font-sans text-muted-foreground mb-8">
              We provide raw, anonymized datasets to accredited research institutions and policy makers upon request.
            </p>
            
            <div className="space-y-4">
              {Object.values(domains).map(domain => (
                <div key={domain.name} className="flex justify-between items-center p-4 bg-background rounded-[16px] border border-border/50 hover:border-border transition-colors">
                  <span className="font-sans font-medium text-foreground">{domain.name} Dataset (2024)</span>
                  <button className="font-sans text-sm font-medium text-[var(--color-brand)] hover:underline">
                    Request Access
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
