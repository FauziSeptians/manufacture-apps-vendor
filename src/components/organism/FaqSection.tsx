import { SectionLabel } from '@/components/atom/SectionLabel';
import { DrawLine } from '@/components/motion/ProcessProgress';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { FAQ_ITEMS } from '@/data/content';

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-16 gap-y-12 bg-[var(--paper)] px-[clamp(16px,4vw,64px)] pb-24 text-[var(--ink)]"
    >
      <Reveal>
        <SectionLabel>09 — FAQ</SectionLabel>
        <h2 className="font-display mt-3 text-[clamp(44px,6vw,88px)] leading-[0.95] font-normal uppercase">
          Pertanyaan
          <br />
          umum.
        </h2>
      </Reveal>

      <Stagger className="flex flex-col">
        {FAQ_ITEMS.map((item) => (
          <StaggerItem key={item.q}>
            <DrawLine />
            <details className="py-5">
              <summary className="flex min-h-[44px] items-center justify-between gap-6 text-[18px] font-semibold text-[var(--ink)]">
                <span>{item.q}</span>
                <span className="plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 mb-0 max-w-[560px] text-[var(--ink-muted)]">
                {item.a}
              </p>
            </details>
          </StaggerItem>
        ))}
        <DrawLine />
      </Stagger>
    </section>
  );
}
