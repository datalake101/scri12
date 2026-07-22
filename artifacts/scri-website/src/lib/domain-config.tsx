import React from 'react';

export type DomainName = 'Health' | 'Environment' | 'Agriculture' | 'Society';

export interface DomainConfig {
  name: DomainName;
  color: string;
  twColor: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  description: string;
  stats: {
    label: string;
    value: string;
  }[];
}

const HealthIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const EnvironmentIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const AgricultureIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22v-5" />
    <path d="M9 7c0-2 1-3 3-3s3 1 3 3-1 3-3 3-3-1-3-3Z" />
    <path d="M5 11c0-2 1-3 3-3s3 1 3 3-1 3-3 3-3-1-3-3Z" />
    <path d="M13 11c0-2 1-3 3-3s3 1 3 3-1 3-3 3-3-1-3-3Z" />
    <path d="M9 15c0-2 1-3 3-3s3 1 3 3-1 3-3 3-3-1-3-3Z" />
    <path d="M13 15c0-2 1-3 3-3s3 1 3 3-1 3-3 3-3-1-3-3Z" />
    <path d="M12 2v2" />
  </svg>
);

const SocietyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="5" r="3" />
    <circle cx="6" cy="16" r="3" />
    <circle cx="18" cy="16" r="3" />
    <path d="m8.5 14 3-6" />
    <path d="m15.5 14-3-6" />
    <path d="m8 18h8" />
  </svg>
);

export const domains: Record<string, DomainConfig> = {
  health: {
    name: 'Health',
    color: '#0F7A6E',
    twColor: 'health',
    icon: HealthIcon,
    description: 'Investigating the social determinants of physical and mental well-being across diverse Canadian communities.',
    stats: [
      { label: 'Longitudinal Studies', value: '42' },
      { label: 'Communities Tracked', value: '180+' }
    ]
  },
  environment: {
    name: 'Environment',
    color: '#3C7A3E',
    twColor: 'environment',
    icon: EnvironmentIcon,
    description: 'Analyzing the intersection of climate resilience, indigenous land management, and policy outcomes.',
    stats: [
      { label: 'Data Points', value: '2.4M' },
      { label: 'Policy Impacts', value: '18' }
    ]
  },
  agriculture: {
    name: 'Agriculture',
    color: '#C68A2E',
    twColor: 'agriculture',
    icon: AgricultureIcon,
    description: 'Tracking the socioeconomic stability of farming communities and sustainable yield practices.',
    stats: [
      { label: 'Farms Surveyed', value: '1,200' },
      { label: 'Yield Data Years', value: '25' }
    ]
  },
  society: {
    name: 'Society',
    color: '#5B3B8C',
    twColor: 'society',
    icon: SocietyIcon,
    description: 'Measuring social capital, network density, and the economic fabric of urban and rural populations.',
    stats: [
      { label: 'Indices Published', value: '64' },
      { label: 'Censuses Linked', value: '5' }
    ]
  }
};
