/**
 * Personal Portfolio Configuration
 * --------------------------------
 * Everything marked "TODO" is a placeholder: swap in your own details.
 * 3D models live in `public/models/` (change the paths in hero.media if needed).
 */

export const portfolioData = {
  brand: {
    name: 'Carlos Miguel Osorio', // TODO: your name
    tagline: 'Developer & designer building thoughtful digital things.', // TODO
  },

  nav: [
    { label: 'Home', target: 'home' },
    { label: 'Work', target: 'works' },
    { label: 'Skills', target: 'services' },
    { label: 'About', target: 'about' },
    { label: 'Stats', target: 'stats' },
    { label: 'Contact', target: 'contact', isModal: true },
  ],

  hero: {
    eyebrow: 'Personal Portfolio',
    watermark: 'CARLOS MIGUEL OSORIO', // TODO: big background text (keep it short)
    headlineLines: ["Hi, I'm Carlos Miguel Osorio,", 'I design & build', 'for the web'], // TODO
    ratingText: 'Open to freelance & full-time roles', // TODO
    primaryCta: "Let's Talk",
    secondaryCta: 'View My Work',
    media: {
      defaultModel: '/models/hatsune_miku_plushie.glb',
      defaultLabel: 'Hatsune Miku',
      hoverModel: '/models/kasane_teto_fatass_plush.glb',
      hoverLabel: 'Kasane Teto',
    },
    carousel: [
      { caption: 'Front-end', title: 'Crafted to delight.' },
      { caption: 'Back-end', title: 'Built to scale.' },
      { caption: 'Design', title: 'Made with care.' },
    ],
    partnersTitle: 'Tools I use', // TODO: or "Worked with" for companies
    partners: ['React', 'JavaScript', 'Node.js', 'Python', 'Figma', 'Git', 'SQL'], // TODO
    footerLeft: 'Coding since 20XX', // TODO
    footerCenter: 'Based in Philippines · Open to remote', // TODO
    footerRight: 'Scroll to explore',
  },

  about: {
    eyebrow: 'About Me',
    globeCaption: 'Based in the Philippines, working with people worldwide.', // TODO
    statementLead: "I'm a developer who loves turning ideas into ",
    statementMuted:
      'clean, fast, and memorable digital experiences. Replace this with a short bio about your background, interests, and what drives you.', // TODO
    socialLabel: 'Find me online',
    socials: [
      { label: 'GitHub', href: '#contact', kind: 'x', primary: true }, // TODO: real URL
      { label: 'LinkedIn', href: '#contact', kind: 'dot', primary: false },
      { label: 'Instagram', href: '#contact', kind: 'dot', primary: false },
    ],
    ctaLabel: 'More About Me',
  },

  createBand: [
    { text: 'I', variant: 'light' },
    { text: 'Build', variant: 'accent' },
    { arrow: true, variant: 'dark' },
    { text: 'Things', variant: 'ghost' },
  ],

  portfolio: {
    eyebrow: 'Portfolio',
    heading: 'Selected Projects',
    items: [
      {
        title: 'Project One', // TODO
        category: 'Web App',
        year: '2025',
        description:
          'A short description of what this project does, the problem it solves, and your role in it.',
        tags: ['React', 'Node.js', 'UI Design'],
        href: '#works',
      },
      {
        title: 'Project Two',
        category: 'Mobile',
        year: '2025',
        description:
          'Describe the goal, the tech you used, and the result (users, performance, awards, etc.).',
        tags: ['React Native', 'API', 'UX'],
        href: '#works',
      },
      {
        title: 'Project Three',
        category: 'Branding',
        year: '2024',
        description:
          'A design or branding piece: what the brief was and how you approached it.',
        tags: ['Branding', 'Figma'],
        href: '#works',
      },
      {
        title: 'Project Four',
        category: 'Open Source',
        year: '2024',
        description:
          'A side project, tool, or contribution you are proud of and why it matters.',
        tags: ['TypeScript', 'CLI', 'Open Source'],
        href: '#works',
      },
    ],
  },

  services: {
    eyebrow: 'Skills',
    heading: 'What I do best',
    items: [
      {
        index: '01',
        title: 'Web Development',
        description: 'Fast, accessible sites and apps built with modern tools.',
        href: '#contact',
      },
      {
        index: '02',
        title: 'UI / UX Design',
        description: 'Interfaces that feel effortless and look sharp.',
        href: '#contact',
      },
      {
        index: '03',
        title: 'Back-end & APIs',
        description: 'Reliable services, databases, and integrations.',
        href: '#contact',
      },
      {
        index: '04',
        title: 'Problem Solving',
        description: 'Breaking down messy problems into clear, shippable steps.',
        href: '#contact',
      },
    ],
  },

  stats: {
    eyebrow: 'By the numbers',
    heading: 'A snapshot of my journey so far.',
    items: [
      { value: 20, suffix: '+', label: 'Projects built' }, // TODO
      { value: 5, suffix: '+', label: 'Years of experience' },
      { value: 10, suffix: '+', label: 'Happy clients' },
      { value: 15, suffix: '+', label: 'Technologies used' },
    ],
  },

  footer: {
    ctaLines: ['Have a project in mind?', "Let's work together."],
    ctaButton: 'Get in touch',
    tagline: 'Developer & designer crafting clean, thoughtful digital experiences.', // TODO
    columns: [
      {
        title: 'Navigate',
        links: [
          { label: 'Home', href: '#home' },
          { label: 'Work', href: '#works' },
          { label: 'About', href: '#about' },
          { label: 'Contact', href: '#contact', isModal: true },
        ],
      },
      {
        title: 'Skills',
        links: [
          { label: 'Development', href: '#services' },
          { label: 'Design', href: '#services' },
          { label: 'Back-end', href: '#services' },
          { label: 'Problem Solving', href: '#services' },
        ],
      },
      {
        title: 'Social',
        links: [
          { label: 'GitHub', href: '#contact' },
          { label: 'LinkedIn', href: '#contact' },
          { label: 'Instagram', href: '#contact' },
          { label: 'Email', href: '#contact', isModal: true },
        ],
      },
    ],
    legal: [
      { label: 'Privacy', href: '#privacy' },
      { label: 'Terms', href: '#terms' },
    ],
  },
}
