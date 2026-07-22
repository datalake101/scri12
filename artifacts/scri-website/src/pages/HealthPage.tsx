import React from 'react';
import { motion } from 'framer-motion';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { ChartWrapper, CustomChartTooltip, CustomChartLegend } from '@/components/ui/ChartWrapper';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PublicationCard } from '@/components/cards/PublicationCard';
import { publications } from '@/lib/data';

const data = [
  { name: 'BC', urban: 88, rural: 65 },
  { name: 'AB', urban: 85, rural: 58 },
  { name: 'SK', urban: 82, rural: 52 },
  { name: 'ON', urban: 91, rural: 74 },
  { name: 'QC', urban: 89, rural: 70 },
  { name: 'NS', urban: 80, rural: 55 },
];

export default function HealthPage() {
  const config = domains.health;
  const healthPubs = publications.filter(p => p.domain === 'health' || p.domainSecondary === 'health');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="max-w-4xl mb-16">
          <div className="flex items-center gap-4 mb-6">
            <DomainIconBadge domain="health" size="lg" />
            <span className="font-sans font-semibold uppercase tracking-widest text-sm" style={{ color: config.color }}>
              Research Domain
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Health & Well-being
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            {config.description} We map the invisible vectors of disease and resilience: geographic isolation, community trust, and localized policy interventions.
          </p>
        </div>

        {/* Data Visualization */}
        <div className="bg-card rounded-[32px] p-8 md:p-12 shadow-sm border border-border/50 mb-20">
          <h3 className="font-serif text-2xl font-medium mb-8">
            Urban vs. Rural Healthcare Access Index (2024)
          </h3>
          <ChartWrapper 
            height={400}
            takeaway="Rural populations across all surveyed provinces face a structural deficit in healthcare access, with the gap most pronounced in prairie regions."
          >
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.08} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontFamily: 'IBM Plex Mono' }} />
              <YAxis dataKey="name" type="category" tick={{ fontFamily: 'IBM Plex Sans' }} width={40} />
              <Tooltip content={<CustomChartTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
              <Legend content={<CustomChartLegend />} />
              <Bar dataKey="urban" name="Urban Centers" fill={`${config.color}99`} radius={[0, 4, 4, 0]} barSize={20} />
              <Bar dataKey="rural" name="Rural Communities" fill={config.color} radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ChartWrapper>
        </div>

        {/* Publications */}
        <div>
          <h3 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-8">
            Recent Publications in Health
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {healthPubs.map(pub => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
