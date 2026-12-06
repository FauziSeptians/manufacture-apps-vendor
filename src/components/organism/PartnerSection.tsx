import SafeImage from '@/components/atom/ImageOptimize';
import { PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { PARTNER_BRANDS } from '@/data/content';

export default function PartnerSection() {
  return (
    <section
      id="partner"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-16 gap-y-14 bg-[var(--partner-bg)] px-[clamp(16px,4vw,64px)] py-24 text-[var(--ink)]"
    >
      <Reveal className="flex flex-col gap-5">
        <SectionLabel>07 — Studi kasus</SectionLabel>
        <h2 className="font-display m-0 text-[clamp(44px,6vw,88px)] leading-[0.95] font-normal uppercase">
          Mills
          <br />× SEA Games 2025
        </h2>
        <p className="m-0 max-w-[420px]">
          Wartiwan memproduksi tas olahraga bersama Mills untuk event besar
          seperti SEA Games 2025, NPCI, dan kejuaraan dunia senam di Jakarta.
        </p>
        <div>
          <PillButton href="/news/2" variant="outline" arrow>
            Baca selengkapnya
          </PillButton>
        </div>
      </Reveal>

      <div>
        <Reveal>
          <SectionLabel className="mb-4">Dipercaya brand</SectionLabel>
        </Reveal>
        <Stagger className="grid grid-cols-3 border-t-[1.5px] border-l-[1.5px] border-[var(--line)]">
          {PARTNER_BRANDS.map((brand) => (
            <StaggerItem
              key={brand.name}
              className="group flex min-h-[104px] flex-col items-center justify-center gap-2 border-r-[1.5px] border-b-[1.5px] border-[var(--line)] p-3 text-center transition-colors duration-200 hover:bg-[var(--hover-tint)]"
            >
              <div className="relative h-10 w-24">
                <SafeImage
                  src={brand.logo}
                  alt={`Logo ${brand.name}`}
                  fill
                  compact
                  sizes="96px"
                  className="object-contain opacity-90 grayscale contrast-125 mix-blend-multiply dark:opacity-80 dark:invert dark:mix-blend-screen transition-transform duration-300 ease-out motion-safe:group-hover:scale-110"
                />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase">
                {brand.name}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
