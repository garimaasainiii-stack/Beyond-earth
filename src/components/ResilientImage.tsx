import { useState } from 'react';
import { Orbit } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-80 object-cover',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container flex flex-col items-center justify-center gap-3 px-6 text-center`}
      >
        <Orbit className="w-8 h-8 text-primary/70" aria-hidden="true" />
        <span className="font-mono text-xs tracking-wider uppercase text-on-surface-variant">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
