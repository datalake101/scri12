import React from 'react';
import { motion } from 'framer-motion';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { ChartWrapper, CustomChartTooltip, CustomChartLegend } from '@/components/ui/ChartWrapper';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { PublicationCard } from '@/components/cards/PublicationCard';
import { publications } from '@/lib/data';

const data = [
  { year: 2014, BC: 0.8, AB: 0.6, ON: 0.4, QC: 0.3, NT: 1.2 },
  { year: 2016, BC: 1.1, AB: 0.9, ON: 0.7, QC: 0.5, NT: 1.8 },
  { year: 2018, BC: 1.4, AB: 1.1, ON: 0.9, QC: 0.8, NT: 2.2 },
  { year: 2020, BC: 1.2, AB: 1.0, ON: 1.1, QC: 1.0, NT: 2.5 },
  { year: 2022, BC: 1.8, AB: 1.4, ON: 1.3, QC: 1.2, NT: 2.9 },
  { year: 2024, BC: 2.1, AB: 1.7, ON: 1.5, QC: 1.4, NT: 3.4 },
];

export default function EnvironmentPage() {
  const config = domains.environment;
  const envPubs = publications.filter(p => p.domain === 'environment' || p.domainSecondary === 'environment');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mb-16">
          <div className="flex items-center gap-4 mb-6">
            <DomainIconBadge domain="environment" size="lg" />
            <span className="font-sans font-semibold uppercase tracking-widest text-sm" style={{ color: config.color }}>
              Research Domain
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Environment & Climate
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            {config.description} We quantify the socioeconomic impacts of environmental degradation and the efficacy of community-led adaptation.
          </p>
        </div>

        <div className="bg-card rounded-[32px] p-8 md:p-12 shadow-sm border border-border/50 mb-20">
          <h3 className="font-serif text-2xl font-medium mb-8">
            Annual Temperature Anomaly (°C) 2014-2024
          </h3>
          <ChartWrapper 
            height={400}
            takeaway="Northern territories (NT) exhibit warming rates more than double the national average, radically accelerating infrastructure destabilization."
          >
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.08} />
              <XAxis dataKey="year" tick={{ fontFamily: 'IBM Plex Mono' }} />
              <YAxis tick={{ fontFamily: 'IBM Plex Mono' }} domain={[0, 4]} />
              <Tooltip content={<CustomChartTooltip />} />
              <Legend content={<CustomChartLegend />} />
              <Line type="monotone" dataKey="NT" name="Northwest Territories" stroke={config.color} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="BC" name="British Columbia" stroke={`${config.color}cc`} strokeWidth={2} />
              <Line type="monotone" dataKey="AB" name="Alberta" stroke={`${config.color}99`} strokeWidth={2} />
              <Line type="monotone" dataKey="ON" name="Ontario" stroke={`${config.color}66`} strokeWidth={2} />
            </LineChart>
          </ChartWrapper>
        </div>

        <div>
          <h3 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-8">
            Recent Publications in Environment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {envPubs.map(pub => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
