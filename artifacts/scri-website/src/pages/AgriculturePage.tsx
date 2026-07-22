import React from 'react';
import { motion } from 'framer-motion';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { ChartWrapper, CustomChartTooltip, CustomChartLegend } from '@/components/ui/ChartWrapper';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { PublicationCard } from '@/components/cards/PublicationCard';
import { publications } from '@/lib/data';

const data = [
  { year: '2019', Wheat: 98, Canola: 102, Corn: 95 },
  { year: '2020', Wheat: 105, Canola: 98, Corn: 100 },
  { year: '2021', Wheat: 62, Canola: 65, Corn: 70 }, // Drought year
  { year: '2022', Wheat: 95, Canola: 90, Corn: 92 },
  { year: '2023', Wheat: 88, Canola: 85, Corn: 80 },
  { year: '2024', Wheat: 85, Canola: 82, Corn: 78 }, // Projected
];

export default function AgriculturePage() {
  const config = domains.agriculture;
  const agPubs = publications.filter(p => p.domain === 'agriculture' || p.domainSecondary === 'agriculture');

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
            <DomainIconBadge domain="agriculture" size="lg" />
            <span className="font-sans font-semibold uppercase tracking-widest text-sm" style={{ color: config.color }}>
              Research Domain
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Agriculture & Resources
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            {config.description} We analyze the delicate balance between maximum yield imperatives and the long-term socioeconomic viability of farming communities.
          </p>
        </div>

        <div className="bg-card rounded-[32px] p-8 md:p-12 shadow-sm border border-border/50 mb-20">
          <h3 className="font-serif text-2xl font-medium mb-8">
            Prairie Crop Yield Index (Baseline 100 = 2015-2018 Avg)
          </h3>
          <ChartWrapper 
            height={400}
            takeaway="The devastating 2021 drought established a new lower baseline for yield expectations, precipitating a 14% increase in farm insolvencies the following year."
          >
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.08} />
              <XAxis dataKey="year" tick={{ fontFamily: 'IBM Plex Mono' }} />
              <YAxis tick={{ fontFamily: 'IBM Plex Mono' }} />
              <Tooltip content={<CustomChartTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
              <Legend content={<CustomChartLegend />} />
              <Bar dataKey="Wheat" stackId="a" fill={config.color} radius={[0, 0, 4, 4]} />
              <Bar dataKey="Canola" stackId="a" fill={`${config.color}cc`} />
              <Bar dataKey="Corn" stackId="a" fill={`${config.color}80`} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartWrapper>
        </div>

        <div>
          <h3 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-8">
            Recent Publications in Agriculture
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {agPubs.map(pub => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
