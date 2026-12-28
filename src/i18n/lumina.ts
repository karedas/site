import type { Locale } from './index';

type Story = {
  title: string;
  description: string;
  ogImageAlt: string;
  status: string;
  lead: string;
  byline: string;
  explore: string;
  official: string;
  heading: string;
  question: string;
  implementation: string;
  slider: string;
  day: string;
  torch: string;
  hint: string;
  gallery: string;
  client: string;
  open: string;
  scenes: [string, string, string];
  alts: [string, string, string];
  back: string;
};

export const lumina: Record<Locale, Story> = {
  it: {
    title: 'Lumina 2.0 · Dietro le quinte del gioco di Andrea Lisi',
    description:
      'Come progetto Lumina, un gioco di ruolo testuale multiplayer. Confronta il Valico della Spina di giorno e alla luce di una torcia.',
    ogImageAlt: 'Lumina 2.0, Il reame delle Sette Lance. Una valle tra le montagne di Xandria.',
    status: 'Progetto personale in sviluppo',
    lead: 'Un gioco di ruolo online in cui esplori Xandria insieme ad altri giocatori, un comando alla volta.',
    byline:
      'Sono Andrea Lisi. Progetto l’interfaccia di Lumina e sviluppo il client e il server di gioco.',
    explore: 'Confronta le due viste',
    official: 'Sito ufficiale del gioco',
    heading: 'Fin dove arriva la luce?',
    question:
      'A mezzogiorno, dal Valico della Spina, riesci a seguire il sentiero fino al bosco. All’aurora, nella bufera, il sentiero è ancora lì. Quanto dovrebbe mostrartene la mappa?',
    implementation:
      'Per questo tengo insieme mappa e racconto. Se il testo dice che sei al buio e la mappa rivela già il bosco, ti ho appena tolto un motivo per accendere la torcia.',
    slider: 'Porzione della mappa visibile a mezzogiorno',
    day: 'Mezzogiorno',
    torch: 'Torcia',
    hint: 'Trascina il cursore o usa le frecce per confrontare le due schermate.',
    gallery: 'Dentro il client',
    client:
      'In un MUD, un gioco di ruolo testuale condiviso, devi poter rileggere una conversazione anche mentre ti muovi. Ho dato alla mappa uno spazio a sinistra e riunito azioni, dialoghi e descrizioni in un unico diario a destra. Il comando successivo si scrive sempre nello stesso punto.',
    open: 'Ingrandisci',
    scenes: ['Il valico con la torcia', 'La sala della locanda', 'La città di notte'],
    alts: [
      'Il client mostra la torcia equipaggiata, i due comandi e il sentiero illuminato.',
      'La sala della locanda vista dall’alto, accanto al diario e alla riga di comando.',
      'Una strada di notte con le luci dei lampioni e le sagome dei personaggi.',
    ],
    back: 'Torna ai miei progetti',
  },
  en: {
    title: 'Lumina 2.0 · Behind the game with Andrea Lisi',
    description:
      'How I design Lumina, a multiplayer text RPG. Compare the same mountain pass in daylight and by torchlight, then explore the game client.',
    ogImageAlt: 'Lumina 2.0, Il reame delle Sette Lance. A valley in the mountains of Xandria.',
    status: 'Personal project in development',
    lead: 'An online role-playing game where you explore Xandria with other players, one typed command at a time.',
    byline: 'I’m Andrea Lisi. I design Lumina’s interface and develop the game client and server.',
    explore: 'Compare the two views',
    official: 'Official game website',
    heading: 'How far can you see?',
    question:
      'At noon on the Valico della Spina, you can trace the path all the way to the woods. At dawn in a snowstorm, the path is still there. How much of it should the map give away?',
    implementation:
      'That’s why I design the map and the narrative together. If the text says you’re in the dark and the map already shows the woods, I’ve just taken away a reason to light the torch.',
    slider: 'Portion of the map shown at noon',
    day: 'Noon',
    torch: 'Torchlight',
    hint: 'Drag the slider or use the arrow keys to compare the two screenshots.',
    gallery: 'Inside the client',
    client:
      'In a MUD, a shared text-based role-playing game, you need to be able to reread a conversation while you move. I gave the map its own space on the left and kept actions, dialogue and descriptions together in one log on the right. The next command always goes in the same place.',
    open: 'Enlarge',
    scenes: ['The pass by torchlight', 'Inside the inn', 'The city at night'],
    alts: [
      'The client shows an equipped torch, both commands and the illuminated trail.',
      'A floor plan of the inn beside the story log and command line.',
      'A street at night with pools of lamplight and character silhouettes.',
    ],
    back: 'Back to my projects',
  },
};
