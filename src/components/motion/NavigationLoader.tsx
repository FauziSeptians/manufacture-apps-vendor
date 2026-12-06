'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function NavigationLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Selesaikan loading setiap kali route/pathname berubah
    setLoading(false);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = (e.target as HTMLElement | null)?.closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (
        !href ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#') ||
        target.getAttribute('target') === '_blank'
      ) {
        return;
      }

      // Abaikan jika link hanya ke anchor di halaman yang sama
      const targetPath = href.split('#')[0] || '/';
      if (targetPath === pathname) return;

      setLoading(true);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname]);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 6000);
    return () => clearTimeout(timer);
  }, [loading]);

  if (!loading) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Memuat halaman"
      className="pointer-events-none fixed inset-0 z-[100]"
    >
      {/* Top Progress Bar */}
      <div className="fixed top-0 right-0 left-0 h-[3px] overflow-hidden bg-[var(--line-soft)]">
        <div className="h-full w-1/2 animate-[loading-bar_1s_ease-in-out_infinite] bg-[var(--gold)]" />
      </div>

      {/* Subtle Bottom-Right Indicator */}
      <div className="fixed right-6 bottom-6 flex items-center gap-3 rounded-full border-[1.5px] border-[var(--gold-on-dark)] bg-[var(--night)] px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] text-[var(--day)] uppercase shadow-lg">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--gold-on-dark)]" />
        <span>Memuat halaman...</span>
      </div>
    </div>
  );
}
