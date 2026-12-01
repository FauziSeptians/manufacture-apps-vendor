'use client';

import { motion, useReducedMotion } from 'motion/react';
import { fadeUp } from '@/lib/motion';

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
