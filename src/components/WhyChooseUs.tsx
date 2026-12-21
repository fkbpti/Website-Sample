import { Compass, Layers, ShieldCheck, Zap } from 'lucide-react';
import { SITE, STATS, WHY_FEATURES, type WhyFeature } from '../data/siteConfig';
import { AnimatedCounter, Reveal } from './Reveal';

function FeatureIcon({ name }: { name: WhyFeature['iconName'] }) {
  const cls = 'w-5 h-5 text-[#C4B5FD]';
  switch (name) {
    case 'compass':
      return <Compass className={cls} strokeWidth={1.6} />;
    case 'zap':
      return <Zap className={cls} strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.6} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.6} />;
  }
}

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#07080D] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-[580px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="max-w-[650px] mb-14">
          <p className="text-sm font-medium text-[#A78BFA] mb-4">Why Choose Us</p>
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
            Precision execution designed for long-term confidence.
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#9CA3B8]">
            {SITE.brandName} combines clear project leadership, lean engineering, and
            thoughtful visual restraint so launches stay predictable and fast.
          </p>
        </Reveal>

        {/* Animated Statistics Row */}
        <Reveal className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.09] py-10 sm:py-12 gap-y-8 gap-x-6 mb-14">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <p className="font-display text-[clamp(2.1rem,3.8vw,3.15rem)] font-bold tracking-[-0.03em] gradient-text tabular-nums leading-none">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm sm:text-[15px] font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-xs sm:text-[13px] leading-[1.5] text-[#949CB4]">
                {stat.context}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {WHY_FEATURES.map((feature, idx) => (
            <Reveal key={feature.title} delayMs={idx * 75} className="flex">
              <div className="group w-full rounded-2xl p-7 sm:p-8 glass-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED]/18 to-[#3B82F6]/18 border border-white/[0.1] mb-5">
                  <FeatureIcon name={feature.iconName} />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-[-0.01em]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#A9B0C5]">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
