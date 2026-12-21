import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface PortfolioProps {
  onStartSimilar: (serviceLabel: string, projectTitle: string) => void;
}

function BespokeProjectArtwork({
  variant,
}: {
  variant: 'design-system' | 'commerce-engine';
}) {
  if (variant === 'design-system') {
    return (
      <div className="w-full h-full bg-[radial-gradient(circle_at_25%_20%,rgba(124,58,237,0.3),transparent_58%),radial-gradient(circle_at_80%_80%,rgba(37,99,235,0.28),transparent_55%),#090B13] flex items-center justify-center p-6 sm:p-10">
        <svg
          viewBox="0 0 560 320"
          className="w-full h-full max-w-[520px]"
          aria-hidden="true"
        >
          <rect
            x="18"
            y="22"
            width="524"
            height="276"
            rx="16"
            fill="#0E111D"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
          />
          <rect x="44" y="52" width="140" height="10" rx="5" fill="url(#dsGrad)" />
          <rect x="44" y="76" width="210" height="7" rx="3.5" fill="rgba(255,255,255,0.2)" />
          <rect x="44" y="114" width="150" height="84" rx="10" fill="#14182A" stroke="rgba(139,92,246,0.35)" />
          <rect x="60" y="132" width="44" height="44" rx="8" fill="url(#dsGrad)" fillOpacity="0.85" />
          <rect x="116" y="138" width="60" height="8" rx="4" fill="rgba(255,255,255,0.75)" />
          <rect x="116" y="156" width="42" height="6" rx="3" fill="rgba(255,255,255,0.3)" />

          <rect x="208" y="114" width="150" height="84" rx="10" fill="#14182A" stroke="rgba(59,130,246,0.35)" />
          <rect x="224" y="132" width="118" height="10" rx="5" fill="rgba(255,255,255,0.18)" />
          <rect x="224" y="152" width="84" height="8" rx="4" fill="#60A5FA" fillOpacity="0.7" />
          <rect x="224" y="170" width="102" height="8" rx="4" fill="rgba(255,255,255,0.12)" />

          <rect x="372" y="114" width="144" height="84" rx="10" fill="#14182A" stroke="rgba(255,255,255,0.1)" />
          <circle cx="410" cy="156" r="22" fill="none" stroke="url(#dsGrad)" strokeWidth="5" />
          <rect x="444" y="142" width="54" height="7" rx="3.5" fill="rgba(255,255,255,0.7)" />
          <rect x="444" y="159" width="38" height="6" rx="3" fill="rgba(255,255,255,0.3)" />

          <rect x="44" y="216" width="218" height="54" rx="10" fill="#14182A" stroke="rgba(255,255,255,0.08)" />
          <rect x="64" y="238" width="46" height="10" rx="5" fill="#7C3AED" />
          <rect x="118" y="238" width="46" height="10" rx="5" fill="#4F46E5" />
          <rect x="172" y="238" width="46" height="10" rx="5" fill="#2563EB" />

          <rect x="278" y="216" width="238" height="54" rx="10" fill="#14182A" stroke="rgba(255,255,255,0.08)" />
          <rect x="298" y="239" width="140" height="8" rx="4" fill="rgba(255,255,255,0.16)" />
          <rect x="298" y="239" width="102" height="8" rx="4" fill="url(#dsGrad)" />
          <rect x="454" y="232" width="42" height="22" rx="6" fill="rgba(96,165,250,0.22)" />
          <defs>
            <linearGradient id="dsGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[radial-gradient(circle_at_75%_20%,rgba(59,130,246,0.32),transparent_58%),radial-gradient(circle_at_20%_85%,rgba(124,58,237,0.25),transparent_55%),#080B14] flex items-center justify-center p-6 sm:p-10">
      <svg
        viewBox="0 0 560 320"
        className="w-full h-full max-w-[520px]"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="22"
          width="524"
          height="276"
          rx="16"
          fill="#0C101C"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
        />
        <line x1="48" y1="242" x2="512" y2="242" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <line x1="48" y1="184" x2="512" y2="184" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="48" y1="126" x2="512" y2="126" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 6" />

        <path
          d="M48 228 C128 214, 168 176, 232 152 C296 128, 344 134, 412 88 C452 62, 484 56, 512 52 L512 242 L48 242 Z"
          fill="url(#ceArea)"
        />
        <path
          d="M48 228 C128 214, 168 176, 232 152 C296 128, 344 134, 412 88 C452 62, 484 56, 512 52"
          fill="none"
          stroke="url(#ceLine)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="232" cy="152" r="6" fill="#0C101C" stroke="#8B5CF6" strokeWidth="2.5" />
        <circle cx="412" cy="88" r="6" fill="#0C101C" stroke="#60A5FA" strokeWidth="2.5" />
        <rect x="48" y="48" width="136" height="44" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.09)" />
        <text x="64" y="69" fill="#93C5FD" fontSize="11" fontFamily="JetBrains Mono, monospace">
          LCP 0.8s
        </text>
        <text x="64" y="84" fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="Manrope, sans-serif">
          4G Mobile Benchmark
        </text>
        <rect x="48" y="256" width="84" height="8" rx="4" fill="rgba(255,255,255,0.16)" />
        <rect x="150" y="256" width="64" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
        <rect x="428" y="256" width="84" height="8" rx="4" fill="url(#ceLine)" />
        <defs>
          <linearGradient id="ceLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="ceArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Portfolio({ onStartSimilar }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="portfolio"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#050507]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-[580px]">
            <p className="text-sm font-medium text-[#A78BFA] mb-4">Our Portfolio</p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              Selected case studies built for clarity, speed, and presence.
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08]"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-sm'
                      : 'text-[#A6ADC2] hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delayMs={(index % 2) * 90}
              className={
                activeCategory === 'All' && project.span === 'large'
                  ? 'md:col-span-2'
                  : 'md:col-span-1'
              }
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group block w-full text-left rounded-2xl overflow-hidden glass-surface transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/20 cursor-pointer"
              >
                <div
                  className={`relative overflow-hidden bg-[#0B0D16] ${
                    activeCategory === 'All' && project.span === 'large'
                      ? 'aspect-[16/9] md:aspect-[21/9]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  {project.imageSrc ? (
                    <SafeImage
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                      <BespokeProjectArtwork
                        variant={project.artworkVariant ?? 'design-system'}
                      />
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050507]/80 via-[#050507]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  />

                  <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#050507]/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:bg-gradient-to-r group-hover:from-[#7C3AED] group-hover:to-[#2563EB] transition-all duration-200">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-[540px]">
                    <p className="text-xs font-medium text-[#A6ADC2]">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="mx-2 text-white/30">
                        ·
                      </span>
                      <span>{project.client}</span>
                      <span aria-hidden="true" className="mx-2 text-white/30">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </p>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-white group-hover:text-[#C4B5FD] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-[#9CA3B8]">
                      {project.summary}
                    </p>
                  </div>

                  <p className="font-mono text-xs sm:text-[13px] font-medium text-[#93C5FD] shrink-0 tabular-nums">
                    {project.metric}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020204]/80 backdrop-blur-xl"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B0D14] border border-white/[0.12] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#050507]/80 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full bg-[#070912] overflow-hidden">
              {selectedProject.imageSrc ? (
                <SafeImage
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  fallbackTitle={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BespokeProjectArtwork
                  variant={selectedProject.artworkVariant ?? 'design-system'}
                />
              )}
            </div>

            <div className="p-6 sm:p-9">
              <p className="text-xs sm:text-[13px] font-medium text-[#A6ADC2]">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </p>

              <h3
                id="case-study-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 font-mono text-sm text-[#93C5FD] tabular-nums">
                {selectedProject.metric}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#C4B5FD] mb-2">
                    The Challenge
                  </h4>
                  <p className="text-sm leading-[1.68] text-[#B4B9C9]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#93C5FD] mb-2">
                    The Outcome
                  </h4>
                  <p className="text-sm leading-[1.68] text-[#B4B9C9]">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <p className="text-xs sm:text-[13px] text-[#949CB4]">
                  Deliverables: {selectedProject.deliverables.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const { category, title } = selectedProject;
                    setSelectedProject(null);
                    const serviceMap: Record<PortfolioProject['category'], string> = {
                      'Web Design': 'Website Design',
                      'Web Development': 'Web Development',
                      'UI/UX Design': 'UI/UX Design',
                      Branding: 'Branding',
                      'E-commerce': 'E-commerce Development',
                    };
                    onStartSimilar(serviceMap[category], title);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white gradient-btn whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Build a similar project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
