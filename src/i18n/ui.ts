export const defaultLang = "en";

export const languages = {
  en: "English",
  "pt-BR": "Português (BR)",
  es: "Español",
  "zh-TW": "繁體中文",
} as const;

// Short labels for the corner language switcher.
export const languageShort = {
  en: "EN",
  "pt-BR": "PT",
  es: "ES",
  "zh-TW": "中文",
} as const;

// Which languages actually show up in the corner switcher.
// Add "es" / "zh-TW" back here once their press kits and finalized landings are ready.
export const switcherLanguages = ["en", "pt-BR"] as const satisfies readonly Lang[];

export type Lang = keyof typeof languages;

// PT-BR strings come verbatim from the original Webflow page.
// en / es / zh-TW are working translations: swap in your finalized
// localization strings here, this is the single source of truth.
export const ui = {
  "pt-BR": {
    "meta.title": "PODER — novo jogo de estratégia | 107 Games",
    "meta.description":
      "PODER: A cidade é sua para moldar. Garanta já na sua lista de desejos da Steam e não fique de fora no lançamento.",
    "hero.tagline": "Novo jogo<br>de estratégia",
    "hero.studio": "107 games<br>brazil",
    "hero.title": "A cidade é sua para moldar",
    "hero.subtitle":
      "Garanta já na sua lista de desejos<br>e não fique de fora no lançamento!",
    "hero.cta": "Adicionar ao Steam",
    "hero.press": "Press Kit",

    "press.meta.title": "PODER — Press Kit | 107 Games",
    "press.meta.description":
      "Press kit oficial de PODER: factsheet, descrição, screenshots, logotipos e contato para imprensa.",
    "press.back": "← Voltar ao site",
    "press.hero.eyebrow": "PRESS KIT",
    "press.hero.title": "PODER",
    "press.hero.subtitle":
      "Materiais para imprensa, criadores e parceiros. Atualizado em 2026.",
    "press.factsheet.title": "Factsheet",
    "press.factsheet.developer": "Desenvolvedora",
    "press.factsheet.location": "Local",
    "press.factsheet.locationValue": "São Paulo, Brasil",
    "press.factsheet.platforms": "Plataformas",
    "press.factsheet.platformsValue": "PC (Steam)",
    "press.factsheet.release": "Lançamento",
    "press.factsheet.releaseValue": "A definir",
    "press.factsheet.price": "Preço",
    "press.factsheet.priceValue": "A definir",
    "press.factsheet.genre": "Gênero",
    "press.factsheet.genreValue": "Estratégia urbana",
    "press.factsheet.languages": "Idiomas",
    "press.factsheet.languagesValue": "PT-BR, EN, ES, zh-TW",
    "press.factsheet.website": "Site",
    "press.downloads.title": "Downloads rápidos",
    "press.downloads.all": "Press kit completo (.zip)",
    "press.downloads.note": "Logotipos e screenshots individuais ficam disponíveis abaixo.",
    "press.contact.title": "Contato",
    "press.contact.note":
      "Respondemos em até 48 horas. Chaves de review, embargos, entrevistas — fique à vontade.",
    "press.about.title": "Sobre PODER",
    "press.about.body":
      "Você é o administrador de um distrito numa megalópole latino-americana de 12 milhões de habitantes, onde cada dia traz novas crises e decisões difíceis. Conserte uma rua e o centro vai exigir uma escola. Barre um acordo corrupto e seu partido corta sua verba. Apoie uma incorporadora e o distrito não vai esquecer. A cidade nunca desacelera. Cada problema resolvido gera outro, e cada escolha tem consequências.<br><br>Antes mesmo de começar, seu caminho é definido por uma de 5 origens de herói, um de 5 partidos políticos e um de 18 distritos — mais de 100 combinações iniciais únicas. Navegue pela corrupção, pela pressão política e pelos interesses em conflito enquanto constrói sua reputação e decide até onde está disposto a ir para se manter no poder.",
    "press.history.title": "História",
    "press.history.body":
      "A 107 Games é um estúdio independente focado em jogos de estratégia com identidade latino-americana. PODER é o primeiro projeto autoral do estúdio, em desenvolvimento desde 2025.",
    "press.features.title": "Features",
    "press.videos.title": "Trailer",
    "press.videos.placeholder":
      "Trailer em breve. Substitua a URL do embed em src/components/PressKit.astro.",
    "press.screenshots.title": "Screenshots",
    "press.screenshots.note": "Clique em qualquer imagem para abrir em tamanho real.",
    "press.arts.title": "Key art",
    "press.arts.note": "Capsulas Steam, bundle headers e arte conceitual.",
    "press.logos.title": "Logotipos",
    "press.logos.note": "Escolha PNG (transparente) ou SVG (vetor) para cada arquivo.",
    "press.logos.png": "PNG",
    "press.logos.svg": "SVG",
    "press.team.title": "Equipe",
    "press.team.body":
      "Pessoas por trás de PODER:",
    "press.team.aleksandra.role": "Fundadora · Design, conteúdo",
    "press.team.dmitriy.role": "Fundador · Dev & ops",
    "press.team.linkedIn": "LinkedIn →",
    "press.videos.download": "Baixar trailer .mp4 (Google Drive) ↗",
  },
  en: {
    "meta.title": "PODER — new strategy game | 107 Games",
    "meta.description":
      "PODER: the city is yours to shape. Add it to your Steam wishlist now and don't miss the launch.",
    "hero.tagline": "New<br>strategy game",
    "hero.studio": "107 games<br>brazil",
    "hero.title": "The city is yours to shape",
    "hero.subtitle":
      "Add it to your wishlist now<br>and don't miss the launch!",
    "hero.cta": "Add to Steam",
    "hero.press": "Press Kit",

    "press.meta.title": "PODER — Press Kit | 107 Games",
    "press.meta.description":
      "Official PODER press kit: factsheet, descriptions, screenshots, logos and press contact.",
    "press.back": "← Back to site",
    "press.hero.eyebrow": "PRESS KIT",
    "press.hero.title": "PODER",
    "press.hero.subtitle":
      "Materials for press, creators and partners. Last updated 2026.",
    "press.factsheet.title": "Factsheet",
    "press.factsheet.developer": "Developer",
    "press.factsheet.location": "Based in",
    "press.factsheet.locationValue": "São Paulo, Brazil",
    "press.factsheet.platforms": "Platforms",
    "press.factsheet.platformsValue": "PC (Steam)",
    "press.factsheet.release": "Release date",
    "press.factsheet.releaseValue": "TBA",
    "press.factsheet.price": "Price",
    "press.factsheet.priceValue": "TBA",
    "press.factsheet.genre": "Genre",
    "press.factsheet.genreValue": "City-shaping strategy",
    "press.factsheet.languages": "Languages",
    "press.factsheet.languagesValue": "PT-BR, EN, ES, zh-TW",
    "press.factsheet.website": "Website",
    "press.downloads.title": "Quick downloads",
    "press.downloads.all": "Full press kit (.zip)",
    "press.downloads.note": "Individual logos and screenshots are available below.",
    "press.contact.title": "Press contact",
    "press.contact.note":
      "We reply within 48 hours. Review keys, embargoes, interviews — all welcome.",
    "press.about.title": "About PODER",
    "press.about.body":
      "You are the district manager of a 12-million-person Latin American megacity, where every day brings new crises and difficult decisions. Fix a road and downtown demands a school. Block a corrupt deal and your party cuts your funding. Support a developer and your district will remember it. The city never slows down. Every solved problem creates another, and every choice has consequences.<br><br>Before you even begin, your path is shaped by one of 5 hero backstories, one of 5 political parties, and one of 18 districts — over 100 unique starting combinations. Navigate corruption, political pressure, and conflicting interests as you build your reputation and decide how far you are willing to go to stay in power.",
    "press.history.title": "History",
    "press.history.body":
      "107 Games is an independent studio focused on strategy games with a Latin American identity. PODER is the studio's first original project, in development since 2025.",
    "press.features.title": "Features",
    "press.videos.title": "Trailer",
    "press.videos.placeholder":
      "Trailer coming soon. Swap the embed URL in src/components/PressKit.astro.",
    "press.screenshots.title": "Screenshots",
    "press.screenshots.note": "Click any image to open at full size.",
    "press.arts.title": "Key art",
    "press.arts.note": "Steam capsules, bundle headers and concept art.",
    "press.logos.title": "Logos",
    "press.logos.note": "Pick PNG (transparent) or SVG (vector) for each file.",
    "press.logos.png": "PNG",
    "press.logos.svg": "SVG",
    "press.team.title": "Team",
    "press.team.body":
      "The people behind PODER:",
    "press.team.aleksandra.role": "Founder · Design, content",
    "press.team.dmitriy.role": "Founder · Dev & ops",
    "press.team.linkedIn": "LinkedIn →",
    "press.videos.download": "Download trailer .mp4 (Google Drive) ↗",
  },
  es: {
    "meta.title": "PODER — nuevo juego de estrategia | 107 Games",
    "meta.description":
      "PODER: la ciudad es tuya para moldear. Agrégalo ya a tu lista de deseos de Steam y no te pierdas el lanzamiento.",
    "hero.tagline": "Nuevo juego<br>de estrategia",
    "hero.studio": "107 games<br>brazil",
    "hero.title": "La ciudad es tuya para moldear",
    "hero.subtitle":
      "Agrégalo ya a tu lista de deseos<br>y no te pierdas el lanzamiento!",
    "hero.cta": "Añadir a Steam",
    "hero.press": "Press Kit",
  },
  "zh-TW": {
    "meta.title": "PODER — 全新策略遊戲 | 107 Games",
    "meta.description":
      "PODER：這座城市由你掌控。立即加入 Steam 願望清單，別錯過上市時刻。",
    "hero.tagline": "全新<br>策略遊戲",
    "hero.studio": "107 games<br>brazil",
    "hero.title": "這座城市由你掌控",
    "hero.subtitle": "立即加入願望清單<br>別錯過上市時刻！",
    "hero.cta": "加入 Steam 願望清單",
    "hero.press": "Press Kit",
  },
} as const;

