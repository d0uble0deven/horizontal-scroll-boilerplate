import type { ScenePlanEntry, SiteContent } from './types.ts'

/**
 * All site content and media wiring lives here. Placeholder assets are
 * original SVGs in /public/placeholders — swap for real media later.
 */
export const siteContent: SiteContent = {
  meta: {
    title: 'horizontal-scroll-boilerplate',
    wordmark: 'SCRL',
    subtitle: 'HORIZONTAL SCROLL BOILERPLATE',
  },

  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'manifesto', label: 'Manifesto' },
    { id: 'project-aurora', label: 'Project One' },
    { id: 'project-relay', label: 'Project Two' },
    { id: 'gallery', label: 'More Work' },
    { id: 'credits', label: 'Colophon' },
  ],

  enter: {
    wordmark: 'SCRL',
    subtitle: 'HORIZONTAL SCROLL BOILERPLATE',
    statement: [
      'Scenes travel sideways.',
      'Scroll is the timeline,',
      'and every layer keeps time.',
      '',
      'Swap the config, keep the motion.',
      'This is a boilerplate.',
      'Make it yours.',
    ],
    lightLayer: {
      src: '/placeholders/collage-light.svg',
      alt: 'Bright abstract placeholder collage',
      kind: 'image',
    },
    darkLayer: {
      src: '/placeholders/collage-dark.svg',
      alt: 'Dark abstract placeholder collage',
      kind: 'image',
    },
    enterLabel: 'ENTER',
  },

  hero: {
    theme: {
      background: 'var(--color-ink)',
      accent: 'var(--color-accent-pink)',
      text: 'var(--color-text-on-dark)',
    },
    background: [
      {
        src: '/placeholders/hero-art.svg',
        alt: 'Abstract gradient placeholder key art',
        kind: 'image',
        depth: 0,
        position: { x: '50%', y: '50%' },
        width: '100%',
      },
    ],
    tickets: [
      {
        id: 'ticket-now',
        eyebrow: 'Boilerplate',
        title: 'Scene System',
        detail: '01.01 — 12.31',
        note: 'Config-driven',
        rotate: -4,
        position: { x: '24%', y: '58%' },
      },
      {
        id: 'ticket-next',
        eyebrow: 'Latest release',
        title: 'Project One',
        detail: 'v1.0 — live now',
        link: { label: 'View Detail →', href: '#project-aurora' },
        projectId: 'project-aurora',
        thumb: {
          src: '/placeholders/thumb-project.svg',
          alt: 'Placeholder project thumbnail',
          kind: 'image',
        },
        rotate: 3,
        position: { x: '62%', y: '38%' },
      },
    ],
  },

  projects: [
    {
      id: 'project-aurora',
      title: 'Project One',
      headingLines: ['PROJECT', 'ONE'],
      description: [
        'Placeholder summary for the first flagship project. Two or three sentences about the problem, the approach, and the outcome.',
        'A second paragraph with stack notes and a measurable result.',
      ],
      media: [
        {
          src: '/placeholders/thumb-project.svg',
          alt: 'Placeholder screenshot for Project One',
          kind: 'image',
        },
      ],
      frame: 'phone',
      links: [{ label: 'Case study', href: '#' }],
      theme: {
        background: 'var(--color-ink)',
        accent: 'var(--color-accent-pink)',
        text: 'var(--color-text-on-dark)',
      },
    },
    {
      id: 'project-relay',
      title: 'Project Two',
      headingLines: ['PROJECT', 'TWO'],
      description: [
        'Placeholder summary for the second flagship project.',
      ],
      media: [
        {
          src: '/placeholders/thumb-project.svg',
          alt: 'Placeholder screenshot for Project Two',
          kind: 'image',
        },
      ],
      frame: 'ticket',
      theme: {
        background: 'var(--color-ink-soft)',
        accent: 'var(--color-accent-lime)',
        text: 'var(--color-text-on-dark)',
      },
    },
  ],

  gallery: {
    title: 'More Work',
    items: [
      {
        id: 'g-01',
        title: 'Experiment 001',
        tag: 'Prototype',
        media: {
          src: '/placeholders/thumb-alt-a.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: [
          'Placeholder blurb for a small prototype. One or two sentences about what it explores and what came out of it.',
        ],
        links: [{ label: 'Source', href: '#' }],
      },
      {
        id: 'g-02',
        title: 'Experiment 002',
        tag: 'Open source',
        media: {
          src: '/placeholders/thumb-alt-b.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: [
          'Placeholder blurb for an open-source utility. What it does and who uses it.',
        ],
        links: [{ label: 'Repository', href: '#' }],
      },
      {
        id: 'g-03',
        title: 'Experiment 003',
        tag: 'Client work',
        media: {
          src: '/placeholders/thumb-alt-c.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a client engagement.'],
      },
      {
        id: 'g-04',
        title: 'Experiment 004',
        tag: 'Prototype',
        media: {
          src: '/placeholders/thumb-project.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a weekend build.'],
      },
      {
        id: 'g-05',
        title: 'Experiment 005',
        tag: 'Talk',
        media: {
          src: '/placeholders/thumb-alt-b.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a conference talk or article.'],
        links: [{ label: 'Slides', href: '#' }],
      },
      {
        id: 'g-06',
        title: 'Experiment 006',
        tag: 'Tooling',
        media: {
          src: '/placeholders/thumb-alt-a.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for internal tooling.'],
      },
      {
        id: 'g-07',
        title: 'Experiment 007',
        tag: 'Open source',
        media: {
          src: '/placeholders/thumb-alt-c.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a library.'],
        links: [{ label: 'Repository', href: '#' }],
      },
      {
        id: 'g-08',
        title: 'Experiment 008',
        tag: 'Design',
        media: {
          src: '/placeholders/thumb-project.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a design exploration.'],
      },
      {
        id: 'g-09',
        title: 'Experiment 009',
        tag: 'Prototype',
        media: {
          src: '/placeholders/thumb-alt-b.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a game-jam entry.'],
      },
      {
        id: 'g-10',
        title: 'Experiment 010',
        tag: 'Client work',
        media: {
          src: '/placeholders/thumb-alt-a.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for another engagement.'],
      },
      {
        id: 'g-11',
        title: 'Experiment 011',
        tag: 'Tooling',
        media: {
          src: '/placeholders/thumb-alt-c.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a CLI experiment.'],
      },
      {
        id: 'g-12',
        title: 'Experiment 012',
        tag: 'Design',
        media: {
          src: '/placeholders/thumb-project.svg',
          alt: 'Placeholder gallery thumbnail',
          kind: 'image',
        },
        description: ['Placeholder blurb for a motion study.'],
      },
    ],
  },

  finale: {
    outro: 'See you out there.',
    contact: { label: 'hello@example.com', href: 'mailto:hello@example.com' },
  },

  credits: [
    {
      heading: 'Site',
      entries: [
        { role: 'Design & build', names: [{ label: 'Your Name Here' }] },
        {
          role: 'Structural reference',
          names: [
            {
              label: 'ILY GIRL exhibition site (structure only)',
              href: 'https://ily-girl.mikapikazo.info/',
            },
          ],
        },
      ],
    },
  ],

  /* Positions are percentages of the WHOLE strip (DecorLayer spans it),
     so the pool drifts through every scene like the reference's props. */
  floatingAssets: [
    {
      src: '/placeholders/deco-ring.svg',
      alt: '',
      kind: 'image',
      depth: 0.6,
      position: { x: '2%', y: '18%' },
      width: 'clamp(60px, 7vw, 110px)',
      rotate: -18,
    },
    {
      src: '/placeholders/deco-chip.svg',
      alt: '',
      kind: 'image',
      depth: 0.35,
      position: { x: '9%', y: '14%' },
      width: 'clamp(70px, 9vw, 140px)',
      rotate: 12,
    },
    {
      src: '/placeholders/deco-bolt.svg',
      alt: '',
      kind: 'image',
      depth: 0.8,
      position: { x: '7%', y: '76%' },
      width: 'clamp(50px, 6vw, 90px)',
      rotate: 28,
    },
    {
      src: '/placeholders/deco-disc.svg',
      alt: '',
      kind: 'image',
      depth: 0.5,
      position: { x: '16%', y: '70%' },
      width: 'clamp(64px, 8vw, 120px)',
      rotate: -6,
    },
    {
      src: '/placeholders/deco-ring.svg',
      alt: '',
      kind: 'image',
      depth: 0.45,
      position: { x: '24%', y: '64%' },
      width: 'clamp(50px, 6vw, 90px)',
      rotate: 40,
    },
    {
      src: '/placeholders/deco-bolt.svg',
      alt: '',
      kind: 'image',
      depth: 0.55,
      position: { x: '31%', y: '22%' },
      width: 'clamp(44px, 5vw, 80px)',
      rotate: -30,
    },
    {
      src: '/placeholders/deco-disc.svg',
      alt: '',
      kind: 'image',
      depth: 0.7,
      position: { x: '42%', y: '30%' },
      width: 'clamp(56px, 7vw, 100px)',
      rotate: 14,
    },
    {
      src: '/placeholders/deco-chip.svg',
      alt: '',
      kind: 'image',
      depth: 0.4,
      position: { x: '55%', y: '72%' },
      width: 'clamp(60px, 8vw, 120px)',
      rotate: -8,
    },
    {
      src: '/placeholders/deco-ring.svg',
      alt: '',
      kind: 'image',
      depth: 0.65,
      position: { x: '68%', y: '20%' },
      width: 'clamp(50px, 6vw, 100px)',
      rotate: 22,
    },
    {
      src: '/placeholders/deco-bolt.svg',
      alt: '',
      kind: 'image',
      depth: 0.5,
      position: { x: '80%', y: '66%' },
      width: 'clamp(44px, 5vw, 84px)',
      rotate: -14,
    },
    {
      src: '/placeholders/deco-disc.svg',
      alt: '',
      kind: 'image',
      depth: 0.6,
      position: { x: '90%', y: '26%' },
      width: 'clamp(50px, 6vw, 96px)',
      rotate: 8,
    },
  ],

  marqueeText: 'HORIZONTAL SCROLL BOILERPLATE — SWAP THIS TEXT — ',
}

