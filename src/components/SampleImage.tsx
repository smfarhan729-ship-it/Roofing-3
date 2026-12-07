import { useState } from 'react';
import { Home } from 'lucide-react';

interface SampleImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  notePosition?: 'bottom-right' | 'bottom-left' | 'top-right';
  priority?: boolean;
}

export function SampleImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  notePosition = 'bottom-right',
  priority = false,
}: SampleImageProps) {
  const [failed, setFailed] = useState(false);

  const notePosClass =
    notePosition === 'bottom-left'
      ? 'bottom-3 left-3'
      : notePosition === 'top-right'
        ? 'top-3 right-3'
        : 'bottom-3 right-3';

  return (
    <div className={`relative overflow-hidden bg-[#223529] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-2 bg-[#1D2D23] px-6 text-center text-[#D4DDD6]">
          <Home className="h-7 w-7 text-[#B8862B]" aria-hidden="true" />
          <span className="font-display text-lg tracking-wide text-[#F3F4EF]">
            S &amp; S Roofing
          </span>
          <span className="max-w-xs text-xs text-[#C7D0C9]">{alt}</span>
        </div>
      )}
      <span
        className={`pointer-events-none absolute z-10 rounded-[4px] bg-[#18261D]/80 px-2 py-0.5 text-[11px] font-medium tracking-wide text-[#F3F4EF]/90 backdrop-blur-xs ${notePosClass}`}
      >
        Sample image
      </span>
    </div>
  );
}
