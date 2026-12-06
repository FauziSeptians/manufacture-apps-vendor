import { Reveal } from '@/components/motion/Reveal';

export default function FooterSection() {
  return (
    <footer className="bg-[var(--night)] px-[clamp(16px,4vw,64px)] pt-16 pb-8 text-[var(--day)]">
      <Reveal>
        <div
          aria-hidden="true"
          className="font-display text-[clamp(56px,16vw,240px)] leading-[0.9] tracking-[-0.01em] text-[var(--gold-on-dark)] uppercase"
        >
          Wartiwan
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap justify-between gap-x-12 gap-y-6 border-t border-[var(--night-line)] pt-6 text-[14px]">
        <div className="max-w-[340px] text-[var(--on-dark-muted)]">
          PT. Wartiwan Industri Nusantara. Pabrik tas dan konveksi tas B2B &amp;
          OEM di Bandung.
        </div>

        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <a
            href="https://instagram.com/wartiwanindustri"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 transition-opacity hover:opacity-65"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com/@wartiwanindustri"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 transition-opacity hover:opacity-65"
          >
            TikTok
          </a>
          <a
            href="https://linkedin.com/company/pt-wartiwan-industri-nusantara"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 transition-opacity hover:opacity-65"
          >
            LinkedIn
          </a>
        </div>

        <div className="text-[var(--on-dark-muted)]">
          © 2026 PT. Wartiwan Industri Nusantara
        </div>
      </div>
    </footer>
  );
}
