import { SectionLabel } from '@/components/atom/SectionLabel';
import { ProcessProgress } from '@/components/motion/ProcessProgress';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { PROCESS_STEPS } from '@/data/content';

export default function ProcessSection() {
  return (
    <section
      id="proses"
      className="bg-[var(--night)] px-[clamp(16px,4vw,64px)] py-24 text-[var(--day)]"
    >
      <Reveal>
        <SectionLabel>03 — Proses</SectionLabel>
        <h2 className="font-display mt-3 mb-10 text-[clamp(44px,7vw,104px)] leading-[0.95] font-normal uppercase">
          Dari brief
          <br />
          sampai kirim.
        </h2>
      </Reveal>

      <ProcessProgress />

      <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-0">
        {PROCESS_STEPS.map((step) => (
          <StaggerItem
            key={step.n}
            className="flex flex-col gap-4 border-t-[1.5px] border-[var(--gold-on-dark)] py-6 pr-6"
          >
            <div className="font-display text-[64px] leading-none text-[var(--gold-on-dark)]">
              {step.n}
            </div>
            <h3 className="font-display text-[28px] leading-[1.1] font-normal uppercase">
              {step.title}
            </h3>
            <p className="m-0 text-[15px] text-[var(--on-dark-muted)]">
              {step.desc}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
