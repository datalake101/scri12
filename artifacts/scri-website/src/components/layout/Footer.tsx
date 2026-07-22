import React from 'react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10 relative overflow-hidden">
      {/* Background network pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.5) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1 */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-serif font-semibold text-2xl tracking-tight mb-1">SCRI</h2>
              <p className="font-sans text-xs uppercase tracking-wider text-background/60">
                Social Capital & Research Institute<br/>of Canada
              </p>
            </div>
            <p className="font-sans text-sm text-background/80 leading-relaxed">
              Advancing evidence-based policy through rigorous quantitative research across health, environment, agriculture, and society.
            </p>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans font-medium uppercase tracking-wider text-sm text-background/50 mb-2">Research</h3>
            <Link href="/health" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Health</Link>
            <Link href="/environment" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Environment</Link>
            <Link href="/agriculture" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Agriculture</Link>
            <Link href="/society" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Society</Link>
            <Link href="/research" className="font-sans text-sm hover:text-white text-background/80 transition-colors mt-2">All Publications</Link>
            <Link href="/data" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Data Explorer</Link>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans font-medium uppercase tracking-wider text-sm text-background/50 mb-2">Institute</h3>
            <Link href="/about" className="font-sans text-sm hover:text-white text-background/80 transition-colors">About Us</Link>
            <Link href="/team" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Our Team</Link>
            <Link href="/partners" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Partners & Funding</Link>
            <Link href="/insights" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Insights Blog</Link>
            <Link href="/contact" className="font-sans text-sm hover:text-white text-background/80 transition-colors">Contact</Link>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans font-medium uppercase tracking-wider text-sm text-background/50 mb-2">Newsletter</h3>
            <p className="font-sans text-sm text-background/80 mb-2">
              Subscribe for quarterly research digests and data releases.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 text-white placeholder:text-white/40 rounded-[12px] px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] transition-all"
                required
              />
              <button 
                type="submit"
                className="bg-[var(--color-brand)] text-white font-sans font-medium rounded-[12px] px-4 py-3 hover:bg-[var(--color-brand)]/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Partners Row */}
        <div className="border-t border-white/10 pt-8 pb-12">
          <p className="font-sans text-xs uppercase tracking-wider text-background/50 text-center mb-6">Supported By</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            {/* Abstract partner logos */}
            <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-sm bg-white" /><span className="font-serif font-bold text-lg">SSHRC</span></div>
            <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-white" /><span className="font-sans font-bold text-lg">CIHR</span></div>
            <div className="flex items-center gap-2"><div className="w-8 h-4 rounded-sm bg-white" /><span className="font-sans font-medium tracking-tight text-lg">StatsCan</span></div>
            <div className="flex items-center gap-2"><div className="w-5 h-5 rotate-45 bg-white" /><span className="font-serif italic text-lg">University Network</span></div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-background/50">
            &copy; {new Date().getFullYear()} Social Capital and Research Institute of Canada. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="font-sans text-xs text-background/50">Registered Charity: 89345 1234 RR0001</span>
            <Link href="/privacy" className="font-sans text-xs text-background/50 hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
