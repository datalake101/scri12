import React from 'react';
import { useRoute, Link } from 'wouter';
import { motion } from 'framer-motion';
import { insights, publications } from '@/lib/data';
import { domains } from '@/lib/domain-config';
import { ResearchConstellation } from '@/components/interactive/ResearchConstellation';

export default function InsightDetailPage() {
  const [, params] = useRoute('/insights/:slug');
  const slug = params?.slug;
  
  const insight = insights.find(i => i.slug === slug);
  
  if (!insight) {
    return <div className="pt-32 text-center font-sans">Insight not found</div>;
  }

  const config = domains[insight.domain];
  
  const formattedDate = new Date(insight.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Link href="/insights" className="inline-flex items-center text-sm font-sans font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors">
          ← Back to Insights
        </Link>
        
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span 
              className="font-sans text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-[8px]"
              style={{ backgroundColor: `${config.color}15`, color: config.color }}
            >
              {config.name}
            </span>
            <span className="font-mono text-sm text-muted-foreground">
              {formattedDate}
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-[1.1] mb-6">
            {insight.title}
          </h1>
          
          <div className="flex items-center gap-4 py-6 border-y border-border">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-serif text-lg font-medium text-muted-foreground">
              {insight.author.replace('Dr. ', '').split(' ').map(n => n[0]).join('').substring(0, 2)}
            </div>
            <div>
              <p className="font-sans font-medium text-foreground">{insight.author}</p>
              <p className="font-sans text-sm text-muted-foreground">SCRI Research Team</p>
            </div>
          </div>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none font-sans text-muted-foreground mb-16">
          <p className="text-xl md:text-2xl font-serif text-foreground leading-relaxed mb-8">
            {insight.excerpt}
          </p>
          <p>
            When we look at traditional metrics—GDP, median household income, employment rates—we often get an incomplete picture of a community's actual resilience to shocks. The numbers might suggest vulnerability, yet the community endures. Why?
          </p>
          <p>
            The answer almost always lies in what we call the "shadow economy" of social capital. It's the neighbor who plows your driveway; the unofficial seed-sharing agreement between adjacent farms; the informal childcare networks that spring up when municipal services fail.
          </p>
          <blockquote>
            "We cannot manage what we do not measure. If we only measure economic capital, we will only enact economic policy."
          </blockquote>
          <p>
            In our latest comprehensive study, we attempted to map these invisible networks. By cross-referencing traditional census data with our proprietary network density indices, we found that high social capital can act as a localized buffer, effectively mitigating up to 30% of the negative impacts associated with sudden economic downturns.
          </p>
        </div>

        <div className="bg-muted/30 p-8 rounded-[32px]">
          <h3 className="font-serif text-2xl font-medium text-foreground mb-6 text-center">
            Related Research Context
          </h3>
          <ResearchConstellation currentId={publications[0].id} className="mb-6" />
          <p className="text-center font-sans text-sm text-muted-foreground max-w-md mx-auto">
            This insight is built upon the foundational data from our 2024 studies on network density and community resilience.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
