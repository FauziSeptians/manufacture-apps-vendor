import Link from 'next/link';
import { PillButton } from '@/components/atom/PillButton';
import { SectionLabel } from '@/components/atom/SectionLabel';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { POSTS } from '@/data/post';

export default function LatestPostSection() {
  // Menampilkan 2 berita utama dari sumber data POSTS
  const featuredPosts = POSTS.slice(0, 2);

  return (
    <section
      id="berita"
      className="bg-[var(--paper)] px-[clamp(16px,4vw,64px)] py-24 text-[var(--ink)]"
    >
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel>08 — Berita</SectionLabel>
          <h2 className="font-display mt-3 text-[clamp(44px,6vw,88px)] leading-[0.95] font-normal uppercase">
            Kabar
            <br />
            terbaru.
          </h2>
        </div>
        <PillButton href="/news" variant="outline" arrow>
          Semua berita
        </PillButton>
      </Reveal>

      <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        {featuredPosts.map((post, idx) => (
          <StaggerItem key={post.id}>
            <Link
              href={`/news/${post.id}`}
              className={`group flex min-h-[320px] flex-col justify-between gap-4 rounded-[4px] p-7 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.02] ${
                idx === 0
                  ? 'bg-[var(--silver-light)] text-[var(--ink)]'
                  : 'bg-[var(--gold)] text-[var(--on-gold)]'
              }`}
            >
              <SectionLabel>
                {post.category} · {post.date}
              </SectionLabel>

              <div className="flex flex-col gap-3">
                <h3 className="font-display text-[36px] leading-[1.05] font-normal uppercase">
                  {post.title}
                </h3>
                <p className="m-0 text-[15px]">{post.excerpt}</p>
                <div className="pt-1">
                  <span className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-current px-[22px] text-[14px] leading-none font-medium transition-opacity group-hover:opacity-65">
                    Baca selengkapnya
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
