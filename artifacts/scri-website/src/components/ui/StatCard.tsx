import React from 'react';
import { useInView, useCountUp } from '@/lib/hooks';

interface StatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function StatCard({ label, value, prefix = '', suffix = '', duration = 2000, className = '' }: StatCardProps) {
  const { ref, inView } = useInView({ threshold: 0.5 });
  const count = useCountUp(value, duration, inView);

  return (
    <div 
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`bg-card shadow-sm hover:shadow hover:-translate-y-[2px] transition-all duration-300 ease-out rounded-[20px] p-6 flex flex-col justify-center ${className}`}
    >
      <div className="font-mono font-semibold text-[40px] leading-tight md:text-[64px] text-foreground tracking-tight">
        {prefix}{count}{suffix}
      </div>
      <div className="font-sans text-muted-foreground text-sm md:text-base mt-2 font-medium">
        {label}
      </div>
    </div>
  );
}
