import React from 'react';

interface TeamProfileCardProps {
  profile: {
    name: string;
    role: string;
    credentials?: string;
    bio: string;
  };
  className?: string;
}

export function TeamProfileCard({ profile, className = '' }: TeamProfileCardProps) {
  // Simple initials generator
  const initials = profile.name
    .replace('Dr. ', '')
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2);

  return (
    <div className={`bg-card rounded-[24px] p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center ${className}`}>
      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-5 shadow-sm">
        <span className="font-serif text-2xl font-medium text-muted-foreground">{initials}</span>
      </div>
      
      <h3 className="font-serif text-lg font-medium text-foreground mb-1">
        {profile.name}
      </h3>
      
      <p className="font-sans font-medium text-sm text-[var(--color-brand)] mb-1">
        {profile.role}
      </p>
      
      {profile.credentials && (
        <p className="font-mono text-xs text-muted-foreground mb-4">
          {profile.credentials}
        </p>
      )}
      
      <p className="font-sans text-sm text-muted-foreground mt-auto px-2">
        {profile.bio}
      </p>
    </div>
  );
}
