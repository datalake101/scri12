import React, { useState } from 'react';
import { domains, DomainName } from '@/lib/domain-config';
import { provinceData } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';

// Very simplified SVG paths for demonstration purposes
// In a real production app, you would use a high-quality TopoJSON or SVG map.
const mapPaths = {
  BC: "M 100 150 L 150 100 L 180 180 L 120 250 Z",
  AB: "M 180 180 L 150 100 L 220 120 L 220 200 Z",
  SK: "M 220 200 L 220 120 L 280 130 L 270 210 Z",
  MB: "M 270 210 L 280 130 L 350 140 L 320 220 Z",
  ON: "M 320 220 L 350 140 L 450 180 L 430 280 Z",
  QC: "M 450 180 L 350 140 L 480 80 L 550 150 L 480 250 Z",
  NB: "M 550 150 L 580 170 L 560 190 Z",
  NS: "M 580 170 L 610 160 L 590 190 Z",
  PE: "M 570 150 L 590 140 L 580 160 Z",
  NL: "M 480 80 L 650 50 L 600 120 L 550 110 Z",
  YT: "M 100 150 L 120 50 L 170 60 L 150 100 Z",
  NT: "M 170 60 L 250 40 L 280 130 L 220 120 L 150 100 Z",
  NU: "M 250 40 L 450 20 L 480 80 L 350 140 L 280 130 Z"
};

export function CanadaMap() {
  const [activeDomain, setActiveDomain] = useState<DomainName | 'All'>('All');
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const getFillColor = (provCode: string) => {
    if (activeDomain === 'All') return 'hsl(var(--muted))';
    
    const domainKey = activeDomain.toLowerCase();
    const val = (provinceData as any)[provCode][domainKey];
    
    // Calculate opacity based on value (range ~40-100)
    const opacity = Math.max(0.2, (val - 40) / 60);
    const color = domains[domainKey].color;
    
    return `${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
  };

  return (
    <div className="bg-card rounded-[32px] shadow-sm p-6 md:p-12 relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
            National Data Map
          </h3>
          <p className="font-sans text-muted-foreground text-sm">
            Interactive visualization of indexed data across provinces.
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveDomain('All')}
            className={`px-4 py-2 rounded-full font-sans text-sm font-medium transition-colors ${
              activeDomain === 'All' 
                ? 'bg-foreground text-background shadow-sm' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            All
          </button>
          {Object.values(domains).map(domain => (
            <button
              key={domain.name}
              onClick={() => setActiveDomain(domain.name)}
              className={`px-4 py-2 rounded-full font-sans text-sm font-medium transition-colors`}
              style={{
                backgroundColor: activeDomain === domain.name ? domain.color : 'hsl(var(--muted))',
                color: activeDomain === domain.name ? '#fff' : 'hsl(var(--muted-foreground))'
              }}
            >
              {domain.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full aspect-[4/3] md:aspect-[2/1] max-w-5xl mx-auto hidden md:block">
        <svg 
          viewBox="0 0 700 350" 
          className="w-full h-full drop-shadow-sm"
          onMouseLeave={() => setHoveredRegion(null)}
        >
          {Object.entries(mapPaths).map(([code, path]) => (
            <path
              key={code}
              d={path}
              fill={getFillColor(code)}
              stroke="hsl(var(--card))"
              strokeWidth="1.5"
              strokeLinejoin="round"
              className="transition-all duration-500 hover:brightness-110 cursor-pointer"
              onMouseEnter={() => setHoveredRegion(code)}
              style={{
                transformOrigin: 'center',
                transform: hoveredRegion === code ? 'scale(1.01) translateY(-2px)' : 'scale(1) translateY(0)',
              }}
            />
          ))}
        </svg>

        {/* Hover Popover */}
        <AnimatePresence>
          {hoveredRegion && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute top-4 left-4 bg-background/95 backdrop-blur-md p-6 rounded-[20px] shadow-lg border border-border/50 min-w-[250px] pointer-events-none z-20"
            >
              <h4 className="font-serif text-xl font-medium mb-4">
                {(provinceData as any)[hoveredRegion].name}
              </h4>
              
              {activeDomain === 'All' ? (
                <div className="grid grid-cols-2 gap-4">
                  {Object.values(domains).map(domain => (
                    <div key={domain.name}>
                      <span className="font-sans text-xs text-muted-foreground uppercase">{domain.name}</span>
                      <div className="font-mono text-lg font-medium" style={{ color: domain.color }}>
                        {(provinceData as any)[hoveredRegion][domain.name.toLowerCase()]}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="mb-4">
                    <span className="font-sans text-xs text-muted-foreground uppercase">{activeDomain} Index</span>
                    <div className="font-mono text-3xl font-medium" style={{ color: domains[activeDomain.toLowerCase()].color }}>
                      {(provinceData as any)[hoveredRegion][activeDomain.toLowerCase()]}
                    </div>
                  </div>
                  <div className="border-t border-border pt-3">
                    <span className="font-sans text-xs text-muted-foreground uppercase mb-2 block">Key Metrics</span>
                    <ul className="flex flex-col gap-2">
                      {(provinceData as any)[hoveredRegion].metrics.map((m: string, i: number) => (
                        <li key={i} className="font-sans text-sm text-foreground">{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile view - List instead of map */}
      <div className="md:hidden flex flex-col gap-4 mt-8">
        {Object.entries(provinceData).slice(0, 5).map(([code, data]: [string, any]) => (
          <div key={code} className="bg-muted/30 p-4 rounded-[16px]">
            <h4 className="font-serif font-medium text-lg mb-3">{data.name}</h4>
            <div className="grid grid-cols-2 gap-2">
              {activeDomain === 'All' ? (
                Object.values(domains).map(domain => (
                  <div key={domain.name} className="flex justify-between items-center bg-background p-2 rounded-[8px]">
                    <span className="font-sans text-xs text-muted-foreground">{domain.name}</span>
                    <span className="font-mono text-sm font-medium" style={{ color: domain.color }}>{data[domain.name.toLowerCase()]}</span>
                  </div>
                ))
              ) : (
                <div className="col-span-2 flex justify-between items-center bg-background p-3 rounded-[12px]">
                  <span className="font-sans text-sm font-medium">{activeDomain} Index</span>
                  <span className="font-mono text-xl font-medium" style={{ color: domains[activeDomain.toLowerCase()].color }}>
                    {data[activeDomain.toLowerCase()]}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
        <div className="text-center font-sans text-sm text-muted-foreground mt-2 italic">
          View on desktop for full interactive map.
        </div>
      </div>
    </div>
  );
}
