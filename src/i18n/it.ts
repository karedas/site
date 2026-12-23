import type { Copy } from './types';

/** Italian keeps the author's direct voice and the same concrete facts as English. */
export const it: Copy = {
  htmlLang: 'it',
  langName: 'IT',

  meta: {
    title: 'Andrea Lisi · Senior Software Engineer · Frontend Platform',
    description:
      'Senior Software Engineer a Vienna. React, TypeScript, architettura frontend, sviluppo prodotto e AI nello sviluppo per oltre 12 team.',
    ogImageAlt: 'Andrea Lisi, Senior Software Engineer a Vienna',
  },
  aiMeta: {
    title: 'AI nello sviluppo · Andrea Lisi',
    description:
      'Come valuto gli strumenti AI su attività reali e uso i problemi ricorrenti per migliorare documentazione, contesto e strumenti del repository.',
  },

  skipLink: 'Vai al contenuto',
  langSwitchLabel: 'Lingua',

  nav: {
    ariaLabel: 'Navigazione sezioni',
    logoLabel: 'AL, torna su',
    items: [
      { num: '00', label: 'Home', target: 'top' },
      { num: '01', label: 'Come lavoro', target: 'approach' },
      { num: '02', label: 'Su cosa lavoro', target: 'focus' },
      { num: '03', label: 'AI', target: 'ai' },
      { num: '04', label: 'Esperienza', target: 'experience' },
      { num: '05', label: 'Progetti', target: 'projects' },
      { num: '06', label: 'Contatti', target: 'contact' },
    ],
  },

  hero: {
    greeting: 'Ciao. Mi chiamo',
    tagline: 'Senior Software Engineer.',
    eyebrow: 'React e TypeScript · Architettura frontend · Sviluppo assistito da AI',
    stats: [
      { label: 'Dove vivo', value: 'Vienna, Austria' },
      { label: 'Come lavoro', value: 'Remoto o ibrido', tone: 'now' },
      { label: 'Lingue', value: 'IT · EN · DE in corso' },
    ],
    intro:
      'Oltre 18 anni nello sviluppo di software web. In Tricentis ho realizzato miglioramenti alla piattaforma frontend utilizzata da oltre 12 team, dall’architettura agli strumenti per gli sviluppatori fino alle feature React e TypeScript. Utilizzo assistenti AI su attività reali di repository, mantenendo test e code review nel processo di rilascio.',
    buttons: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Scrivimi', cv: 'Scarica il CV' },
  },

  sections: {
    approach: { num: '01', title: 'Come lavoro' },
    focus: { num: '02', title: 'Su cosa lavoro' },
    ai: { num: '03', title: 'AI', eyebrow: 'Lavoro nel repository' },
    experience: { num: '04', title: 'Esperienza' },
    projects: { num: '05', title: 'Progetti personali' },
    contact: { num: '06', title: 'Restiamo in contatto' },
  },

  approach: [
    {
      tone: 'root',
      title: 'Un occhio all’interfaccia',
      body: '<b>Il punto di partenza è stato il web design.</b> Poi sono arrivati identità visive, grafica per la stampa, backend e infrastruttura. Un percorso che si ritrova nel lavoro con i designer: interfacce fedeli ai mockup, nell’aspetto e nel comportamento.',
    },
    {
      title: 'Regole e controlli automatici',
      body: '<b>Decisioni condivise messe per iscritto e controlli automatici dove possibile.</b> Su dipendenze, confini tra moduli e build. Mi evita anche di ripetere la stessa conversazione con una decina di persone, una alla volta.',
    },
    {
      title: 'Codice e collaborazione',
      body: '<b>Sviluppo e debugging insieme a sviluppatori junior e senior.</b> Confronto regolare con i loro manager e con design, security e sales per chiarire le richieste e concordare le modifiche tra prodotti.',
    },
  ],

  focus: [
    {
      title: 'Architettura e piattaforma',
      items: [
        'Architettura di monorepo',
        'Micro-frontend',
        'Confini tra moduli',
        'Librerie condivise',
        'RFC tecnici',
        'ADR',
        'OpenTelemetry',
        'JWT e interceptor HTTP',
      ],
    },
    {
      title: 'Sviluppo web',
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
        'HTML e CSS',
      ],
    },
    {
      title: 'Build system e monorepo',
      items: [
        'Nx',
        'Turborepo',
        'pnpm workspaces',
        'Vite',
        'Webpack',
        'Cache delle build',
        'Confini delle dipendenze',
      ],
    },
    {
      title: 'Test e rilascio',
      items: [
        'Vitest',
        'Jest',
        'Testing Library',
        'ESLint / Biome',
        'Playwright',
        'GitHub Actions',
        'Azure Pipelines',
        'Amministrazione repository',
      ],
    },
    {
      title: 'Design e sviluppo UI',
      items: [
        'Figma',
        'Adobe Creative Cloud',
        'Design system',
        'Design token',
        'Storybook',
        'PixiJS / WebGL',
        'Canvas / SVG',
        'Accessibilità',
      ],
    },
    {
      title: 'Performance e developer experience',
      items: [
        'Analisi dei bundle',
        'Code splitting',
        'Cache browser e CDN',
        'Strumenti condivisi',
        'Documentazione',
        'Claude Code, Cursor e Codex',
      ],
    },
  ],

  ai: {
    heading: 'Come uso l’AI nello sviluppo',
    summary:
      'Esperienza pratica con Claude Code, Cursor e Codex per implementazioni, refactoring e review nel contesto del repository. Mantengo istruzioni e contesto del progetto e verifico le modifiche generate con test e code review, senza considerare la risposta dell’agente una feature già pronta.',
    moreLabel: 'Come li uso nel lavoro quotidiano',
    paragraphs: [
      'Il lavoro parte da attività reali in un repository condiviso tra più team: prove con Codex, Claude Code, Cursor e altri assistenti, analisi delle difficoltà e manutenzione delle istruzioni, della documentazione e degli strumenti usati per orientarsi nel codice.',
      'Una libreria ignorata o la perdita di contesto tra moduli richiedono uno sguardo oltre la singola risposta. Cosa manca nel repository? Il problema si ripresenta dopo la correzione? Da queste verifiche nascono modifiche utili anche agli altri team.',
    ],
    rulesLead: 'Su cosa intervengo:',
    rules: [
      '<b>Contesto del codice.</b> Documentazione dei confini tra moduli, delle convenzioni e delle implementazioni esistenti da riusare.',
      '<b>Strumenti condivisi.</b> Analisi degli ostacoli nel lavoro con gli assistenti e miglioramento degli strumenti del repository usati dai team.',
      '<b>Verifica delle modifiche.</b> Revisione del diff, test e controlli di integrazione. La responsabilità del codice adottato e della sua manutenzione resta mia.',
    ],
    backLabel: 'Torna al mio lavoro',
  },

  work: [
    {
      years: '2023 · OGGI',
      place: 'VIENNA, AT',
      title: 'Senior Software Engineer',
      company: 'Tricentis',
      specialization: 'Piattaforma frontend, governance e design system',
      context: 'Esperienza su Tosca Cloud, Tosca Road e qTest',
      tags: ['React', 'TypeScript', 'Microfrontend', '16 progetti', '12+ team', 'Quality gates'],
      current: true,
      paragraphs: [
        '<b>Piattaforma e direzione tecnica.</b> Proposte architetturali sottoposte alla revisione dell’architetto del prodotto nella monorepo React e TypeScript di Tosca Cloud, condivisa da 16 progetti e oltre 12 team. Definizione di standard e roadmap di migrazione, affiancamento quotidiano agli sviluppatori e presentazioni settimanali nei Frontend Tech Talk.',
        '<b>Performance di build e runtime.</b> Progettazione e implementazione delle migrazioni da Webpack a Vite e da Jest a Vitest. Lo step di build in CI per ogni microfrontend è passato da 2–3 minuti a circa 25 secondi e gli artefatti complessivi si sono ridotti di oltre il 70%. Ottimizzazione dell’inizializzazione dei servizi e del caricamento degli asset.',
        '<b>Architettura condivisa e design system.</b> Migrazione di tutti i 18 microfrontend a una nuova major del design system, con modalità scura, provider compatibili tra versioni dei temi e controlli automatici sulle deprecazioni. Sviluppo di un client di autenticazione runtime condiviso, integrato in circa metà dei microfrontend.',
        '<b>Sviluppo di prodotto.</b> Realizzazione da zero del frontend di API Playground con designer e sviluppatori backend, definendo requisiti dell’interfaccia e regole di validazione. Progettazione e implementazione in autonomia del frontend di API Connections in due settimane.',
        '<b>Developer experience.</b> Progettazione di pipeline CI/CD, merge queue e controlli automatici per ridurre il lavoro ripetitivo dei team. Sviluppo di dashboard dei deployment e strumenti di generazione del codice, introduzione di pnpm su Tosca Cloud e integrazione della code review assistita da AI.',
      ],
    },
    {
      years: '2019 · 2023',
      place: 'FIRENZE, IT',
      title: 'Frontend Developer',
      company: 'Treedom',
      context: 'Piattaforma e-commerce per piantare alberi',
      tags: ['React', 'Vue', 'GraphQL', 'Migrazione storefront'],
      paragraphs: [
        'Contributo alla migrazione dello storefront dal monolite PHP a Vue e poi React, con integrazione dei microservizi e lavoro sul BFF Node.js/GraphQL insieme al team backend.',
        'Sviluppo di funzionalità per i clienti e pagine per le campagne con i team di design e design system.',
        '<b>Forestry.</b> Progettazione e sviluppo da zero dell’applicazione centrale per le operazioni forestali come unico frontend engineer, con scelta di architettura e tecnologie. Integrazione di API GraphQL federate, mappe GPS, immagini su Amazon S3, permessi e operazioni CRUD per la gestione di alberi, specie e luoghi di impianto.',
      ],
    },
    {
      years: '2017 · 2019',
      place: 'FIRENZE, IT',
      title: 'Frontend Developer',
      company: 'Forzieri.com',
      context: 'E-commerce di lusso',
      tags: ['React', 'Webpack', 'E-commerce', 'CMS'],
      paragraphs: [
        'Modernizzazione progressiva dello storefront legacy ASP, PHP e jQuery con React e Webpack, proposta e implementata con la supervisione del technical lead. Introduzione di Angular per il CMS interno.',
        'Sviluppo di nuove funzionalità durante la migrazione, mantenendo operativo l’e-commerce.',
      ],
    },
    {
      years: '2007 · 2017',
      place: 'FIGLINE VALDARNO, IT',
      title: 'Web Designer & Developer',
      company: 'Easysystem',
      context: 'Agenzia web e servizi IT',
      tags: ['Design', 'Web', 'Backend', 'Infrastruttura'],
      paragraphs: [
        'Gestione autonoma dei progetti dei clienti, dalla raccolta dei requisiti e dal design originale allo sviluppo, al rilascio e alla manutenzione, con presentazione diretta delle proposte.',
        'Sviluppo di applicazioni frontend e backend, amministrazione di server web e di posta Linux, gestione dell’hosting dei siti e installazione di server, reti e firewall presso i clienti.',
      ],
    },
  ],

  imagePreview: {
    title: 'Anteprima immagine',
    close: 'Chiudi',
    zoom: 'Dimensione originale',
    fit: 'Adatta allo schermo',
  },
  projects: [
    {
      name: 'Lumina',
      kind: 'Sviluppo di giochi e web design',
      description: 'Un progetto personale: un gioco fantasy multiplayer basato sul testo.',
      tags: ['Node.js', 'MongoDB', 'Socket.io', 'React', 'Cloudflare'],
      href: 'https://luminamud.com/',
      linkLabel: 'Esplora Lumina',
      detail:
        'Design delle interfacce, sviluppo del client React, backend Node.js/MongoDB e infrastruttura Cloudflare.',
      imageAlt:
        'Il sito pubblico di Lumina: un paesaggio fantasy con titoli dorati e la navigazione per esplorare il mondo del gioco.',
      imageSrc: '/lumina-preview.webp',
      caption: 'Il sito del progetto. Il gioco è in sviluppo.',
    },
    {
      name: 'Deepfield',
      kind: 'Esperimento di interfacce e simulazione',
      description:
        'Un prototipo di esplorazione spaziale controllato attraverso mappe, sensori e pannelli di bordo. Sviluppo della simulazione e delle interfacce per navigare la galassia e gestire i sistemi della nave.',
      detail:
        'Sviluppo interrotto perché non emergeva un percorso sostenibile verso il mercato. Il prototipo resta un esperimento di design delle interazioni, visualizzazione dei dati e sviluppo software.',
      tags: ['TypeScript', 'PixiJS', 'WebGL', 'Simulazione'],
      gallery: [
        {
          src: '/deepfield-map.png',
          width: 1600,
          height: 903,
          alt: 'Deepfield: mappa stellare con pianificazione della rotta, sensori e stato della nave.',
          label: 'Ingrandisci la mappa stellare',
        },
        {
          src: '/deepfield-ship.png',
          width: 1600,
          height: 867,
          alt: 'Deepfield: schema tecnico della nave con sottosistemi, diagnostica e allarmi.',
          label: 'Ingrandisci lo schema della nave',
        },
      ],
      caption: 'Schermate del prototipo. Sviluppo interrotto; codice non pubblico.',
    },
    {
      name: 'lockhound',
      kind: 'Strumento open source per sviluppatori',
      description:
        'Una CLI per Windows che identifica i processi che tengono bloccata una cartella. Usa la Windows Restart Manager API e non richiede dipendenze aggiuntive.',
      tags: ['Windows', 'Restart Manager API', 'Developer tooling'],
      command: 'npx lockhound',
      href: 'https://github.com/karedas/lockhound',
      linkLabel: 'Leggi il codice su GitHub',
      detail:
        'Il comando mostra quali processi bloccano la cartella. Terminarli richiede un’azione separata ed esplicita, così puoi prima vedere cosa sta succedendo.',
      caption: 'Esempio d’uso. Ispeziona una cartella senza terminare alcun processo.',
    },
  ],

  footer: {
    built: 'Scritto, disegnato e messo online da me.',
  },

  nowBadge: 'IN CORSO',

  contact: {
    invite: 'Hey! Hai un progetto, un ruolo tecnico o qualcosa di cui ti va di parlare?',
    inviteMore:
      'Mi piace sviluppare software e ragionare sui problemi tecnici con altri sviluppatori. Per cominciare basta un messaggio al volo.',
    writeLabel: 'Scrivimi',
    cv: 'CV (PDF)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    instagram: 'Instagram',
  },
};
