/**
 * Portfolio Configuration
 * -----------------------
 * Edit the values below to personalize your portfolio.
 * To use your own Miku / Teto model photos, drop them into `public/images/`
 * and update `hero.media.defaultSrc` (Miku) and `hero.media.revealSrc` (Teto).
 */

export const portfolioData = {
  brand: {
    name: 'Lumora', // Replace with your name or studio name
    tagline: 'Bold ideas, shipped with quiet precision.',
    copyright: '© 2026 Lumora Studio. All rights reserved.',
  },

  nav: [
    { label: 'Home', target: 'home' },
    { label: 'Work', target: 'works' },
    { label: 'Services', target: 'services', hasCaret: true },
    { label: 'Studio', target: 'about' },
    { label: 'Careers', target: 'careers' },
    { label: 'Contact', target: 'contact', isModal: true },
  ],

  hero: {
    eyebrow: 'Independent Portfolio',
    watermark: 'LUMORA',
    headlineLines: ['Bold ideas,', 'shipped with', 'quiet precision'],
    ratingText: '200+ projects shipped',
    primaryCta: "Let's Talk",
    secondaryCta: 'View Work',
    media: {
      // Default visible 3D model (Miku)
      defaultModel: '/models/hatsune_miku_plushie.glb',
      defaultLabel: 'Hatsune Miku',
      // Hovered 3D model (Teto) -> switches when user hovers Miku
      hoverModel: '/models/kasane_teto_fatass_plush.glb',
      hoverLabel: 'Kasane Teto',
    },
    carousel: [
      { caption: 'Conversion design', title: 'Crafted to convert.' },
      { caption: 'Engineering', title: 'Built to scale.' },
      { caption: 'Brand systems', title: 'Designed to last.' },
    ],
    partnersTitle: 'Trusted by',
    partners: [
      'Kaido',
      'Northpeak',
      'Vellum',
      'Orbit',
      'Brightline',
      'Cobalt',
      'Mesa',
    ],
    footerLeft: 'Working since 2014',
    footerCenter: 'Remote-first, worldwide',
    footerRight: 'Scroll to explore',
  },

  about: {
    eyebrow: 'The Studio',
    globeCaption: 'A distributed team building across every time zone.',
    statementLead: 'We partner with ambitious teams to ship ',
    statementMuted:
      'digital products, brand systems, and the strategy that holds them together.',
    socialLabel: 'Find us online',
    socials: [
      { label: 'X / Twitter', href: '#contact', kind: 'x', primary: true },
      { label: 'Behance', href: '#works', kind: 'dot', primary: false },
      { label: 'Dribbble', href: '#works', kind: 'dot', primary: false },
    ],
    ctaLabel: 'About Us',
  },

  createBand: [
    { text: 'We', variant: 'light' },
    { text: 'Build', variant: 'accent' },
    { arrow: true, variant: 'dark' },
    { text: 'Better', variant: 'ghost' },
  ],

  portfolio: {
    eyebrow: 'Portfolio',
    heading: 'Selected Work',
    items: [
      {
        title: 'Aster Labs',
        category: 'Branding',
        year: '2025',
        description:
          'A complete identity and go-to-market system for a fast-moving research startup.',
        tags: ['Branding', 'Strategy', 'Design'],
        href: '#works',
      },
      {
        title: 'Nova Finance',
        category: 'Product',
        year: '2024',
        description:
          'A finance platform reimagined — clear data, calm interfaces, and effortless flows.',
        tags: ['Product Design', 'Web App', 'QA'],
        href: '#works',
      },
      {
        title: 'Helio Studio',
        category: 'Identity',
        year: '2023',
        description:
          'A bold visual identity and art direction system built to scale across every surface.',
        tags: ['Brand Identity', 'Art Direction'],
        href: '#works',
      },
      {
        title: 'Pulse Health',
        category: 'Mobile',
        year: '2023',
        description:
          'A wellness app grounded in research, shipped end to end from concept to release.',
        tags: ['Mobile App', 'UX Research', 'Development'],
        href: '#works',
      },
    ],
  },

  services: {
    eyebrow: 'Services',
    heading: 'What we do best',
    items: [
      {
        index: '01',
        title: 'Software Development',
        description: 'Scalable web & mobile products built to last.',
        href: '#contact',
      },
      {
        index: '02',
        title: 'Product Design',
        description: 'Interfaces that feel effortless and look sharp.',
        href: '#contact',
      },
      {
        index: '03',
        title: 'Quality Assurance',
        description: 'Rigorous testing for flawless, confident releases.',
        href: '#contact',
      },
      {
        index: '04',
        title: 'Consulting',
        description: 'Strategy and direction for ambitious teams.',
        href: '#contact',
      },
    ],
  },

  stats: {
    eyebrow: 'By the numbers',
    heading: 'Proof in the work, not the words.',
    items: [
      { value: 150, suffix: '+', label: 'Projects delivered' },
      { value: 98, suffix: '%', label: 'Client retention' },
      { value: 12, suffix: '', label: 'Years of craft' },
      { value: 40, suffix: '+', label: 'Team members' },
    ],
  },

  footer: {
    ctaLines: ['Have a project in mind?', "Let's get to work."],
    ctaButton: 'Start a project',
    tagline:
      'An independent studio crafting brands, products, and the systems that connect them.',
    columns: [
      {
        title: 'Company',
        links: [
          { label: 'About', href: '#about' },
          { label: 'Careers', href: '#careers' },
          { label: 'Partners', href: '#home' },
          { label: 'Contact', href: '#contact', isModal: true },
        ],
      },
      {
        title: 'Services',
        links: [
          { label: 'Development', href: '#services' },
          { label: 'Design', href: '#services' },
          { label: 'Quality Assurance', href: '#services' },
          { label: 'Consulting', href: '#services' },
        ],
      },
      {
        title: 'Social',
        links: [
          { label: 'X / Twitter', href: '#contact' },
          { label: 'Behance', href: '#works' },
          { label: 'Dribbble', href: '#works' },
          { label: 'LinkedIn', href: '#contact' },
        ],
      },
    ],
    legal: [
      { label: 'Privacy', href: '#privacy' },
      { label: 'Terms', href: '#terms' },
    ],
  },
}
