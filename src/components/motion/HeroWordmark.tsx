'use client';

import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '@/lib/motion';

export function HeroWordmark({
  text = 'WARTIWAN',
  sr,
}: {
  text?: string;
  sr: string;
}) {
  const reduce = useReducedMotion();

  return (
    <h1 className="font-display flex w-full justify-center overflow-hidden text-[clamp(72px,21vw,330px)] leading-[0.95] font-normal tracking-[-0.01em] uppercase">
      <span className="sr-only">{sr}</span>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={reduce ? false : { y: '105%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 1, ease: EASE, delay: 0.2 + i * 0.06 }
          }
        >
          {ch}
        </motion.span>
      ))}
    </h1>
  );
}
