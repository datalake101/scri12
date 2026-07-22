import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/hooks';
import { domains } from '@/lib/domain-config';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

// Parse hex to RGB
const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
};

const domainColors = Object.values(domains).map(d => hexToRgb(d.color));

class Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: { r: number, g: number, b: number };

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.radius = Math.random() * 2 + 1.5;
    this.color = domainColors[Math.floor(Math.random() * domainColors.length)];
  }

  update(width: number, height: number, isReducedMotion: boolean) {
    if (!isReducedMotion) {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
  }

  draw(ctx: CanvasRenderingContextEquual, isDark: boolean) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${isDark ? 0.8 : 0.5})`;
    ctx.fill();
  }
}

interface HeroNetworkProps {
  className?: string;
}

export function HeroNetwork({ className = '' }: HeroNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const reqRef = useRef<number>();
  const nodesRef = useRef<Node[]>([]);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    setSize();
    window.addEventListener('resize', setSize);

    // Init nodes
    const isMobile = width < 768;
    const nodeCount = isMobile ? 40 : 120;
    nodesRef.current = Array.from({ length: nodeCount }, () => new Node(width, height));

    const isDark = document.documentElement.classList.contains('dark');
    const lineThreshold = isMobile ? 100 : 150;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Parallax offset
      const parallaxY = scrollY * 0.2;

      // Update & draw nodes
      nodesRef.current.forEach(node => {
        // Temp adjustment for parallax
        const originalY = node.y;
        node.y -= parallaxY;
        
        node.update(width, height + parallaxY, reducedMotion);
        node.draw(ctx, isDark);

        // Reset
        node.y = originalY;
      });

      // Draw connections
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const dx = nodesRef.current[i].x - nodesRef.current[j].x;
          const dy = (nodesRef.current[i].y - parallaxY) - (nodesRef.current[j].y - parallaxY);
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < lineThreshold) {
            ctx.beginPath();
            ctx.moveTo(nodesRef.current[i].x, nodesRef.current[i].y - parallaxY);
            
            // Subtle curve
            const midX = (nodesRef.current[i].x + nodesRef.current[j].x) / 2;
            const midY = ((nodesRef.current[i].y - parallaxY) + (nodesRef.current[j].y - parallaxY)) / 2;
            ctx.quadraticCurveTo(midX, midY + (dx * 0.1), nodesRef.current[j].x, nodesRef.current[j].y - parallaxY);
            
            const opacity = (1 - dist / lineThreshold) * (isDark ? 0.3 : 0.15);
            ctx.strokeStyle = `rgba(${nodesRef.current[i].color.r}, ${nodesRef.current[i].color.g}, ${nodesRef.current[i].color.b}, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      reqRef.current = requestAnimationFrame(animate);
    };

    reqRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', setSize);
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [reducedMotion, scrollY]);

  return (
    <section className={`relative w-full h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden bg-background ${className}`}>
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.8 }}
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto bg-background/80 backdrop-blur-md rounded-[32px] p-8 md:p-12 lg:p-16 shadow-lg border border-border/50 text-center"
        >
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] text-foreground mb-6 tracking-tight">
            Mapping the <span className="italic text-[var(--color-brand)]">social fabric</span> of Canada.
          </h1>
          <p className="font-sans text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Rigorous quantitative research connecting health, environment, agriculture, and society to build a foundation of evidence for national policy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/data" 
              className="w-full sm:w-auto bg-[var(--color-brand)] text-white font-sans font-medium px-8 py-4 rounded-full hover:bg-[var(--color-brand)]/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Explore Data Hub
            </Link>
            <Link 
              href="/research" 
              className="w-full sm:w-auto bg-card text-foreground border border-border/50 font-sans font-medium px-8 py-4 rounded-full hover:bg-muted transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
            >
              Latest Publications
            </Link>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-pulse">
        <span className="font-sans text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-8 bg-foreground" />
      </div>
    </section>
  );
}
