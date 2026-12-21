import { useEffect, useState } from 'react';
import { SITE } from '../data/siteConfig';
import { BrandMark } from './BrandMark';

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 880);
    const doneTimer = window.setTimeout(() => onComplete(), 1450);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] ${
        exiting ? 'loader-exit pointer-events-none' : ''
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <BrandMark className="w-10 h-10" />
        <p className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-white">
          {SITE.brandName}
        </p>
        <div className="w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-full loader-bar bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#3B82F6]" />
        </div>
      </div>
    </div>
  );
}
