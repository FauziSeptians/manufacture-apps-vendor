import { HeroWordmark } from '@/components/motion/HeroWordmark';
import { Reveal } from '@/components/motion/Reveal';
import { PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';

export default function HeroSection() {
  return (
    <>
      <section
        id="top"
        className="flex flex-col items-center overflow-hidden bg-[var(--hero-bg)] px-[clamp(16px,4vw,64px)] pt-10 pb-14 text-[var(--hero-fg)]"
      >
        <Reveal delay={0.05}>
          <SectionLabel className="text-center">
            Pabrik Tas Bandung · OEM &amp; B2B
          </SectionLabel>
        </Reveal>
        <div className="mt-2 w-full text-[var(--hero-word)]">
          <HeroWordmark
            text="WARTIWAN"
            sr="Wartiwan — Pabrik Tas Bandung untuk Brand Fashion"
          />
        </div>
      </section>

      {/* Strip Intro */}
      <section className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 border-b-[1.5px] border-[var(--line)] bg-[var(--paper)] px-[clamp(16px,4vw,64px)] py-14">
        <Reveal delay={0.1} className="flex max-w-[600px] flex-col gap-2.5">
          <p className="m-0 text-[clamp(20px,2.2vw,28px)] leading-[1.35] text-[var(--ink)]">
            Pabrik tas untuk brand fashion. Dari sampel sampai produksi massal,
            di satu tempat.
          </p>
          <div className="text-[14px] text-[var(--ink-muted)]">
            Minimal order 50 pcs · Kapasitas 10.000+ unit per bulan
          </div>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-wrap gap-3">
          <PillButton href="#kontak" variant="solid">
            Minta Sampel
          </PillButton>
          <PillButton href="#produk" variant="outline">
            Lihat Katalog
          </PillButton>
          <PillButton
            href="/katalog-wartiwan.pdf"
            download="Katalog-Wartiwan-Industri-Nusantara.pdf"
            variant="outline"
            arrow
          >
            Unduh Katalog PDF
          </PillButton>
        </Reveal>
      </section>
    </>
  );
}
