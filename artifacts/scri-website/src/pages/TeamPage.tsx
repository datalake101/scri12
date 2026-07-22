import React from 'react';
import { motion } from 'framer-motion';
import { team } from '@/lib/data';
import { TeamProfileCard } from '@/components/cards/TeamProfileCard';

export default function TeamPage() {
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
            Our Researchers
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            A multidisciplinary team of sociologists, epidemiologists, statisticians, and data scientists dedicated to methodological rigor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {team.map((profile, i) => (
            <TeamProfileCard key={i} profile={profile} />
          ))}
        </div>

        <div className="mt-24 bg-card rounded-[32px] p-8 md:p-16 text-center border border-border/50">
          <h2 className="font-serif text-3xl font-medium text-foreground mb-6">Join the Institute</h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            We are always looking for rigorous quantitative researchers who share our commitment to understanding the structural realities of Canada.
          </p>
          <a 
            href="mailto:careers@scri.ca" 
            className="inline-block bg-[var(--color-brand)] text-white font-sans font-medium px-8 py-3 rounded-full hover:bg-[var(--color-brand)]/90 transition-all shadow-sm"
          >
            View Open Positions
          </a>
        </div>
      </div>
    </motion.div>
  );
}
