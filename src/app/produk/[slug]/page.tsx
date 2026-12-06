import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import SafeImage from '@/components/atom/ImageOptimize';
import { PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { CATEGORIES } from '@/data/content';
import { product } from '@/data/product';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};

  const title = `Pabrik ${category.name} Custom Bandung & Jawa Barat`;
  const description = `${category.desc} Minimal order 50 pcs. Produksi OEM & B2B langsung di pabrik tas PT. Wartiwan Industri Nusantara Bandung, Jawa Barat.`;
  const canonicalUrl = `https://www.wartiwanindustri.com/produk/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [category.image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [category.image],
    },
  };
}

export default async function ProductCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const items = product[category.productKey] || [];
  const otherCategories = CATEGORIES.filter((c) => c.slug !== slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: 'https://www.wartiwanindustri.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category.name,
        item: `https://www.wartiwanindustri.com/produk/${category.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Script
        id={`breadcrumb-${category.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header Banner */}
      <section className="border-b-[1.5px] border-[var(--line)] bg-[var(--hero-bg)] px-[clamp(16px,4vw,64px)] py-16 text-[var(--hero-fg)]">
        <div className="mb-8">
          <Link
            href="/#produk"
            className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65"
          >
            ← Kembali ke Katalog
          </Link>
        </div>

        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel>
              {category.n} — Koleksi {category.name}
            </SectionLabel>
            <h1 className="font-display mt-3 text-[clamp(48px,8vw,120px)] leading-[0.95] font-normal uppercase">
              {category.name}
            </h1>
          </div>
          <div className="flex max-w-[440px] flex-col gap-4">
            <p className="m-0 text-[17px] leading-[1.5]">{category.desc}</p>
            <div className="text-[14px] font-medium">
              Minimal order 50 pcs · Custom bordir, sablon &amp; material
            </div>
            <div className="flex flex-wrap gap-3">
              <PillButton href="/#kontak" variant="solid">
                Minta Sampel {category.name}
              </PillButton>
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
      </section>

      {/* Product Grid */}
      <section className="px-[clamp(16px,4vw,64px)] py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <SectionLabel>{items.length} Artikel tersedia</SectionLabel>
          <span className="text-[14px] text-[var(--ink-muted)]">
            Semua artikel dapat disesuaikan spesifikasi &amp; brandingnya
          </span>
        </div>

        <Stagger
          gap={0.04}
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-6"
        >
          {items.map((item, idx) => (
            <StaggerItem key={item.title}>
              <article className="group flex h-full flex-col justify-between gap-4 rounded-[4px] border-[1.5px] border-[var(--line)] bg-[var(--paper)] p-4 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.015]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-[var(--silver-light)]">
                  <SafeImage
                    src={item.url}
                    alt={`${item.title} — ${category.name} PT Wartiwan Industri Nusantara`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2 pt-1">
                  <div className="flex items-center justify-between text-[12px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <span>MOQ 50 pcs</span>
                  </div>
                  <h2 className="font-display text-[28px] leading-none font-normal uppercase">
                    {item.title}
                  </h2>
                  <p className="m-0 line-clamp-3 text-[14px] text-[var(--ink-muted)]">
                    {item.description.id}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Other Categories */}
      <section className="border-t-[1.5px] border-[var(--line)] bg-[var(--silver-light)] px-[clamp(16px,4vw,64px)] py-16">
        <SectionLabel className="mb-6">Kategori lainnya</SectionLabel>
        <div className="flex flex-wrap gap-3">
          {otherCategories.map((cat) => (
            <PillButton key={cat.slug} href={`/produk/${cat.slug}`} arrow>
              {cat.name}
            </PillButton>
          ))}
        </div>
      </section>
    </div>
  );
}
