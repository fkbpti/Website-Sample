import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Editorial clarity before ornament',
    detail: 'Hierarchy, contrast, and typography carry the story before a single visual effect is added.',
  },
  {
    index: '02',
    title: 'Engineering as part of design',
    detail: 'Interactions, responsive breakpoints, and performance budgets are decided together from day one.',
  },
  {
    index: '03',
    title: 'Measured commercial outcomes',
    detail: 'Every layout guides visitors toward clear inquiries, product discovery, or completed checkouts.',
  },
];

interface AboutProps {
  onContactUs: () => void;
}

export function About({ onContactUs }: AboutProps) {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#050507]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Text Column */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#A78BFA] mb-4">About Us</p>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                {SITE.brandName} blends studio art direction with disciplined frontend craft.
              </h2>
              <p className="mt-6 text-base leading-[1.72] text-[#B4B9C9] max-w-[54ch]">
                Founded as an independent digital creative agency, we partner with founders,
                product teams, and luxury brands to replace generic templates with distinctive
                digital experiences built for longevity.
              </p>
              <p className="mt-4 text-base leading-[1.72] text-[#949CB4] max-w-[54ch]">
                Every engagement stays senior-led from discovery workshop through launch QA.
                We keep teams small, communication direct, and source code spotless so your
                website performs effortlessly across every screen.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/[0.08] space-y-5">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-[2.25rem_1fr] gap-3 items-start"
                >
                  <span className="font-mono text-xs text-[#60A5FA] pt-1 tabular-nums">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-[1.6] text-[#949CB4]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onContactUs}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4B5FD] hover:text-white transition-colors group cursor-pointer"
              >
                <span>Start a conversation with our team</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </Reveal>

          {/* Studio Photography Column */}
          <Reveal delayMs={140} className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0C14] min-h-[360px] lg:min-h-full group">
              <SafeImage
                src={SITE.aboutImage}
                alt="SAMPLE WEBSITE studio interior at dusk with dark concrete walls and subtle violet lighting"
                fallbackTitle={`${SITE.brandName} Studio`}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-[#050507]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {SITE.brandName} Studio
                  </p>
                  <p className="mt-1 text-sm text-[#C6CBD9]">
                    {SITE.location}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#93C5FD] tabular-nums shrink-0">
                  Est. 2021
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
