import { SectionLabel } from '@/components/atom/SectionLabel';
import { DrawLine } from '@/components/motion/ProcessProgress';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { SERVICES } from '@/data/content';

export default function ServiceSection() {
  return (
    <section
      id="layanan"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-16 gap-y-12 bg-[var(--paper)] px-[clamp(16px,4vw,64px)] pb-24"
    >
      <Reveal className="flex flex-col gap-5">
        <SectionLabel>02 — Layanan</SectionLabel>
        <h2 className="font-display m-0 text-[clamp(40px,5.4vw,80px)] leading-[0.98] font-normal text-[var(--ink)] uppercase">
          Pabrik tas Bandung untuk brand fashion &amp; merchandise.
        </h2>
        <p className="m-0 max-w-[440px] text-[var(--ink-muted)]">
          PT. Wartiwan Industri Nusantara adalah pabrik tas dan konveksi tas B2B
          &amp; OEM di Cibiru, Kota Bandung. Kami memproduksi tas custom untuk
          brand fashion, olahraga, dan merchandise perusahaan, dari pengembangan
          sampel sampai produksi massal.
        </p>
      </Reveal>

      <Stagger className="flex flex-col">
        {SERVICES.map((item) => (
          <StaggerItem key={item.n}>
            <DrawLine />
            <div className="flex items-baseline gap-5 py-[22px]">
              <div className="font-display min-w-[40px] text-[28px] leading-none text-[var(--ink)]">
                {item.n}
              </div>
              <div className="text-[17px] text-[var(--ink)]">{item.text}</div>
            </div>
          </StaggerItem>
        ))}
        <DrawLine />
      </Stagger>
    </section>
  );
}
