import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(goNext, 6500);
    return () => window.clearInterval(timer);
  }, [paused, goNext]);

  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#050507]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-[540px]">
            <p className="text-sm font-medium text-[#A78BFA] mb-4">Testimonials</p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              Trusted by leaders shipping ambitious work.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/[0.12] bg-white/[0.03] text-white hover:bg-white/[0.1] hover:border-white/25 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/[0.12] bg-white/[0.03] text-white hover:bg-white/[0.1] hover:border-white/25 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="overflow-hidden rounded-2xl glass-surface"
          >
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="w-full shrink-0 p-8 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[300px]"
                >
                  <div>
                    <Quote
                      className="w-8 h-8 text-[#8B5CF6]/70 mb-6"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <blockquote className="font-display text-lg sm:text-2xl lg:text-[26px] font-medium leading-[1.45] tracking-[-0.015em] text-white max-w-[46ch]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-base font-semibold text-white">{item.author}</p>
                      <p className="mt-1 text-sm text-[#9CA3B8]">
                        {item.role} · {item.company}
                      </p>
                    </div>
                    <p className="font-mono text-xs sm:text-[13px] text-[#93C5FD] tabular-nums">
                      {item.outcome}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Slide selector indicators */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View testimonial from ${item.author}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-9 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]'
                        : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                );
              })}
            </div>
            <p className="font-mono text-xs text-[#949CB4] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(count).padStart(2, '0')}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
