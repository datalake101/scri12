import { useState, useEffect, useRef, useMemo } from 'react';

// A simple hook to detect reduced motion preference
export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return reducedMotion;
}

// Hook to animate numbers counting up
export function useCountUp(end: number, duration: number = 2000, startAnimating: boolean = true) {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);
  const startTimeRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const reqRef = useRef<number>();

  useEffect(() => {
    if (!startAnimating) return;
    
    if (reducedMotion) {
      setCount(end);
      return;
    }

    const animate = (time: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = time;
      }
      
      const progress = Math.min((time - startTimeRef.current) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const currentCount = Math.floor(easeProgress * end);
      
      if (currentCount !== countRef.current) {
        setCount(currentCount);
        countRef.current = currentCount;
      }

      if (progress < 1) {
        reqRef.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    reqRef.current = requestAnimationFrame(animate);

    return () => {
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [end, duration, startAnimating, reducedMotion]);

  return count;
}

// A simple hook for IntersectionObserver
export function useInView(options: IntersectionObserverInit = { threshold: 0.1 }) {
  const [inView, setInView] = useState(false);
  const ref = useRef<Element | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        // Once true, we can disconnect if we only want to trigger once
        observer.disconnect();
      }
    }, options);
    
    observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}