export type UIKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    const strings = ui[lang] as Partial<Record<UIKey, string>>;
    return strings[key] ?? ui[defaultLang][key];
  };
}

// Shared, language-independent data.
export const social = [
  { name: "Patreon", href: "https://www.patreon.com/cw/Podergg", icon: "/assets/social/patreon.svg" },
  { name: "Discord", href: "https://discord.gg/X4HDVMByNu", icon: "/assets/social/discord.svg" },
  { name: "Reddit", href: "https://www.reddit.com/r/poder_game/", icon: "/assets/social/reddit.svg" },
  { name: "X", href: "https://x.com/poder_gg", icon: "/assets/social/x.svg" },
  { name: "Steam", href: "https://store.steampowered.com/app/4458740/PODER/", icon: "/assets/social/steam.svg" },
] as const;

export const STEAM_URL = "https://store.steampowered.com/app/4458740/PODER/";

// ----- Press kit -----
export const PRESS_CONTACT_EMAIL = "main@poder.gg";

export const PRESS_DOWNLOADS = {
  // Drop the full bundled zip here when you build it.
  // Logos and screenshots are downloaded per-asset on the page itself.
  all: "/assets/press-kit/poder-press-kit.zip",
} as const;

// YouTube embed URL — empty string falls back to the placeholder card.
export const PRESS_TRAILER_EMBED_URL = "https://www.youtube.com/embed/Zwo6-n0aA7g";
// External mp4 (Google Drive — Cloudflare Pages caps single assets at 25 MB).
export const PRESS_TRAILER_MP4 = "https://drive.google.com/file/d/15S3tv-BUE2zQ6jAa8CZ31kDlljRQV_UQ/view?usp=sharing";

