import type { Metadata } from 'next';
import Link from 'next/link';
import SafeImage from '@/components/atom/ImageOptimize';
import { PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { POSTS } from '@/data/post';

export const metadata: Metadata = {
  title: 'Berita & Studi Kasus Manufaktur Tas Bandung',
  description:
    'Kabar terbaru dan studi kasus kolaborasi brand fashion serta olahraga bersama pabrik tas PT. Wartiwan Industri Nusantara di Bandung, Jawa Barat.',
  alternates: {
    canonical: 'https://www.wartiwanindustri.com/news',
  },
  openGraph: {
    title: 'Berita & Studi Kasus | PT. Wartiwan Industri Nusantara',
    description:
      'Kolaborasi produksi tas bersama brand fashion nasional seperti 3Second, Greenlight, Mills, dan Tweely for Bag.',
    url: 'https://www.wartiwanindustri.com/news',
  },
};

export default function NewsIndexPage() {
  return (
    <div className="min-h-screen bg-[var(--paper)] px-[clamp(16px,4vw,64px)] py-20 text-[var(--ink)]">
      <div className="mb-8">
        <Link
          href="/#berita"
          className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65"
        >
          ← Kembali ke Beranda
        </Link>
      </div>

      <Reveal className="mb-14">
        <SectionLabel>Berita &amp; Studi Kasus</SectionLabel>
        <h1 className="font-display mt-3 text-[clamp(44px,7vw,104px)] leading-[0.95] font-normal uppercase">
          Kabar terbaru.
        </h1>
      </Reveal>

      <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
        {POSTS.map((post, idx) => (
          <StaggerItem key={post.id}>
            <Link
              href={`/news/${post.id}`}
              className={`group flex h-full flex-col justify-between gap-5 rounded-[4px] p-6 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.02] ${
                idx % 2 === 0
                  ? 'bg-[var(--silver-light)] text-[var(--ink)]'
                  : 'bg-[var(--gold)] text-[var(--on-gold)]'
              }`}
            >
              <div className="flex flex-col gap-4">
                <SectionLabel>
                  {post.category} · {post.date}
                </SectionLabel>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[var(--image-bg)]">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h2 className="font-display text-[32px] leading-[1.05] font-normal uppercase">
                  {post.title}
                </h2>
                <p className="m-0 text-[15px]">{post.excerpt}</p>
              </div>

              <div>
                <PillButton variant="outline" arrow>
                  Baca selengkapnya
                </PillButton>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
