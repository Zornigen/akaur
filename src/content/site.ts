import { l, type L } from "@/i18n";
import siteConfig from "../../site.config.json";

/**
 * ---------------------------------------------------------------------------
 * SITE CONFIG — edit this file, not the components.
 * Every visible string is l("english", "русский").
 * ---------------------------------------------------------------------------
 */

export const site = {
  name: "Alex Kaur",

  role: l("Game & systems developer", "Разработчик игр и систем"),
  tagline: l("I kept going one layer deeper.", "Я всё время спускался на слой ниже."),
  taglineSub: l(
    "Engines · C++ · Graphics · Online worlds · Everything under them",
    "Движки · C++ · Графика · Онлайн-миры · И всё, что под ними",
  ),
  heroNote: l(
    "Years of taking systems apart, running them in production, and eventually rebuilding them.",
    "Годы ушли на то, чтобы разбирать системы, эксплуатировать их вживую и в итоге собирать заново.",
  ),

  description: l(
    "Alex Kaur has spent years going down the stack — engine internals and custom formats, a renderer migrated underneath a live game, the servers and infrastructure behind it, and now a new world built on Unreal Engine 5.",
    "Alex Kaur годами спускался по стеку: внутренности движка и свои форматы, рендер, заменённый под живой игрой, серверы и инфраструктура за ней — и теперь новый мир на Unreal Engine 5.",
  ),

  /** Single source of truth: site.config.json at the repo root. */
  url: siteConfig.url.replace(/\/$/, ""),

  email: "zornigen@gmail.com",
};

/**
 * One switch for every outbound link to hardlc.com. The project is described
 * either way — only the clickable public association disappears.
 */
export const flags = {
  showPublicHardLCLink: siteConfig.showPublicHardLCLink,
  showPublicUnchaosLink: siteConfig.showPublicUnchaosLink,
};

/**
 * Running right now, with real users on it. The counterweight to the Unchaos
 * section: evidence of operation, not of one project. Keep the numbers honest.
 */
export const live = {
  name: "Hard Last Chaos",
  short: "HardLC",
  href: "https://hardlc.com",
  what: l("Live MMORPG across three regions", "Живая MMORPG в трёх регионах"),
  metrics: [
    { k: l("Peak, EU zone", "Пик, евро-зона"), v: "~1100" },
    { k: l("TH region", "Тайский регион"), v: "1000+" },
    { k: l("Regions", "Регионы"), v: "EU · CIS · TH" },
    { k: l("Sieges", "Осады"), v: l("weekly", "еженедельно") },
  ],
};

/** Pre-release, unannounced. Linked only when flags.showPublicUnchaosLink is on. */
export const unchaosLinks = {
  site: "https://unchaos.net",
  wiki: "https://wiki.unchaos.net",
};

/** Unchaos status board. Update as the project moves. */
export const status = {
  project: "Unchaos",
  headline: l("Approaching release.", "Близко к релизу."),
  window: l("Soon, and not vaguely", "Скоро, и не расплывчато"),
  lines: [
    {
      k: "ENGINE",
      v: l("Unreal Engine 5", "Unreal Engine 5"),
      note: l("gameplay, world, UI, rendering", "геймплей, мир, интерфейс, рендер"),
    },
    {
      k: "CLIENT",
      v: l("In content lock-down", "Контент заморожен"),
      note: l("systems complete, polish pass", "системы готовы, идёт полировка"),
    },
    {
      k: "SERVICES",
      v: l("Live", "В работе"),
      note: l("auth, accounts, game services", "авторизация, аккаунты, игровые сервисы"),
    },
    {
      k: "WEB",
      v: l("Shipped", "Выпущено"),
      note: l("site, account portal, patch delivery", "сайт, личный кабинет, доставка патчей"),
    },
    {
      k: "INFRA",
      v: l("Operating", "Работает"),
      note: l("Linux nodes, edge proxies, CDN", "Linux-ноды, edge-прокси, CDN"),
    },
  ],
  windowLabel: "WINDOW",
  windowNote: l("the honest answer is “close”", "если честно — «скоро»"),
};

/**
 * PLACEHOLDER REGISTRY
 * Every slot expecting a real asset. <Plate> renders a marked placeholder
 * until `src` is filled in. Drop files into /public/media and set the path.
 */
export type PlateData = {
  id: string;
  label: L;
  hint: L;
  ratio: string;
  src?: string;
  kind?: "image" | "video";
};

