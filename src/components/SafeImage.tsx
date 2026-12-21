import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'SAMPLE WEBSITE',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0e1020] via-[#17122f] to-[#0a1326] text-[#c4b5fd] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 mb-3 opacity-80" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#e2e8f0]/80 px-4 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
