import Link from 'next/link';
import SafeImage from '@/components/atom/ImageOptimize';
import { ArrowUpRightIcon, PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { CATEGORIES, type CategoryItem } from '@/data/content';

const TONE_MAP: Record<CategoryItem['tone'], string> = {
  gold: 'bg-[var(--gold)] text-[var(--on-gold)]',
  'silver-light': 'bg-[var(--silver-light)] text-[var(--ink)]',
  silver: 'bg-[var(--silver)] text-[var(--ink)]',
};

export default function CatalogSection() {
  return (
    <section
      id="produk"
      className="bg-[var(--paper)] px-[clamp(16px,4vw,64px)] py-24"
    >
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel>01 — Katalog</SectionLabel>
          <h2 className="font-display mt-3 text-[clamp(44px,7vw,104px)] leading-[0.95] font-normal text-[var(--ink)] uppercase">
            Tas untuk
            <br />
            brand Anda.
          </h2>
        </div>
        <div className="flex max-w-[380px] flex-col gap-4">
          <p className="m-0 text-[var(--ink-muted)]">
            Delapan lini tas, semuanya bisa dibuat custom sesuai desain dan
            spesifikasi brand. Minimal order 50 pcs per artikel.
          </p>
          <div>
            <PillButton
              href="/katalog-wartiwan.pdf"
              download="Katalog-Wartiwan-Industri-Nusantara.pdf"
              variant="outline"
              arrow
            >
              Unduh Katalog PDF
            </PillButton>
          </div>
        </div>
      </Reveal>

      <Stagger
        gap={0.05}
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-5"
      >
        {CATEGORIES.map((category) => (
          <StaggerItem key={category.slug}>
            <Link
              href={`/produk/${category.slug}`}
              className={`group flex min-h-[420px] flex-col justify-between gap-5 rounded-[4px] p-5 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.02] ${TONE_MAP[category.tone]}`}
            >
              <div className="flex items-center justify-between text-[13px] font-medium tracking-[0.08em] uppercase">
                <span>{category.n}</span>
                <span>MOQ 50 pcs</span>
              </div>

              <Parallax
                distance={20}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-[var(--image-bg)]"
              >
                <SafeImage
                  src={category.image}
                  alt={`${category.name} — Produksi PT Wartiwan Industri Nusantara`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Parallax>

              <div className="flex flex-col gap-3">
                <h3 className="font-display text-[44px] leading-none font-normal uppercase">
                  {category.name}
                </h3>
                <p className="m-0 text-[15px] leading-[1.45]">
                  {category.desc}
                </p>
                <div className="pt-1">
                  <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] border-current px-[22px] text-[14px] leading-none font-medium transition-opacity group-hover:opacity-65">
                    <span>Lihat koleksi</span>
                    <ArrowUpRightIcon />
                  </span>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
