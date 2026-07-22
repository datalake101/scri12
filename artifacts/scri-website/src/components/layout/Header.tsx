import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { AnimatePresence, motion } from 'framer-motion';
import { domains } from '@/lib/domain-config';
import { DomainIconBadge } from '@/components/ui/DomainIconBadge';
import { Menu, X, ChevronDown } from 'lucide-react';

export function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [domainsOpen, setDomainsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDomainsOpen, setMobileDomainsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDomainsOpen(false);
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col gap-0.5 group">
            <span className="font-serif font-semibold text-2xl tracking-tight text-foreground group-hover:text-[var(--color-brand)] transition-colors">
              SCRI
            </span>
            <span className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:block">
              Social Capital & Research Institute
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div 
              className="relative"
              onMouseEnter={() => setDomainsOpen(true)}
              onMouseLeave={() => setDomainsOpen(false)}
            >
              <button className="flex items-center gap-1 font-sans font-medium text-sm text-foreground hover:text-[var(--color-brand)] transition-colors py-2">
                Research Domains
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${domainsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Domain Dropdown */}
              <AnimatePresence>
                {domainsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-card rounded-[20px] shadow-lg p-6 grid grid-cols-2 gap-4 mt-2"
                  >
                    {Object.values(domains).map((domain) => (
                      <Link 
                        key={domain.name} 
                        href={`/${domain.name.toLowerCase()}`}
                        className="flex gap-4 p-3 rounded-[16px] hover:bg-muted/50 transition-colors group"
                      >
                        <DomainIconBadge domain={domain.name} size="sm" />
                        <div>
                          <h4 className="font-serif font-medium mb-1 group-hover:text-[var(--color-brand)] transition-colors">
                            {domain.name}
                          </h4>
                          <p className="font-sans text-xs text-muted-foreground line-clamp-2">
                            {domain.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/research" className={`font-sans font-medium text-sm transition-colors py-2 relative ${location === '/research' ? 'text-[var(--color-brand)]' : 'text-foreground hover:text-[var(--color-brand)]'}`}>
              Publications
              {location === '/research' && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-brand)]" />}
            </Link>
            
            <Link href="/insights" className={`font-sans font-medium text-sm transition-colors py-2 relative ${location === '/insights' ? 'text-[var(--color-brand)]' : 'text-foreground hover:text-[var(--color-brand)]'}`}>
              Insights
              {location === '/insights' && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-brand)]" />}
            </Link>

            <Link href="/data" className={`font-sans font-medium text-sm transition-colors py-2 relative ${location === '/data' ? 'text-[var(--color-brand)]' : 'text-foreground hover:text-[var(--color-brand)]'}`}>
              Data Explorer
              {location === '/data' && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-brand)]" />}
            </Link>

            <Link href="/about" className={`font-sans font-medium text-sm transition-colors py-2 relative ${location === '/about' ? 'text-[var(--color-brand)]' : 'text-foreground hover:text-[var(--color-brand)]'}`}>
              About
              {location === '/about' && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-brand)]" />}
            </Link>

            <Link 
              href="/contact" 
              className="bg-[var(--color-brand)] text-white font-sans font-medium text-sm px-5 py-2.5 rounded-full hover:bg-[var(--color-brand)]/90 transition-colors shadow-sm"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-card shadow-2xl z-50 flex flex-col p-6 md:hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="font-serif font-semibold text-xl">SCRI Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6 overflow-y-auto">
                <div className="border-b border-border/50 pb-4">
                  <button 
                    onClick={() => setMobileDomainsOpen(!mobileDomainsOpen)}
                    className="flex justify-between items-center w-full font-sans font-medium text-lg text-foreground mb-2"
                  >
                    Research Domains
                    <ChevronDown className={`w-5 h-5 transition-transform ${mobileDomainsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {mobileDomainsOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden flex flex-col gap-3 mt-4"
                      >
                        {Object.values(domains).map((domain) => (
                          <Link 
                            key={domain.name} 
                            href={`/${domain.name.toLowerCase()}`}
                            className="flex items-center gap-3 p-2 rounded-[12px] bg-muted/30"
                          >
                            <DomainIconBadge domain={domain.name} size="sm" />
                            <span className="font-serif font-medium">{domain.name}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/research" className="font-sans font-medium text-lg">Publications</Link>
                <Link href="/insights" className="font-sans font-medium text-lg">Insights</Link>
                <Link href="/data" className="font-sans font-medium text-lg">Data Explorer</Link>
                <Link href="/about" className="font-sans font-medium text-lg">About</Link>
                <Link href="/team" className="font-sans font-medium text-lg">Team</Link>
                <Link href="/partners" className="font-sans font-medium text-lg">Partners</Link>
                
                <Link 
                  href="/contact" 
                  className="mt-4 bg-[var(--color-brand)] text-white text-center font-sans font-medium py-3 rounded-full shadow-sm"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
