export const SITE = {
  brandName: 'SAMPLE WEBSITE',
  tagline: 'Digital Creative Agency',
  copyrightYear: 2026,
  email: 'hello@samplewebsite.agency',
  whatsappNumber: '15550192834',
  whatsappPrefill:
    'Hello SAMPLE WEBSITE, I would like to discuss a new digital project.',
  phoneDisplay: '+1 (555) 019-2834',
  location: 'New York · London · Remote Worldwide',
  hours: 'Mon – Fri, 9:00 AM – 6:30 PM EST',
  heroImage: '/src/assets/images/hero_agency_sculpture_1797843429645.jpg',
  aboutImage: '/src/assets/images/about_creative_studio_1797843429201.jpg',
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
    { label: 'X', href: 'https://x.com' },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#testimonials' },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  timeline: string;
  span: 'wide' | 'standard';
  iconName: 'layout' | 'code' | 'layers' | 'palette' | 'bag';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    number: '01',
    title: 'Website Design',
    shortDesc:
      'Editorial visual systems and conversion-focused marketing sites built with distinct typographic authority.',
    fullDesc:
      'Every flagship site begins with visual direction, responsive grid architecture, and motion choreography designed to hold attention and clarify your offer across desktop, tablet, and mobile viewports.',
    deliverables: [
      'Art Direction & Moodboards',
      'Responsive Desktop & Mobile Layouts',
      'Interactive Prototype Walkthrough',
    ],
    timeline: '3–5 weeks',
    span: 'wide',
    iconName: 'layout',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    shortDesc:
      'Clean, fast frontend and full-stack engineering optimized for accessibility, SEO, and sub-second page loads.',
    fullDesc:
      'We engineer resilient codebases with semantic HTML5, modern CSS architecture, and modular JavaScript—zero bloated templates and strict Core Web Vitals targets.',
    deliverables: [
      'Frontend & API Architecture',
      'Performance & SEO Optimization',
      'Cross-Browser QA & Launch',
    ],
    timeline: '4–8 weeks',
    span: 'standard',
    iconName: 'code',
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    shortDesc:
      'Research-backed product interfaces, component libraries, and user journeys built for clarity and retention.',
    fullDesc:
      'We turn complex workflows into intuitive screens supported by scalable design tokens, interactive states, and usability validation before engineering begins.',
    deliverables: [
      'Information Architecture & Flows',
      'Figma Design System & Tokens',
      'Usability Testing & Handoff',
    ],
    timeline: '3–6 weeks',
    span: 'standard',
    iconName: 'layers',
  },
  {
    id: 'branding',
    number: '04',
    title: 'Branding',
    shortDesc:
      'Visual identities, logotypes, color architecture, and brand guidelines built to stay coherent everywhere.',
    fullDesc:
      'From mark construction and typographic pairings to packaging direction and digital playbooks, we shape cohesive identities that distinguish your company at first glance.',
    deliverables: [
      'Logo Suite & Mark Geometry',
      'Typography & Palette System',
      'Digital Brand Guidelines Book',
    ],
    timeline: '3–4 weeks',
    span: 'standard',
    iconName: 'palette',
  },
  {
    id: 'ecommerce-development',
    number: '05',
    title: 'E-commerce Development',
    shortDesc:
      'High-converting online flagship stores with refined product storytelling, rapid filtering, and frictionless checkout.',
    fullDesc:
      'We build custom storefronts designed for luxury and direct-to-consumer brands—integrating inventory logic, responsive product galleries, and streamlined checkout flows built to lift average order value.',
    deliverables: [
      'Custom Storefront & PDP Templates',
      'Cart, Checkout & Search UX',
      'Analytics & Conversion Setup',
    ],
    timeline: '5–10 weeks',
    span: 'wide',
    iconName: 'bag',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Web Design'
  | 'Web Development'
  | 'UI/UX Design'
  | 'Branding'
  | 'E-commerce';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  client: string;
  summary: string;
  challenge: string;
  outcome: string;
  metric: string;
  deliverables: string[];
  imageSrc: string | null;
  imageAlt: string;
  artworkVariant?: 'design-system' | 'commerce-engine';
  span: 'large' | 'standard';
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Web Design',
  'Web Development',
  'UI/UX Design',
  'Branding',
  'E-commerce',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'meridian-capital-dashboard',
    title: 'Meridian Analytics Platform',
    category: 'UI/UX Design',
    year: '2026',
    client: 'Meridian Financial Group',
    summary:
      'A dark-mode institutional portfolio workbench uniting real-time equity curves, risk overlays, and reporting flows.',
    challenge:
      'Analysts were switching between four legacy browser tools to compare asset performance, slowing client briefing prep.',
    outcome:
      'Unified charting, keyboard navigation, and streamlined report exports cut daily portfolio review time significantly.',
    metric: '−38% Analyst Review Time in Q1',
    deliverables: ['UI/UX Architecture', 'Design System', 'Interactive Prototype'],
    imageSrc: '/src/assets/images/portfolio_fintech_platform_1797843428608.jpg',
    imageAlt: 'Matte black studio monitor displaying dark-mode financial analytics charts in blue and violet',
    span: 'large',
  },
  {
    id: 'noir-atelier-flagship',
    title: 'Noir Atelier Online Flagship',
    category: 'E-commerce',
    year: '2026',
    client: 'Noir Horology & Fragrance',
    summary:
      'An editorial direct-to-consumer storefront pairing museum-grade product photography with instant variant switching.',
    challenge:
      'Mobile shoppers abandoned checkout on a sluggish theme-based store that failed to reflect the luxury pricing tier.',
    outcome:
      'Rebuilt the storefront with optimized media, clear sizing guides, and a two-step checkout flow tuned for mobile speed.',
    metric: '+62% Mobile Conversion in 90 Days',
    deliverables: ['E-commerce Strategy', 'Custom Frontend', 'Checkout Optimization'],
    imageSrc: '/src/assets/images/portfolio_luxury_ecommerce_1797843431548.jpg',
    imageAlt: 'Sculptural matte black watch and dark smoked glass fragrance bottle on obsidian stone plinths',
    span: 'standard',
  },
  {
    id: 'kestrel-brand-system',
    title: 'Kestrel Bespoke Identity',
    category: 'Branding',
    year: '2025',
    client: 'Kestrel Industrial Design',
    summary:
      'Complete visual rebrand spanning embossed packaging, metallic foil print collateral, and a strict digital grid manual.',
    challenge:
      'Following European expansion, the company needed a unified identity that commanded trust across print and web touchpoints.',
    outcome:
      'Delivered a modular logo system, tactile packaging specifications, and a web-ready component kit for internal teams.',
    metric: '14 Global Markets Unified at Launch',
    deliverables: ['Brand Strategy', 'Visual Identity', 'Packaging & Print'],
    imageSrc: '/src/assets/images/portfolio_brand_identity_1797843431573.jpg',
    imageAlt: 'Matte black embossed luxury packaging box and charcoal stationery cards on dark basalt stone',
    span: 'standard',
  },
  {
    id: 'vesper-architects-site',
    title: 'Vesper Architecture Monograph',
    category: 'Web Design',
    year: '2026',
    client: 'Vesper Architectural Practice',
    summary:
      'A serene architectural portfolio structured around full-bleed dusk photography, project dossiers, and disciplined pacing.',
    challenge:
      'The previous site buried award-winning residential work under dense menus and inconsistent aspect ratios.',
    outcome:
      'Introduced a quiet editorial layout with rapid project filtering and streamlined private consultation booking.',
    metric: '+118% Qualified Inquiries in 6 Months',
    deliverables: ['Creative Direction', 'Editorial Web Design', 'Motion System'],
    imageSrc: '/src/assets/images/portfolio_architecture_web_1797843432111.jpg',
    imageAlt: 'Modern brutalist glass and blackened steel pavilion reflecting blue twilight in a still black pool',
    span: 'large',
  },
  {
    id: 'cobalt-component-kit',
    title: 'Cobalt Multi-Brand Design System',
    category: 'UI/UX Design',
    year: '2025',
    client: 'Cobalt Software Suite',
    summary:
      'A tokenized UI kit and documentation portal powering six product teams from a single accessible component specification.',
    challenge:
      'Disparate button styles, inconsistent spacing, and duplicate CSS inflated release QA cycles across product squads.',
    outcome:
      'Centralized semantic variables, WCAG AA contrast checks, and reusable templates cut UI handoff overhead sharply.',
    metric: '−44% Frontend QA Cycles per Release',
    deliverables: ['Token Architecture', 'Component Library', 'Documentation Site'],
    imageSrc: null,
    imageAlt: 'Cobalt Multi-Brand Design System modular interface architecture diagram',
    artworkVariant: 'design-system',
    span: 'standard',
  },
  {
    id: 'strata-commerce-engine',
    title: 'Strata Performance Web Build',
    category: 'Web Development',
    year: '2026',
    client: 'Strata Mobility Labs',
    summary:
      'High-speed headless marketing and dealer-locator web application built for instant regional routing and clean SEO.',
    challenge:
      'Heavy third-party scripts pushed mobile load times past 5 seconds, dragging organic search rankings down.',
    outcome:
      'Replaced legacy bundles with lean code-split rendering, structured schema markup, and streamlined asset compression.',
    metric: '0.8s Largest Contentful Paint on 4G',
    deliverables: ['Full-Stack Build', 'Core Web Vitals', 'Technical SEO'],
    imageSrc: null,
    imageAlt: 'Strata Performance Web Build speed architecture visual',
    artworkVariant: 'commerce-engine',
    span: 'standard',
  },
];

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const STATS: StatItem[] = [
  {
    value: 94,
    suffix: '+',
    label: 'Projects Delivered',
    context: 'Across web, brand & commerce since 2021',
  },
  {
    value: 99,
    suffix: '%',
    label: 'Performance Target',
    context: 'Median Lighthouse desktop speed score',
  },
  {
    value: 48,
    suffix: 'h',
    label: 'Response Window',
    context: 'Direct senior team reply on new inquiries',
  },
  {
    value: 14,
    suffix: '+',
    label: 'Countries Served',
    context: 'Remote-first collaboration across time zones',
  },
];