/**
 * Scene order and sizing for the horizontal strip (hero renders first and is
 * not listed here). Widths mirror the reference's rhythm: single-viewport
 * scenes plus a wide gallery run.
 */
export const stripPlan: ScenePlanEntry[] = [
  {
    id: 'manifesto',
    label: 'Manifesto',
    width: '100vw',
    headingLines: ['SCROLL', 'SIDEWAYS'],
    theme: {
      background: 'var(--color-ink-soft)',
      accent: 'var(--color-accent-pink)',
      text: 'var(--color-text-on-dark)',
    },
  },
  {
    id: siteContent.projects[0].id,
    label: siteContent.projects[0].title,
    width: '110vw',
    headingLines: siteContent.projects[0].headingLines,
    theme: siteContent.projects[0].theme,
  },
  {
    id: siteContent.projects[1].id,
    label: siteContent.projects[1].title,
    width: '110vw',
    headingLines: siteContent.projects[1].headingLines,
    theme: siteContent.projects[1].theme,
  },
  {
    id: 'gallery',
    label: siteContent.gallery.title,
    width: '220vw',
    headingLines: ['MORE', 'WORK'],
    theme: {
      background: 'var(--color-royal)',
      accent: 'var(--color-paper)',
      text: 'var(--color-text-on-dark)',
    },
  },
  {
    id: 'credits',
    label: 'Colophon',
    width: '130vw',
    headingLines: ['COLO', 'PHON'],
    theme: {
      background: 'var(--color-royal)',
      accent: 'var(--color-accent-sky)',
      text: 'var(--color-text-on-dark)',
    },
  },
  {
    id: 'finale',
    label: 'Finale',
    width: '100vw',
    headingLines: ['SEE', 'YOU'],
    theme: {
      background: 'var(--color-white-scene)',
      accent: 'var(--color-text-on-light)',
      text: 'var(--color-text-on-light)',
    },
  },
]
