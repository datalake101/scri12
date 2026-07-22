import React from 'react';
import { ResponsiveContainer } from 'recharts';

interface ChartWrapperProps {
  children: React.ReactNode;
  height?: number;
  className?: string;
  takeaway?: string;
}

export function ChartWrapper({ children, height = 400, className = '', takeaway }: ChartWrapperProps) {
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <div className="w-full" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
      {takeaway && (
        <div className="bg-card shadow-sm rounded-[12px] p-4 text-sm font-sans italic text-muted-foreground">
          {takeaway}
        </div>
      )}
    </div>
  );
}

// Custom Tooltip component to use with Recharts
export function CustomChartTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card shadow-md rounded-[12px] p-3 text-sm">
        <p className="font-sans font-medium mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="font-sans text-muted-foreground">{entry.name}:</span>
            <span className="font-mono font-medium">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

export function CustomChartLegend({ payload }: any) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {payload.map((entry: any, index: number) => (
        <div key={`item-${index}`} className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-full">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="font-sans text-xs font-medium">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}
