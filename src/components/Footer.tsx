import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SERVICES, SITE } from '../data/siteConfig';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#040406]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 text-base font-display font-bold tracking-[0.06em] text-white whitespace-nowrap"
            >
              <BrandMark className="w-7 h-7" />
              <span>{SITE.brandName}</span>
            </a>
            <p className="mt-4 text-sm leading-[1.7] text-[#949CB4] max-w-[34ch]">
              Independent digital creative agency crafting refined websites, UI/UX systems,
              brand identities, and e-commerce flagships.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-sm font-medium text-[#C4B5FD] hover:text-white transition-colors"
            >
              {SITE.email}
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#9CA3B8]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white mb-4">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-[#9CA3B8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-[#9CA3B8]">
              {SITE.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8D95AD]">
          <p>
            © {SITE.copyrightYear} {SITE.brandName}. All rights reserved.
          </p>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
