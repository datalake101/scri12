import React from 'react';
import { motion } from 'framer-motion';
import { insights } from '@/lib/data';
import { InsightCard } from '@/components/cards/InsightCard';

export default function InsightsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Insights
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            Perspectives, methodological debates, and narrative interpretations of our data from the SCRI research team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {insights.map(insight => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
