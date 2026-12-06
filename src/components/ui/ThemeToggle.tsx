'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

export const THEME_STORAGE_KEY = 'theme';

/**
 * Skrip inisialisasi tema. Dijalankan inline di <head> (lihat app/layout.tsx)
 * SEBELUM halaman dirender, supaya tidak ada kilatan tema terang saat pengguna
 * memakai mode gelap. Urutan prioritas: pilihan tersimpan > preferensi sistem.
 * Pembacaan storage dipisah dari pembacaan preferensi sistem: bila storage
 * diblokir (error), tema tetap mengikuti sistem, bukan jatuh ke terang.
 */
export const THEME_INIT_SCRIPT = `(function(){var t=null;try{t=localStorage.getItem('${THEME_STORAGE_KEY}');}catch(e){}var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);})();`;

// Sumber kebenaran tema = class `dark` di <html>.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains('dark');
const getServerSnapshot = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Selama pengguna belum memilih manual, ikuti perubahan tema sistem.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(THEME_STORAGE_KEY)) return;
      } catch {
        /* storage tidak tersedia: tetap ikuti sistem */
      }
      document.documentElement.classList.toggle('dark', e.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      /* mode privat / storage diblokir: perubahan tetap berlaku untuk sesi ini */
    }
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      // Label statis + aria-pressed: pembaca layar mengumumkan "Mode gelap, ditekan/tidak".
      aria-pressed={isDark}
      aria-label="Mode gelap"
      className={cn(
        'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[var(--ink)] text-[var(--ink)] transition-opacity duration-150 hover:opacity-65',
        className
      )}
    >
      {isDark ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  );
}
