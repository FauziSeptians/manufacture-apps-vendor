import { SectionLabel } from '@/components/atom/SectionLabel';
import { DrawLine } from '@/components/motion/ProcessProgress';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { HIGHLIGHT_MATERIALS } from '@/data/content';

export default function MaterialSection() {
  return (
    <section
      id="material"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-16 gap-y-14 bg-[var(--paper)] px-[clamp(16px,4vw,64px)] py-24"
    >
      <Reveal>
        <SectionLabel>04 — Material</SectionLabel>
        <h2 className="font-display mt-3 mb-6 text-[clamp(44px,6vw,88px)] leading-[0.95] font-normal text-[var(--ink)] uppercase">
          Material teknis,
          <br />
          jahitan presisi.
        </h2>
        <p className="m-0 max-w-[420px] text-[var(--ink-muted)]">
          Kami memakai material Cordura dan aksesoris YKK serta acetal untuk tas
          yang tahan dipakai harian.
        </p>
      </Reveal>

      <Stagger className="flex flex-col">
        {HIGHLIGHT_MATERIALS.map((mat) => (
          <StaggerItem key={mat.name}>
            <DrawLine />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-6">
              <div className="font-display text-[36px] leading-none text-[var(--ink)] uppercase">
                {mat.name}
              </div>
              <div className="max-w-[300px] text-[15px] text-[var(--ink-muted)]">
                {mat.desc}
              </div>
            </div>
          </StaggerItem>
        ))}
        <DrawLine />
      </Stagger>
    </section>
  );
}