// Localized bullet list under the Features section.
export const pressFeatures: Record<Lang, readonly string[]> = {
  "pt-BR": [
    "100+ combinações iniciais (5 origens × 5 partidos × 18 distritos)",
    "75 grupos populacionais diferenciados por renda, idade e crenças",
    "Cada escolha tem consequências reais sobre o distrito",
    "Flexibilidade moral: caminhos éticos ou corruptos",
    "Progressão de carreira do distrito até cargos políticos maiores",
  ],
  en: [
    "100+ starting combinations (5 hero backstories × 5 political parties × 18 districts)",
    "75 population groups differentiated by income, age and beliefs",
    "Every decision has consequences for the district and the city",
    "Moral flexibility: ethical or corrupt paths",
    "Career progression from district manager to higher political offices",
  ],
  es: [
    "100+ combinaciones iniciales (5 orígenes × 5 partidos × 18 distritos)",
    "75 grupos poblacionales por ingresos, edad y creencias",
    "Cada decisión tiene consecuencias reales en el distrito",
    "Flexibilidad moral: caminos éticos o corruptos",
    "Progresión de carrera de distrito a cargos políticos mayores",
  ],
  "zh-TW": [
    "超過 100 種起始組合（5 種背景 × 5 個政黨 × 18 個區）",
    "依收入、年齡與信仰劃分的 75 個人口群體",
    "每個決策都對轄區產生實際後果",
    "道德彈性：選擇正派或腐敗的路徑",
    "從區長到更高政治職位的職涯成長",
  ],
};

