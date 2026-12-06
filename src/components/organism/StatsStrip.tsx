import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { STATS } from '@/data/content';

export default function StatsStrip() {
  return (
    <section
      aria-label="Angka utama"
      className="border-b-[1.5px] border-[var(--line)] bg-[var(--paper)]"
    >
      <Stagger className="grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, idx) => (
          <StaggerItem
            key={stat.label}
            className={`px-[clamp(16px,4vw,64px)] py-8 ${
              idx % 2 === 0 ? 'border-r-[1.5px] border-[var(--line)]' : ''
            } ${
              idx < 2 ? 'border-b-[1.5px] border-[var(--line)] lg:border-b-0' : ''
            } ${
              idx < 3 ? 'lg:border-r-[1.5px] lg:border-[var(--line)]' : ''
            }`}
          >
            <div className="font-display text-[clamp(44px,5vw,64px)] leading-none text-[var(--ink)]">
              {stat.value}
            </div>
            <div className="mt-1 text-[14px] text-[var(--ink-muted)]">
              {stat.label}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
