import React from 'react';
import { motion } from 'framer-motion';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { ChartWrapper, CustomChartTooltip } from '@/components/ui/ChartWrapper';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PublicationCard } from '@/components/cards/PublicationCard';
import { publications } from '@/lib/data';

const data = [
  { income: 45000, socialCapital: 82, name: 'Rural East' },
  { income: 52000, socialCapital: 88, name: 'Coastal Comm.' },
  { income: 65000, socialCapital: 74, name: 'Suburban Hub' },
  { income: 72000, socialCapital: 68, name: 'Metro Periphery' },
  { income: 85000, socialCapital: 55, name: 'Urban Core' },
  { income: 95000, socialCapital: 48, name: 'Financial Dist.' },
  { income: 58000, socialCapital: 92, name: 'Resource Town' },
  { income: 110000, socialCapital: 42, name: 'Tech Hub' },
];

export default function SocietyPage() {
  const config = domains.society;
  const socPubs = publications.filter(p => p.domain === 'society' || p.domainSecondary === 'society');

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
            <DomainIconBadge domain="society" size="lg" />
            <span className="font-sans font-semibold uppercase tracking-widest text-sm" style={{ color: config.color }}>
              Research Domain
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Society & Capital
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            {config.description} We study the invisible networks of trust, reciprocity, and shared norms that function as a shadow economy during crises.
          </p>
        </div>

        <div className="bg-card rounded-[32px] p-8 md:p-12 shadow-sm border border-border/50 mb-20">
          <h3 className="font-serif text-2xl font-medium mb-8">
            Social Capital Index vs. Median Household Income
          </h3>
          <ChartWrapper 
            height={400}
            takeaway="An inverse correlation persists between pure economic wealth and localized social capital. Lower-income rural and resource communities exhibit significantly higher network density and mutual reliance."
          >
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.08} />
              <XAxis 
                type="number" 
                dataKey="income" 
                name="Median Income" 
                unit="$" 
                tick={{ fontFamily: 'IBM Plex Mono' }}
                domain={[30000, 120000]}
              />
              <YAxis 
                type="number" 
                dataKey="socialCapital" 
                name="Social Capital Index" 
                tick={{ fontFamily: 'IBM Plex Mono' }}
                domain={[0, 100]}
              />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomChartTooltip />} />
              <Scatter name="Communities" data={data} fill={config.color} shape="circle" />
            </ScatterChart>
          </ChartWrapper>
        </div>

        <div>
          <h3 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-8">
            Recent Publications in Society
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {socPubs.map(pub => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
