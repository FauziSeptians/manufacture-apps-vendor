import Link from 'next/link';
import { cn } from '@/lib/utils';

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'outline' | 'solid' | 'contact';
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  external?: boolean;
  download?: string;
}

export function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12L12 4M5 4h7v7" />
    </svg>
  );
}

export function PillButton({
  children,
  href,
  variant = 'outline',
  arrow = false,
  className,
  onClick,
  type = 'button',
  disabled = false,
  external = false,
  download,
}: PillButtonProps) {
  const baseClasses =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-[1.5px] px-[22px] text-[14px] leading-none font-medium transition-opacity duration-150';

  const variantClasses =
    variant === 'solid'
      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] hover:opacity-80'
      : variant === 'contact'
        ? 'border-[var(--contact-btn-bg)] bg-[var(--contact-btn-bg)] text-[var(--contact-btn-fg)] hover:opacity-80'
        : 'border-current bg-transparent hover:opacity-65';

  const classes = cn(
    baseClasses,
    variantClasses,
    disabled && 'cursor-not-allowed opacity-50',
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowUpRightIcon />}
    </>
  );

  if (href) {
    if (download) {
      return (
        <a href={href} download={download} className={classes}>
          {content}
        </a>
      );
    }
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(classes, 'cursor-pointer')}
    >
      {content}
    </button>
  );
}
