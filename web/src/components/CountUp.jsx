import { useState, useEffect, useRef } from 'react';

export default function CountUp({ value, duration = 900, suffix = '' }) {
  const target = Number(value) || 0;
  const [display, setDisplay] = useState(target);
  const elRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    const node = elRef.current;
    if (!node) return;

    const animate = () => {
      if (hasAnimated.current) {
        setDisplay(target);
        return;
      }
      hasAnimated.current = true;
      const start = performance.now();
      const startVal = Math.max(0, Math.floor(target * 0.72));

      const frame = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(startVal + (target - startVal) * eased));
        if (progress < 1) {
          window.requestAnimationFrame(frame);
        } else {
          setDisplay(target);
        }
      };

      window.requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={elRef}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
