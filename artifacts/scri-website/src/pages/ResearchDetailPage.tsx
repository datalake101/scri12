import React from 'react';
import { useRoute } from 'wouter';
import { motion } from 'framer-motion';
import { publications } from '@/lib/data';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { ResearchConstellation } from '@/components/interactive/ResearchConstellation';

export default function ResearchDetailPage() {
  const [, params] = useRoute('/research/:id');
  const pubId = params?.id;
  
  const publication = publications.find(p => p.id === pubId);
  
  if (!publication) {
    return <div className="pt-32 text-center font-sans">Publication not found</div>;
  }

  const config = domains[publication.domain];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex gap-2">
              <DomainIconBadge domain={publication.domain} size="md" />
              {publication.domainSecondary && (
                <DomainIconBadge domain={publication.domainSecondary} size="md" />
              )}
            </div>
            <span className="font-mono text-sm font-medium bg-muted px-4 py-2 rounded-full">
              Published {publication.year}
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-[1.1] mb-8">
            {publication.title}
          </h1>

          <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-b border-border py-6 mb-12">
            <div>
              <span className="block font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Authors</span>
              <span className="font-sans font-medium text-foreground">{publication.authors.join(', ')}</span>
            </div>
            <div>
              <span className="block font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Methodology</span>
              <span className="font-mono text-sm font-medium text-foreground">{publication.methodology}</span>
            </div>
            <div>
              <span className="block font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">DOI</span>
              <span className="font-mono text-sm text-[var(--color-brand)]">10.1038/s41586-024-00000-0</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h3 className="font-sans font-semibold uppercase tracking-widest text-sm text-muted-foreground mb-4">Abstract</h3>
            <p className="font-serif text-xl md:text-2xl leading-relaxed text-foreground mb-12">
              {publication.abstract}
            </p>

            <div className="prose prose-lg dark:prose-invert max-w-none font-sans text-muted-foreground">
              <p>
                The prevailing assumptions regarding {publication.domain} outcomes often neglect the underlying localized network density. By employing {publication.methodology.toLowerCase()}, this study isolates the specific impact of these secondary variables.
              </p>
              <p>
                Data was collected over a 24-month period across multiple clustered sites. The resulting dataset was then normalized against national baselines, adjusting for localized economic shocks and demographic drift.
              </p>
              <h3>Key Findings</h3>
              <ul>
                <li>Significant deviation from national baselines in highly networked cohorts.</li>
                <li>Methodological resilience demonstrated against traditional single-variable models.</li>
                <li>Clear policy implications for localized funding allocation.</li>
              </ul>
            </div>

            <div className="mt-16 bg-muted/30 p-6 md:p-8 rounded-[24px]">
              <h4 className="font-sans font-semibold uppercase tracking-widest text-sm text-foreground mb-3">Citation</h4>
              <p className="font-serif text-muted-foreground">{publication.citation}</p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <button 
                className="w-full bg-[var(--color-brand)] text-white font-sans font-medium px-6 py-4 rounded-[16px] hover:bg-[var(--color-brand)]/90 transition-all shadow-sm hover:shadow hover:-translate-y-0.5 mb-8"
              >
                Download PDF (3.2 MB)
              </button>
              
              <ResearchConstellation currentId={publication.id} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
