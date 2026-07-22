import React from 'react';
import { Link } from 'wouter';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { ArrowUpRight } from 'lucide-react';

export function DomainCards() {
  return (
    <section className="py-20 md:py-32 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 max-w-3xl">
          <h2 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-4">
            Research Domains
          </h2>
          <p className="font-serif text-3xl md:text-5xl font-medium text-foreground leading-[1.1] mb-6">
            Four intersecting pillars of quantitative analysis.
          </p>
          <p className="font-sans text-lg text-muted-foreground leading-relaxed">
            We don't study these domains in isolation. Our methodology assumes that health, environment, agriculture, and societal structure are deeply entwined.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {Object.values(domains).map((domain) => (
            <Link 
              key={domain.name}
              href={`/${domain.name.toLowerCase()}`}
              className="group block relative overflow-hidden rounded-[32px] p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              style={{ backgroundColor: `hsl(var(--card))` }}
            >
              {/* Tint overlay */}
              <div 
                className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500"
                style={{ backgroundColor: domain.color }}
              />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-8">
                  <DomainIconBadge domain={domain.name} size="lg" />
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300"
                    style={{ backgroundColor: domain.color, color: '#fff' }}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-3xl font-medium text-foreground mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r transition-all"
                    style={{ backgroundImage: `linear-gradient(to right, ${domain.color}, ${domain.color}dd)` }}
                >
                  {domain.name}
                </h3>
                
                <p className="font-sans text-muted-foreground text-lg mb-10 max-w-md">
                  {domain.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-4 border-t border-border/50 pt-6">
                  {domain.stats.map((stat, i) => (
                    <div key={i}>
                      <div className="font-mono text-2xl font-medium text-foreground mb-1">
                        {stat.value}
                      </div>
                      <div className="font-sans text-xs uppercase tracking-wider text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
