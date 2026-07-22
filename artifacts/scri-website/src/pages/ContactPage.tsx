import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-background"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-6">
            Contact SCRI
          </h1>
          <p className="font-sans text-xl text-muted-foreground leading-relaxed">
            For media inquiries, data access requests, or academic collaboration proposals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1 space-y-8">
            <div>
              <h3 className="font-sans font-semibold uppercase tracking-widest text-xs text-muted-foreground mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Headquarters
              </h3>
              <p className="font-sans text-foreground">
                1200 Data Science Pavilion<br />
                University Avenue<br />
                Toronto, ON M5G 1Z5<br />
                Canada
              </p>
            </div>
            
            <div>
              <h3 className="font-sans font-semibold uppercase tracking-widest text-xs text-muted-foreground mb-3 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Direct Inquiries
              </h3>
              <ul className="space-y-2 font-sans text-foreground">
                <li><a href="mailto:media@scri.ca" className="hover:text-[var(--color-brand)] transition-colors">media@scri.ca</a> (Press)</li>
                <li><a href="mailto:data@scri.ca" className="hover:text-[var(--color-brand)] transition-colors">data@scri.ca</a> (Researchers)</li>
                <li><a href="mailto:info@scri.ca" className="hover:text-[var(--color-brand)] transition-colors">info@scri.ca</a> (General)</li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-2 bg-card p-8 md:p-10 rounded-[32px] border border-border shadow-sm">
            <h2 className="font-serif text-2xl font-medium text-foreground mb-8">Send a Message</h2>
            
            {submitted ? (
              <div className="h-64 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-[var(--color-brand)]/10 text-[var(--color-brand)] rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-2">Message Received</h3>
                <p className="font-sans text-muted-foreground">Our communications team will respond within 48 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-sans text-sm font-medium text-foreground block">Name</label>
                    <input required type="text" className="w-full bg-background border border-border rounded-[12px] px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-sans text-sm font-medium text-foreground block">Email</label>
                    <input required type="email" className="w-full bg-background border border-border rounded-[12px] px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent transition-all" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="font-sans text-sm font-medium text-foreground block">Subject</label>
                  <select className="w-full bg-background border border-border rounded-[12px] px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent transition-all">
                    <option>Media Inquiry</option>
                    <option>Data Access Request</option>
                    <option>Academic Collaboration</option>
                    <option>General Information</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="font-sans text-sm font-medium text-foreground block">Message</label>
                  <textarea required rows={5} className="w-full bg-background border border-border rounded-[12px] px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent transition-all resize-none"></textarea>
                </div>
                
                <button type="submit" className="bg-[var(--color-brand)] text-white font-sans font-medium px-8 py-3 rounded-[12px] hover:bg-[var(--color-brand)]/90 transition-all w-full md:w-auto shadow-sm">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
