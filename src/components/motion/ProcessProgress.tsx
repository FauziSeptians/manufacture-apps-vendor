'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { EASE } from '@/lib/motion';

export function ProcessProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 40%'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="mb-10 h-[2px] w-full bg-white/20">
      <motion.div
        className="h-full origin-left bg-[var(--gold-on-dark)]"
        style={reduce ? { scaleX: 1 } : { scaleX }}
      />
    </div>
  );
}

export function DrawLine({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={`h-[1.5px] w-full bg-[var(--line)] ${className}`} />;
  }

  return (
    <motion.div
      className={`h-[1.5px] w-full origin-left bg-[var(--line)] ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE }}
    />
  );
}
