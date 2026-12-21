import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreProjects: () => void;
  onContactUs: () => void;
}

export function Hero({ onExploreProjects, onContactUs }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#050507] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Background generated obsidian sculpture with gentle ambient float */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute inset-0 float-slow scale-[1.03]">
          <SafeImage
            src={SITE.heroImage}
            alt="Smoked obsidian glass monoliths illuminated by purple and electric blue light"
            loading="eager"
            fallbackTitle={SITE.brandName}
            className="w-full h-full object-cover object-[72%_center] opacity-75"
          />
        </div>
        {/* Animated violet & electric blue aurora gradient layers */}
        <div
          aria-hidden="true"
          className="aurora-a absolute -top-28 -left-24 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28)_0%,rgba(124,58,237,0)_68%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="aurora-b absolute bottom-0 right-0 w-[680px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.26)_0%,rgba(37,99,235,0)_70%)] blur-3xl"
        />
        {/* Measured scrim ensuring crisp >= 4.5:1 contrast across text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050507]/95 via-[#050507]/72 to-[#050507]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/55"
        />
      </div>

      {/* Subtle floating geometric glass accents */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute right-[10%] top-[24%] w-28 h-28 rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.06] to-transparent backdrop-blur-md float-delayed rotate-12"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute right-[24%] bottom-[22%] w-16 h-16 rounded-xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#7C3AED]/15 to-[#3B82F6]/10 backdrop-blur-md float-slow -rotate-6"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-[760px]">
          <p
            className="hero-reveal text-sm font-medium tracking-[0.08em] text-[#C4B5FD] mb-5"
            style={{ animationDelay: '120ms' }}
          >
            {SITE.brandName} · Digital Creative Agency
          </p>

          <h1
            className="hero-reveal font-display text-[clamp(2.35rem,5.4vw,4.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
            style={{ animationDelay: '240ms' }}
          >
            Digital flagships crafted for brands that{' '}
            <span className="gradient-text">refuse to blend in.</span>
          </h1>

          <p
            className="hero-reveal mt-7 max-w-[580px] text-base sm:text-lg leading-[1.68] text-[#B4B9C9]"
            style={{ animationDelay: '380ms' }}
          >
            We design and engineer high-speed websites, visual identities, UI/UX systems,
            and e-commerce storefronts with measurable business outcomes and lasting craft.
          </p>

          <div
            className="hero-reveal mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '520ms' }}
          >
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white gradient-btn whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white glass-panel hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4 text-[#93C5FD]" />
            </button>
          </div>

          <div
            className="hero-reveal mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-[600px]"
            style={{ animationDelay: '660ms' }}
          >
            <div>
              <p className="font-mono text-2xl sm:text-[26px] font-medium text-white tabular-nums">
                94+
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#949CB4]">
                Websites & brands launched
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-[26px] font-medium text-white tabular-nums">
                0.8s
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#949CB4]">
                Target median page load
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-2xl sm:text-[26px] font-medium text-white tabular-nums">
                48h
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#949CB4]">
                Senior team reply window
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
