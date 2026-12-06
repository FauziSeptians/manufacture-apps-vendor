import Link from 'next/link';
import { notFound } from 'next/navigation';
import SafeImage from '@/components/atom/ImageOptimize';
import { ArrowUpRightIcon } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { POSTS } from '@/data/post';
import type { Dictionary } from '@/lib/dictionary';

export default function NewsDetailPage({
  id,
}: {
  id: string;
  dict?: Dictionary;
}) {
  const post = POSTS.find((p) => p.id === parseInt(id, 10));
  const otherPosts = POSTS.filter((p) => p.id !== parseInt(id, 10)).slice(0, 3);

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* Header Article */}
      <section className="border-b-[1.5px] border-[var(--line)] px-[clamp(16px,4vw,64px)] pt-14 pb-12">
        <div className="mb-8 flex flex-wrap gap-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65"
          >
            ← Kembali ke Beranda
          </Link>
          <Link
            href="/news"
            className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase transition-opacity hover:opacity-65"
          >
            Semua berita
          </Link>
        </div>

        <Reveal className="max-w-4xl">
          <SectionLabel>
            {post.category} · {post.date} · {post.author}
          </SectionLabel>
          <h1 className="font-display mt-4 text-[clamp(40px,6vw,84px)] leading-[0.98] font-normal uppercase">
            {post.title}
          </h1>
        </Reveal>
      </section>

      {/* Featured Image + Content */}
      <section className="px-[clamp(16px,4vw,64px)] py-16">
        <div className="mx-auto max-w-4xl">
          <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-[var(--silver-light)]">
            <SafeImage
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <article className="flex flex-col gap-6">
            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className="m-0 text-[18px] leading-[1.7] text-[var(--ink)]"
              >
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>

      {/* Other News */}
      <section className="border-t-[1.5px] border-[var(--line)] bg-[var(--silver-light)] px-[clamp(16px,4vw,64px)] py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Baca juga</SectionLabel>
            <h2 className="font-display mt-2 text-[clamp(36px,5vw,64px)] leading-[0.95] font-normal uppercase">
              Berita lainnya
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
          {otherPosts.map((other) => (
            <Link
              key={other.id}
              href={`/news/${other.id}`}
              className="group flex flex-col justify-between gap-4 rounded-[4px] bg-[var(--paper)] p-6 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.02]"
            >
              <div>
                <SectionLabel className="text-[var(--ink-muted)]">
                  {other.category} · {other.date}
                </SectionLabel>
                <h3 className="font-display mt-3 text-[28px] leading-[1.08] font-normal uppercase">
                  {other.title}
                </h3>
              </div>
              <div className="pt-2">
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] border-current px-[22px] text-[14px] leading-none font-medium transition-opacity group-hover:opacity-65">
                  <span>Baca selengkapnya</span>
                  <ArrowUpRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
