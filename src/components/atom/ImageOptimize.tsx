'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

type SafeImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  className?: string;
  wrapperClassName?: string;
  compact?: boolean;
  onClick?: () => void;
};

export function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  quality = 90,
  className = '',
  wrapperClassName = '',
  compact = false,
  onClick,
}: SafeImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);

    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setIsLoaded(true);
      } else {
        setHasError(true);
      }
    }
  }, [src]);

  const content = (
    <>
      {/* Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 animate-pulse bg-[var(--silver)]/70"
        />
      )}

      {/* Error Fallback */}
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            'flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--silver-light)] p-3 text-center text-[var(--ink-muted)]',
            fill && 'absolute inset-0'
          )}
        >
          <ImageOff
            size={compact ? 18 : 28}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          {!compact && (
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase">
              Gambar tidak tersedia
            </span>
          )}
        </div>
      ) : (
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill={fill}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          sizes={sizes}
          priority={priority}
          quality={quality}
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true);
            setIsLoaded(true);
          }}
          onClick={onClick}
          className={cn(
            className,
            'transition-[opacity,transform] duration-500 ease-out',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />
      )}
    </>
  );

  if (fill) {
    return content;
  }

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      {content}
    </div>
  );
}

export default SafeImage;