export const plates: Record<string, PlateData> = {
  seriousShot: {
    id: "SERIOUS ENGINE SCREENSHOT",
    label: l(
      "SeriousSkaStudio — the engine's own model editor",
      "SeriousSkaStudio — родной редактор моделей движка",
    ),
    hint: l(
      "Editor viewport, debug geometry or a wireframe view. The era should be obvious.",
      "Вьюпорт редактора, отладочная геометрия или каркас. Эпоха должна считываться сразу.",
    ),
    ratio: "16 / 9",
    src: "/media/serious-ska-studio.webp",
  },
  omniShot: {
    id: "OMNICHAOS SCREENSHOT",
    label: l("OmniChaos — an open-world fight", "OmniChaos — бой в открытом мире"),
    hint: l(
      "An old page from omnichaos.com, or in-game from that period. Period-accurate is better than pretty.",
      "Старая страница omnichaos.com или скриншот из игры тех лет. Достоверность важнее красоты.",
    ),
    ratio: "16 / 9",
    src: "/media/omnichaos-world.webp",
  },
  hardlcShot: {
    id: "HARDLC SCREENSHOT",
    label: l("HardLC — live world or site", "HardLC — живой мир или сайт"),
    hint: l(
      "A siege, a crowded town, or the site itself. Something with people in it.",
      "Осада, забитый город или сам сайт. Что-то, где видно живых людей.",
    ),
    ratio: "21 / 9",
  },
  unchaosHero: {
    id: "UNCHAOS HERO VIDEO",
    label: l("Unchaos — hero capture", "Unchaos — главный ролик"),
    hint: l(
      "In-engine flythrough or combat capture. 16:9, muted, ~10s loop.",
      "Пролёт камерой или бой прямо из движка. 16:9, без звука, петля ~10 сек.",
    ),
    ratio: "16 / 9",
    kind: "video",
  },
  legacyShot: {
    id: "OLD LAST CHAOS SCREENSHOT",
    label: l("Last Chaos — original client", "Last Chaos — оригинальный клиент"),
    hint: l(
      "Original 2000s client. Keep the era: fixed-function look, old UI.",
      "Клиент из середины 2000-х. Сохрани эпоху: старый рендер, старый интерфейс.",
    ),
    ratio: "16 / 10",
  },
  unrealShot: {
    id: "UNCHAOS UE SCREENSHOT",
    label: l("Unchaos — same scene, rebuilt", "Unchaos — та же сцена, заново"),
    hint: l(
      "Ideally the same location as the legacy shot. That comparison is the point.",
      "В идеале — та же локация, что и на старом скриншоте. Ради сравнения всё и затевалось.",
    ),
    ratio: "16 / 10",
  },
  worldShot: {
    id: "WORLD SCREENSHOT",
    label: l("World / landscape", "Мир / ландшафт"),
    hint: l(
      "Wide exterior. World Partition streaming, HLOD, distant silhouettes.",
      "Широкий экстерьер. Стриминг World Partition, HLOD, дальние силуэты.",
    ),
    ratio: "21 / 9",
  },
  /** The live client's interface — the first of the two rebuilds. */
  uiShot: {
    id: "UI SCREENSHOT",
    label: l(
      "HardLC — the interface, rebuilt window by window",
      "HardLC — интерфейс, переделанный окно за окном",
    ),
    hint: l(
      "Inventory, tooltips, minimap. Show density handled well.",
      "Инвентарь, тултипы, миникарта. Покажи, что плотность под контролем.",
    ),
    ratio: "16 / 9",
    src: "/media/hardlc-interface.webp",
  },
  /** The second rebuild. Must not reuse the legacy shot — different engine. */
  unrealUiShot: {
    id: "UNCHAOS UI SCREENSHOT",
    label: l("Unchaos — the interface in Unreal", "Unchaos — интерфейс на Unreal"),
    hint: l(
      "CommonUI + MVVM in the new client. Same density, same familiar placement, new machinery.",
      "CommonUI + MVVM в новом клиенте. Та же плотность, те же привычные места, новая механика.",
    ),
    ratio: "16 / 9",
  },
  vfxShot: {
    id: "VFX / NIAGARA SCREENSHOT",
    label: l("Effects pass", "Эффекты"),
    hint: l("Niagara, materials, skill effects.", "Niagara, материалы, эффекты умений."),
    ratio: "4 / 3",
  },
  toolShot: {
    id: "TOOLING SCREENSHOT",
    label: l("Asset conversion tooling", "Тулза для конвертации ассетов"),
    hint: l(
      "Converter output, editor utility, or a terminal mid-pipeline run.",
      "Вывод конвертера, утилита в редакторе или терминал посреди прогона пайплайна.",
    ),
    ratio: "4 / 3",
  },
};