export type PressScreenshot = { src: string; alt: string };
export type PressArt = { src: string; label: string };
export type PressLogo = { label: string; svg: string; png: string };

// Files live under /public/assets/press-kit/. Filenames keep their
// original casing/spacing — the browser handles URL-encoding.
const PK = "/assets/press-kit";

export const pressScreenshots: readonly PressScreenshot[] = [
  { src: `${PK}/screens/1. Main screen_default.png`,                                  alt: "Main screen — default" },
  { src: `${PK}/screens/2. Main screen_event selection (base).png`,                   alt: "Main screen — event selection (base)" },
  { src: `${PK}/screens/3. Main screen_event selection (info).png`,                   alt: "Main screen — event selection (info)" },
  { src: `${PK}/screens/4. New game_all select.png`,                                  alt: "New game — all select" },
  { src: `${PK}/screens/5. New game_popup_hero backstory.png`,                        alt: "New game — hero backstory popup" },
  { src: `${PK}/screens/6. New game_popup_political party.png`,                       alt: "New game — political party popup" },
  { src: `${PK}/screens/7. Main screen_window_demographics & population segments.png`,alt: "Demographics & population segments" },
  { src: `${PK}/screens/8. Main screen_district income statistics.png`,               alt: "District income statistics" },
];

export const pressArts: readonly PressArt[] = [
  { src: `${PK}/arts/Main Capsule.png`,         label: "Main capsule" },
  { src: `${PK}/arts/Vertical Capsule.png`,     label: "Vertical capsule" },
  { src: `${PK}/arts/Bundle Header.png`,        label: "Bundle header" },
  { src: `${PK}/arts/Bundle Header-1.png`,      label: "Bundle header (alt)" },
  { src: `${PK}/arts/9. Hero's backstory.png`,  label: "Hero's backstory" },
  { src: `${PK}/arts/hero's backstory.png`,     label: "Hero's backstory (alt)" },
];

export const pressLogos: readonly PressLogo[] = [
  {
    label: "Library logo",
    svg: `${PK}/logo/Library Logo.svg`,
    png: `${PK}/logo/Library Logo.png`,
  },
  {
    label: "Community icon",
    svg: `${PK}/logo/Community Icon.svg`,
    png: `${PK}/logo/Community Icon.png`,
  },
  {
    label: "Developer logo",
    svg: `${PK}/logo/Developer Logo.svg`,
    png: `${PK}/logo/Developer Logo.png`,
  },
  {
    label: "Developer logo (alt)",
    svg: `${PK}/logo/Developer Logo-1.svg`,
    png: `${PK}/logo/Developer Logo-1.png`,
  },
];

// Root path for each locale.
export function localePath(lang: Lang): string {
  return lang === defaultLang ? "/" : `/${lang}`;
}

// EN is the default and lives at /press-kit; PT-BR has its own; others fall back to EN.
export function pressKitUrl(lang: Lang): string {
  if (lang === "pt-BR") return "/pt-BR/press-kit";
  return "/press-kit";
}

// Where the language switcher sends you when you pick a new language.
// "home" → that language's landing.
// "press-kit" → that language's press kit if it exists, otherwise its landing.
export function langUrl(target: Lang, route: "home" | "press-kit"): string {
  if (route === "press-kit") {
    if (target === "en") return "/press-kit";
    if (target === "pt-BR") return "/pt-BR/press-kit";
    return localePath(target); // es / zh-TW have no press kit yet → land them on home.
  }
  return localePath(target);
}

// ----- Team members for the press-kit "Team" section -----
export type PressTeamMember = {
  name: string;
  photo: string;
  linkedIn?: string;
  // i18n key for the role label — looked up via t() in the component.
  roleKey: UIKey;
};

export const pressTeam: readonly PressTeamMember[] = [
  {
    name: "Aleksandra Grineva",
    photo: "/assets/team/aleksandra.jpg",
    linkedIn: "https://www.linkedin.com/in/aleksandra-grineva/",
    roleKey: "press.team.aleksandra.role",
  },
  {
    name: "Dmitriy Valitskiy",
    photo: "/assets/team/Dmitriy.jpg",
    linkedIn: "https://www.linkedin.com/in/valitskiydmitriy/",
    roleKey: "press.team.dmitriy.role",
  },
];
