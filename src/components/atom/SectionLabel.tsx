import { cn } from '@/lib/utils';

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'text-[13px] font-medium tracking-[0.12em] uppercase',
        className
      )}
    >
      {children}
    </div>
  );
}
