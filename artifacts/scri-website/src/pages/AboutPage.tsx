import React from 'react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Building Knowledge from Data.
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            The Social Capital and Research Institute of Canada (SCRI) is an independent, non-partisan research NGO dedicated to rigorous quantitative analysis of the social fabric.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div className="prose prose-lg dark:prose-invert font-sans text-muted-foreground">
            <h2 className="font-serif text-3xl font-medium text-foreground mb-6">Our Mission</h2>
            <p>
              We believe that effective national policy cannot be built on isolated data points. The health of a community is inextricably linked to its environmental stability, its agricultural output, and the density of its social networks.
            </p>
            <p>
              Our mission is to map these intersections—translating complex, multi-domain data into clear, actionable evidence for policymakers, community leaders, and the public.
            </p>
          </div>
          <div className="bg-card p-10 rounded-[32px] border border-border shadow-sm">
            <h2 className="font-serif text-2xl font-medium text-foreground mb-6">Methodological Philosophy</h2>
            <ul className="space-y-6">
              <li className="flex flex-col gap-2">
                <span className="font-sans font-semibold uppercase tracking-wider text-xs text-[var(--color-brand)]">01. Independence</span>
                <span className="font-sans text-foreground">Our research agenda is driven by data deficits, not political cycles or donor interests.</span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="font-sans font-semibold uppercase tracking-wider text-xs text-[var(--color-brand)]">02. Rigor</span>
                <span className="font-sans text-foreground">Every published insight is backed by transparent, peer-reviewable statistical modeling.</span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="font-sans font-semibold uppercase tracking-wider text-xs text-[var(--color-brand)]">03. Interconnectivity</span>
                <span className="font-sans text-foreground">We never study a variable in isolation. Context is the only path to truth.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-20">
          <h2 className="font-serif text-3xl font-medium text-foreground mb-12 text-center">Governance & Transparency</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-card rounded-[24px]">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 font-serif text-xl font-medium text-muted-foreground">1</div>
              <h3 className="font-sans font-medium text-lg mb-2">Registered Charity</h3>
              <p className="font-sans text-sm text-muted-foreground">Operating under CRA regulations with full financial transparency and annual independent audits.</p>
            </div>
            <div className="text-center p-8 bg-card rounded-[24px]">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 font-serif text-xl font-medium text-muted-foreground">2</div>
              <h3 className="font-sans font-medium text-lg mb-2">Peer Review</h3>
              <p className="font-sans text-sm text-muted-foreground">All major datasets and methodologies are submitted for academic peer review prior to public release.</p>
            </div>
            <div className="text-center p-8 bg-card rounded-[24px]">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 font-serif text-xl font-medium text-muted-foreground">3</div>
              <h3 className="font-sans font-medium text-lg mb-2">Open Data</h3>
              <p className="font-sans text-sm text-muted-foreground">We default to open-source sharing of our anonymized datasets to foster broader academic inquiry.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
