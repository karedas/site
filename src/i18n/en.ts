import type { Copy } from './types';

export const en: Copy = {
  htmlLang: 'en',
  langName: 'EN',

  meta: {
    title: 'Andrea Lisi · Senior Software Engineer · Frontend Platform',
    description:
      'Senior Software Engineer in Vienna. React, TypeScript, frontend architecture, product delivery and AI-assisted engineering across 12+ teams.',
    ogImageAlt: 'Andrea Lisi, Senior Software Engineer in Vienna',
  },
  aiMeta: {
    title: 'AI in development · Andrea Lisi',
    description:
      'How I evaluate AI tools on repository work and use recurring problems to improve documentation, context and shared tooling.',
  },

  skipLink: 'Skip to content',
  langSwitchLabel: 'Language',

  nav: {
    ariaLabel: 'Section navigation',
    logoLabel: 'AL, back to top',
    items: [
      { num: '00', label: 'Home', target: 'top' },
      { num: '01', label: 'How I work', target: 'approach' },
      { num: '02', label: 'What I work on', target: 'focus' },
      { num: '03', label: 'AI', target: 'ai' },
      { num: '04', label: 'Experience', target: 'experience' },
      { num: '05', label: 'Projects', target: 'projects' },
      { num: '06', label: 'Contact', target: 'contact' },
    ],
  },

  hero: {
    greeting: 'Ciao. My name is',
    tagline: 'Senior Software Engineer.',
    eyebrow: 'React & TypeScript · Frontend architecture · AI-assisted engineering',
    stats: [
      { label: 'Based in', value: 'Vienna, Austria' },
      { label: 'Working', value: 'Remote or hybrid', tone: 'now' },
      { label: 'Languages', value: 'IT · EN · DE in progress' },
    ],
    intro:
      'Over 18 years building web software. At Tricentis I have delivered frontend platform improvements for 12+ engineering teams, from architecture and developer tooling to hands-on React and TypeScript features. I use AI coding assistants on real repository work, with tests and code review remaining part of delivery.',
    buttons: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email me', cv: 'Download CV' },
  },

  sections: {
    approach: { num: '01', title: 'How I work' },
    focus: { num: '02', title: 'What I work on' },
    ai: { num: '03', title: 'AI', eyebrow: 'Repository work' },
    experience: { num: '04', title: 'Experience' },
    projects: { num: '05', title: 'Personal projects' },
    contact: { num: '06', title: 'Get in touch' },
  },

  approach: [
    {
      tone: 'root',
      title: 'An eye for the interface',
      body: '<b>Web design was my starting point.</b> Then came visual identities, print, backend systems and infrastructure. That background still shapes the work with designers: interfaces faithful to the mockups, in both appearance and behaviour.',
    },
    {
      title: 'Rules and automated checks',
      body: '<b>Shared decisions written down; checks automated where possible.</b> Dependencies, module boundaries and builds are part of that work. It also saves me from having the same conversation a dozen times.',
    },
    {
      title: 'Code and collaboration',
      body: '<b>Development and debugging alongside junior and senior engineers.</b> Regular discussions with their managers and with design, security and sales to clarify requirements and agree on changes across products.',
    },
  ],

  focus: [
    {
      title: 'Architecture & platform',
      items: [
        'Monorepo architecture',
        'Micro-frontends',
        'Module boundaries',
        'Shared libraries',
        'Technical RFCs',
        'ADRs',
        'OpenTelemetry',
        'JWT & HTTP interceptors',
      ],
    },
    {
      title: 'Web development',
      items: [
        'React',
        'TypeScript',
        'Vue',
        'Zustand',
        'Redux Toolkit',
        'TanStack Query',
        'MUI',
        'GraphQL',
        'Node.js',
        'REST',
        'MongoDB',
        'PostgreSQL / MySQL',
        'JavaScript',
        'HTML & CSS',
      ],
    },
    {
      title: 'Build systems & monorepos',
      items: [
        'Nx',
        'Turborepo',
        'pnpm workspaces',
        'Vite',
        'Webpack',
        'Build caching',
        'Dependency boundaries',
      ],
    },
    {
      title: 'Testing & delivery',
      items: [
        'Vitest',
        'Jest',
        'Testing Library',
        'ESLint / Biome',
        'Playwright',
        'GitHub Actions',
        'Azure Pipelines',
        'Repository administration',
      ],
    },
    {
      title: 'Design & UI engineering',
      items: [
        'Figma',
        'Adobe Creative Cloud',
        'Design systems',
        'Design tokens',
        'Storybook',
        'PixiJS / WebGL',
        'Canvas / SVG',
        'Accessibility',
      ],
    },
    {
      title: 'Performance & developer experience',
      items: [
        'Bundle analysis',
        'Code splitting',
        'Browser & CDN caching',
        'Shared tooling',
        'Documentation',
        'Claude Code, Cursor & Codex',
      ],
    },
  ],

  ai: {
    heading: 'How I use AI in development',
    summary:
      'Hands-on experience with Claude Code, Cursor and Codex on repository-aware implementation, refactoring and reviews. I maintain repository context and instructions, and validate AI-generated changes through tests and code review rather than treating an agent response as a finished feature.',
    moreLabel: 'Read about my workflow',
    paragraphs: [
      'I use Claude Code, Cursor and Codex on real engineering tasks within a shared frontend platform: understanding existing modules, implementing and refactoring code, and assessing migration work. Repository-specific rules and documentation help the tools work with established boundaries and standards.',
      'A plausible diff is not enough. I inspect the changes, run the relevant tests and consider how they affect shared libraries and other teams. When an assistant repeatedly misses context, I improve the instructions or tooling instead of relying on the next prompt to be better.',
    ],
    rulesLead: 'What I work on:',
    rules: [
      '<b>Code context.</b> Documentation of module boundaries, conventions and existing implementations to reuse.',
      '<b>Shared tooling.</b> Assessment of obstacles in assistant workflows and improvements to repository tools used by teams.',
      '<b>Verification.</b> Diff review, tests and integration checks. Responsibility for the adopted code and its maintenance stays with me.',
    ],
    backLabel: 'Back to my work',
  },

  work: [
    {
      years: '2023 · NOW',
      place: 'VIENNA, AT',
      title: 'Senior Software Engineer',
      company: 'Tricentis',
      specialization: 'Frontend Platform, Governance & Design Systems',
      context: 'Experience across Tosca Cloud, Tosca Road and qTest',
      tags: ['React', 'TypeScript', 'Micro-frontends', '16 projects', '12+ teams', 'Quality gates'],
      current: true,
      paragraphs: [
        '<b>Platform and technical direction.</b> Proposed architectural changes for review by the product architect within a React and TypeScript monorepo shared by 16 projects and over 12 teams on Tosca Cloud. Defined shared standards and migration roadmaps, advised engineers daily and presented weekly Frontend Tech Talks.',
        '<b>Build and runtime performance.</b> Designed and implemented the migrations from Webpack to Vite and Jest to Vitest. The CI build step for each micro-frontend went from 2–3 minutes to about 25 seconds, and combined build artifacts shrank by over 70%. Optimized service initialization and asset loading.',
        '<b>Shared architecture and design systems.</b> Migrated all 18 micro-frontends to a new major design system release, adding dark mode, compatible theme providers and automated deprecation checks. Developed a shared runtime authentication client and integrated it into about half of the micro-frontends.',
        '<b>Product development.</b> Built the API Playground frontend from scratch with designers and backend engineers, defining UI requirements and validation rules. Independently designed and implemented the API Connections frontend in two weeks.',
        '<b>Developer experience.</b> Designed CI/CD workflows, merge queues and automated checks to reduce repetitive work for product teams. Built deployment dashboards and code generation tools, introduced pnpm on Tosca Cloud and integrated AI-assisted code review.',
      ],
    },
    {
      years: '2019 · 2023',
      place: 'FLORENCE, IT',
      title: 'Frontend Developer',
      company: 'Treedom',
      context: 'E-commerce platform for tree planting',
      tags: ['React', 'Vue', 'GraphQL', 'Storefront migration'],
      paragraphs: [
        'Contributed to the migration of the e-commerce storefront from a PHP monolith through Vue to React, integrating microservices and working on the Node.js/GraphQL BFF with backend engineers.',
        'Developed customer-facing features and campaign pages with the design and design system teams.',
        '<b>Forestry.</b> Designed and built the core forestry management application in React as the sole frontend engineer, owning frontend architecture and technology choices. Integrated federated GraphQL APIs, GPS maps, Amazon S3 media, permissions and complex CRUD workflows for managing trees, species and planting locations.',
      ],
    },
    {
      years: '2017 · 2019',
      place: 'FLORENCE, IT',
      title: 'Frontend Developer',
      company: 'Forzieri.com',
      context: 'Luxury e-commerce',
      tags: ['React', 'Webpack', 'E-commerce', 'CMS'],
      paragraphs: [
        'Under the guidance of the technical lead, proposed and implemented the incremental modernization of a legacy ASP, PHP and jQuery storefront with React and Webpack, introducing Angular for the internal CMS.',
        'Continued delivering features throughout the migration, keeping the live e-commerce platform operational.',
      ],
    },
    {
      years: '2007 · 2017',
      place: 'FIGLINE VALDARNO, IT',
      title: 'Web Designer & Developer',
      company: 'Easysystem',
      context: 'Web agency and IT services',
      tags: ['Design', 'Web', 'Backend', 'Infrastructure'],
      paragraphs: [
        'Independently managed client projects from requirements and original interface design through development, deployment and maintenance, presenting proposals directly to clients.',
        'Developed frontend and backend applications, administered Linux web and mail servers, managed website hosting and installed servers, networks and firewalls at client sites.',
      ],
    },
  ],

  imagePreview: {
    title: 'Image preview',
    close: 'Close',
    zoom: 'Original size',
    fit: 'Fit to screen',
  },
  projects: [
    {
      name: 'Lumina',
      kind: 'Game development & web design',
      description: 'A personal project: a text-based multiplayer fantasy game.',
      tags: ['Node.js', 'MongoDB', 'Socket.io', 'React', 'Cloudflare'],
      href: 'https://luminamud.com/',
      linkLabel: 'Explore Lumina',
      detail:
        'Interface design, React client development, Node.js/MongoDB backend and Cloudflare infrastructure.',
      imageAlt:
        'Lumina’s public website: a fantasy landscape with gold typography and navigation into the game’s world.',
      imageSrc: '/lumina-preview.webp',
      caption: 'The project’s website. The game is in development.',
    },
    {
      name: 'Deepfield',
      kind: 'Interface and simulation experiment',
      description:
        'A space exploration prototype operated through maps, sensors and shipboard panels. Simulation and interface development for galaxy navigation and ship systems management.',
      detail:
        'Development stopped because the path to market did not look sustainable. The prototype remains an experiment in interaction design, data visualization and software development.',
      tags: ['TypeScript', 'PixiJS', 'WebGL', 'Simulation'],
      gallery: [
        {
          src: '/deepfield-map.png',
          width: 1600,
          height: 903,
          alt: 'Deepfield: star map with route planning, sensors and ship status.',
          label: 'Enlarge the star map',
        },
        {
          src: '/deepfield-ship.png',
          width: 1600,
          height: 867,
          alt: 'Deepfield: ship engineering schematic with subsystems, diagnostics and alarms.',
          label: 'Enlarge the ship schematic',
        },
      ],
      caption: 'Prototype screenshots. Development stopped; source code is private.',
    },
    {
      name: 'lockhound',
      kind: 'Open-source developer tool',
      description:
        'A Windows CLI that identifies the processes keeping a folder locked. It uses the Windows Restart Manager API and has no package dependencies.',
      tags: ['Windows', 'Restart Manager API', 'Developer tooling'],
      command: 'npx lockhound',
      href: 'https://github.com/karedas/lockhound',
      linkLabel: 'Read the code on GitHub',
      detail:
        'Run it to inspect the locks. Terminating a process is a separate, explicit action, so you can first see what is holding the folder open.',
      caption: 'Example usage. Inspect a folder without terminating any process.',
    },
  ],

  footer: {
    built: 'Written, designed and shipped by me.',
  },

  nowBadge: 'CURRENT',

  contact: {
    invite: 'Hey! Have a project, a technical role or something you’d like to talk about?',
    inviteMore:
      'I enjoy building software and working through technical problems with other developers. A quick message is a good place to start.',
    cv: 'CV (PDF)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    instagram: 'Instagram',
    writeLabel: 'Email me',
  },
};
