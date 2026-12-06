import SafeImage from '@/components/atom/ImageOptimize';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { FACILITIES_HIGHLIGHT } from '@/data/content';

const TONE_MAP = {
  silver: 'bg-[var(--silver)]',
  'silver-light': 'bg-[var(--silver-light)]',
  gold: 'bg-[var(--gold)]',
};

export default function FacilitySection() {
  return (
    <section
      id="fasilitas"
      className="bg-[var(--paper)] px-[clamp(16px,4vw,64px)] pb-24"
    >
      <Reveal>
        <SectionLabel>05 — Fasilitas</SectionLabel>
        <h2 className="font-display mt-3 mb-10 text-[clamp(44px,6vw,88px)] leading-[0.95] font-normal text-[var(--ink)] uppercase">
          Semua dikerjakan
          <br />
          di satu pabrik.
        </h2>
      </Reveal>

      <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5">
        {FACILITIES_HIGHLIGHT.map((item) => (
          <StaggerItem key={item.title}>
            <figure className="group m-0 flex flex-col gap-3.5 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1">
              <Parallax
                distance={32}
                className={`relative aspect-[4/5] w-full overflow-hidden rounded-[4px] ${TONE_MAP[item.tone]}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                />
              </Parallax>
              <figcaption>
                <div className="font-display text-[28px] leading-[1.1] text-[var(--ink)] uppercase">
                  {item.title}
                </div>
                <div className="mt-1.5 text-[15px] text-[var(--ink-muted)]">
                  {item.desc}
                </div>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
