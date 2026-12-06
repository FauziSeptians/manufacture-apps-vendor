import SafeImage from '@/components/atom/ImageOptimize';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { VISION_MISSION } from '@/data/content';
import { TEAM_DATA } from '@/data/team';

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="bg-[var(--silver-light)] px-[clamp(16px,4vw,64px)] py-24 text-[var(--ink)]"
    >
      <Reveal>
        <SectionLabel>06 — Tentang</SectionLabel>
        <h2 className="font-display mt-3 mb-12 text-[clamp(44px,6vw,88px)] leading-[0.95] font-normal uppercase">
          Visi, misi,
          <br />
          dan tim kami.
        </h2>
      </Reveal>

      {/* Visi & Misi */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        <Reveal delay={0.05}>
          <div className="flex min-h-[300px] flex-col gap-4 rounded-[4px] bg-[var(--night)] p-8 text-[var(--day)] transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.015]">
            <SectionLabel className="text-[var(--gold-on-dark)]">
              {VISION_MISSION.vision.label}
            </SectionLabel>
            <h3 className="font-display text-[40px] leading-[1.05] font-normal uppercase">
              {VISION_MISSION.vision.title}
            </h3>
            <p className="m-0 text-[var(--on-dark-muted)]">
              {VISION_MISSION.vision.desc}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="flex min-h-[300px] flex-col gap-4 rounded-[4px] bg-[var(--gold)] p-8 text-[var(--on-gold)] transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.015]">
            <SectionLabel>{VISION_MISSION.mission.label}</SectionLabel>
            <h3 className="font-display text-[40px] leading-[1.05] font-normal uppercase">
              {VISION_MISSION.mission.title}
            </h3>
            <p className="m-0">{VISION_MISSION.mission.desc}</p>
          </div>
        </Reveal>
      </div>

      {/* Tim Kami */}
      <Reveal>
        <SectionLabel className="mt-18 mb-5">Tim kami</SectionLabel>
      </Reveal>

      <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-5">
        {TEAM_DATA.map((person) => (
          <StaggerItem key={person.name}>
            <figure className="group m-0 flex flex-col gap-3 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[var(--silver)]">
                <SafeImage
                  src={person.image}
                  alt={`${person.name} — ${person.role}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 15vw"
                  className="object-cover object-top grayscale transition-all duration-500 ease-out group-hover:grayscale-0 motion-safe:group-hover:scale-105"
                />
              </div>
              <figcaption>
                <div className="text-[17px] leading-[1.25] font-semibold text-[var(--ink)]">
                  {person.name}
                </div>
                <div className="text-[14px] text-[var(--ink-muted)]">
                  {person.role}
                </div>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
