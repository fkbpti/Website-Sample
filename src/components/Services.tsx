import {
  ArrowUpRight,
  Code2,
  Layers,
  Layout,
  Palette,
  ShoppingBag,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#93C5FD] transition-colors duration-200 group-hover:text-white';
  switch (name) {
    case 'layout':
      return <Layout className={iconClass} strokeWidth={1.6} />;
    case 'code':
      return <Code2 className={iconClass} strokeWidth={1.6} />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.6} />;
    case 'palette':
      return <Palette className={iconClass} strokeWidth={1.6} />;
    case 'bag':
      return <ShoppingBag className={iconClass} strokeWidth={1.6} />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#07080D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[520px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-[620px]">
            <p className="text-sm font-medium text-[#A78BFA] mb-4">Our Services</p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              End-to-end digital capabilities built around real business goals.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.65] text-[#949CB4] max-w-[360px]">
            Select any service below to pre-fill your project inquiry with the exact scope
            and typical delivery timeline.
          </p>
        </Reveal>

        {/* Asymmetric Bento Grid: 2 wide marquee cards + 3 focused cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {SERVICES.map((service, idx) => {
            const isWide = service.span === 'wide';
            return (
              <Reveal
                key={service.id}
                delayMs={idx * 70}
                className={
                  isWide
                    ? 'md:col-span-2 lg:col-span-3 flex'
                    : 'md:col-span-1 lg:col-span-2 flex'
                }
              >
                <article className="group relative w-full flex flex-col justify-between rounded-2xl p-7 sm:p-8 glass-surface transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:bg-white/[0.045] overflow-hidden">
                  {/* Subtle hover sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.09] group-hover:border-[#60A5FA]/40 group-hover:bg-gradient-to-br group-hover:from-[#7C3AED]/30 group-hover:to-[#2563EB]/30 transition-all duration-300">
                        <ServiceIcon name={service.iconName} />
                      </span>
                      <span className="font-mono text-xs text-[#949CB4] tabular-nums">
                        {service.number} · {service.timeline}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.015em] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#B4B9C9]">
                      {isWide ? service.fullDesc : service.shortDesc}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-white/[0.07] space-y-2 text-sm text-[#9CA3B8]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-[#93C5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inquire about {service.title}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
