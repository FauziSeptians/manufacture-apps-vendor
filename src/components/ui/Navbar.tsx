'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { PillButton } from '@/components/atom/PillButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface NavMenu {
  key: string;
  title: string;
  route: string;
}

export default function NavbarComponent({
  menus,
}: {
  menus: NavMenu[];
  contactPerson?: string;
  dict?: unknown;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line-soft)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <nav
        aria-label="Navigasi utama"
        className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-[clamp(16px,4vw,64px)] py-4"
      >
        <Link
          href="/#top"
          className="font-display text-[30px] leading-none tracking-[0.02em] text-[var(--ink)] uppercase"
        >
          Wartiwan
        </Link>

        {/* Desktop Links (6 items) */}
        <div className="hidden items-center gap-7 text-[14px] font-medium text-[var(--ink)] md:flex">
          {menus.map((item) => (
            <Link
              key={item.key}
              href={item.route}
              className="py-2.5 transition-opacity hover:opacity-65"
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <PillButton
            href="/#kontak"
            variant="solid"
            className="hidden sm:inline-flex"
          >
            Minta Sampel
          </PillButton>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[var(--line)] text-[var(--ink)] md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[var(--line-soft)] bg-[var(--paper)] px-[clamp(16px,4vw,64px)] py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {menus.map((item) => (
              <Link
                key={item.key}
                href={item.route}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center text-[15px] font-medium text-[var(--ink)]"
              >
                {item.title}
              </Link>
            ))}
            <div className="pt-3">
              <PillButton
                href="/#kontak"
                variant="solid"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Minta Sampel
              </PillButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
