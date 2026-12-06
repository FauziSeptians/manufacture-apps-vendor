export default function Loading() {
  return (
    <div
      aria-live="polite"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-5 bg-[var(--paper)] px-6 text-[var(--ink)]"
    >
      <div className="font-display text-[clamp(36px,6vw,64px)] leading-none tracking-[0.02em] uppercase">
        Wartiwan
      </div>
      <div className="h-[3px] w-48 overflow-hidden rounded-full bg-[var(--silver)]">
        <div className="h-full w-1/2 animate-[loading-bar_1s_ease-in-out_infinite] bg-[var(--ink)]" />
      </div>
      <div className="text-[12px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase">
        Memuat halaman...
      </div>
    </div>
  );
}
