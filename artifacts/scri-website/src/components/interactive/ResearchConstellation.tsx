import React, { useEffect, useRef, useState } from 'react';
import { publications } from '@/lib/data';
import { domains } from '@/lib/domain-config';
import { motion, AnimatePresence } from 'framer-motion';

interface ResearchConstellationProps {
  currentId: string;
  className?: string;
}

export function ResearchConstellation({ currentId, className = '' }: ResearchConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredNode, setHoveredNode] = useState<{ id: string, title: string, x: number, y: number } | null>(null);

  const currentPub = publications.find(p => p.id === currentId) || publications[0];
  const relatedPubs = publications.filter(p => p.id !== currentId).slice(0, 3);
  
  const allNodes = [
    { ...currentPub, isCenter: true },
    ...relatedPubs.map(p => ({ ...p, isCenter: false }))
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 300;
    const height = 200;
    
    // Scale for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Node positions
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 60; // distance from center

    const nodesData = allNodes.map((node, i) => {
      if (node.isCenter) {
        return { ...node, x: centerX, y: centerY, r: 12 };
      }
      // Distribute others around center
      const angle = (i * (Math.PI * 2)) / relatedPubs.length - Math.PI/2;
      return {
        ...node,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        r: 8
      };
    });

    let animationFrame: number;
    let progress = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      progress += 0.02;
      if (progress > 1) progress = 1;

      const easeProgress = 1 - Math.pow(1 - progress, 3); // cubic ease out

      // Draw connections
      const centerNode = nodesData[0];
      
      nodesData.slice(1).forEach(node => {
        ctx.beginPath();
        ctx.moveTo(centerNode.x, centerNode.y);
        
        // Curved line
        const midX = (centerNode.x + node.x) / 2;
        const midY = (centerNode.y + node.y) / 2;
        const dist = Math.sqrt(Math.pow(node.x - centerNode.x, 2) + Math.pow(node.y - centerNode.y, 2));
        
        // Curve direction alternates based on angle
        const curveOffset = 20;
        
        // Animate line drawing
        const currentX = centerNode.x + (node.x - centerNode.x) * easeProgress;
        const currentY = centerNode.y + (node.y - centerNode.y) * easeProgress;
        
        ctx.quadraticCurveTo(
          midX + curveOffset, 
          midY - curveOffset, 
          currentX, 
          currentY
        );

        ctx.strokeStyle = `${domains[node.domain.toLowerCase()].color}40`; // 25% opacity
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Draw nodes
      nodesData.forEach(node => {
        // Animate node popping in
        if (progress > 0.3) {
          const nodeScale = Math.min(1, (progress - 0.3) * 2);
          
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r * nodeScale, 0, Math.PI * 2);
          ctx.fillStyle = domains[node.domain.toLowerCase()].color;
          ctx.fill();

          // Halo
          if (node.isCenter) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.r * 1.5 * nodeScale, 0, Math.PI * 2);
            ctx.fillStyle = `${domains[node.domain.toLowerCase()].color}30`;
            ctx.fill();
          }
        }
      });

      if (progress < 1) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    render();

    // Interaction handling
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) * (width / rect.width);
      const mouseY = (e.clientY - rect.top) * (height / rect.height);

      let found = false;
      for (const node of nodesData) {
        const dist = Math.sqrt(Math.pow(mouseX - node.x, 2) + Math.pow(mouseY - node.y, 2));
        if (dist < node.r + 5) {
          setHoveredNode({
            id: node.id,
            title: node.title,
            x: e.clientX,
            y: e.clientY
          });
          canvas.style.cursor = 'pointer';
          found = true;
          break;
        }
      }
      
      if (!found) {
        setHoveredNode(null);
        canvas.style.cursor = 'default';
      }
    };

    const handleMouseLeave = () => setHoveredNode(null);

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [currentId]);

  return (
    <div className={`relative ${className}`}>
      <h4 className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-4 text-center">
        Related Research Constellation
      </h4>
      <div className="flex justify-center">
        <canvas 
          ref={canvasRef} 
          style={{ width: 300, height: 200 }} 
          className="bg-card shadow-inner rounded-[20px]"
        />
      </div>

      <AnimatePresence>
        {hoveredNode && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed z-50 bg-popover text-popover-foreground border border-border p-3 rounded-[12px] shadow-lg max-w-[200px] pointer-events-none"
            style={{ 
              left: hoveredNode.x + 15, 
              top: hoveredNode.y - 15 
            }}
          >
            <p className="font-serif text-sm leading-tight">{hoveredNode.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
