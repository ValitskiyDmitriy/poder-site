export const defaultLang = "pt-BR";

export const languages = {
  "pt-BR": "Português (BR)",
  en: "English",
  es: "Español",
  "zh-TW": "繁體中文",
} as const;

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
  },
} as const;

export type UIKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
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