export interface WhyFeature {
  title: string;
  description: string;
  iconName: 'compass' | 'zap' | 'shield' | 'layers';
}

export const WHY_FEATURES: WhyFeature[] = [
  {
    title: 'Senior Craft, Zero Handoff Drift',
    description:
      'The designers and engineers who shape your concept build and polish the production site—keeping every pixel aligned with the original vision.',
    iconName: 'compass',
  },
  {
    title: 'Built for Real Speed & SEO',
    description:
      'Semantic HTML5, lean asset budgets, and compositor-only animations keep pages fast across desktop and mobile without sacrificing visual depth.',
    iconName: 'zap',
  },
  {
    title: 'Transparent Scopes & Ownership',
    description:
      'Clear milestones, documented deliverables, and clean source code you fully own—no hidden lock-in, opaque retainers, or unnecessary libraries.',
    iconName: 'shield',
  },
  {
    title: 'Systems That Scale With You',
    description:
      'Reusable typography scales, color tokens, and modular components make launching new campaigns or product pages fast long after handoff.',
    iconName: 'layers',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'claire-bennett',
    quote:
      'SAMPLE WEBSITE turned a fragmented set of product pages into a cohesive flagship that our enterprise prospects immediately take seriously. Our sales team saw clearer inbound briefs within the first month after launch.',
    author: 'Claire Bennett',
    role: 'VP of Marketing',
    company: 'Meridian Financial Group',
    outcome: 'Unified platform & +41% demo completion',
  },
  {
    id: 'omar-al-mansoor',
    quote:
      'Speed and visual restraint were non-negotiable for our watch and fragrance launch. Their engineering team stripped away every bottleneck while making the photography look sharper than anything we had shipped before.',
    author: 'Omar Al-Mansoor',
    role: 'Founder & Creative Director',
    company: 'Noir Atelier',
    outcome: '+62% mobile checkout conversion',
  },
  {
    id: 'hannah-lindqvist',
    quote:
      'Working directly with the lead designer and developer saved weeks of back-and-forth. Every revision arrived thoughtfully solved, documented, and tested across phones and wide monitors.',
    author: 'Hannah Lindqvist',
    role: 'Managing Partner',
    company: 'Vesper Architectural Practice',
    outcome: '+118% qualified project inquiries',
  },
  {
    id: 'daniel-okafor',
    quote:
      'The design system SAMPLE WEBSITE delivered cut our internal frontend QA overhead nearly in half. Six product squads now ship consistent dark and light views from one reliable source of truth.',
    author: 'Daniel Okafor',
    role: 'Head of Product Design',
    company: 'Cobalt Software Suite',
    outcome: '−44% UI QA time per sprint',
  },
];

export const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'Not sure yet',
] as const;
