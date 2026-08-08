import { l } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * /unchaos — the deep dive.
 *
 * Assumes the visitor already read the main page, so it does not repeat the
 * biography. It answers the engineering questions instead: why a separate
 * product, what came across from the live game, and where the work went.
 * No dates.
 * ---------------------------------------------------------------------------
 */

export const unchaos = {
  eyebrow: l("Project · pre-release", "Проект · до релиза"),
  title: "Unchaos",
  lede: l(
    "The world from a game I have been inside for years, rebuilt on a foundation that can carry what comes next.",
    "Мир из игры, внутри которой я провёл годы, пересобранный на фундаменте, способном выдержать то, что будет дальше.",
  ),

  premiseTitle: l("Premise", "Замысел"),
  body: [
    l(
      "Unchaos is not a remaster, not a port, and not a private server with new textures. It is also — on purpose — **not a successor to HardLC.** We looked hard at making it one.",
      "Unchaos — не ремастер, не порт и не приватный сервер с новыми текстурами. И он же — намеренно — **не преемник HardLC.** Мы всерьёз рассматривали такой вариант.",
    ),
    l(
      "The migration nuances outnumbered the benefits, and after three-plus years an audience is ready for a different thing rather than the same thing with better lighting. So: a separate product, starting clean, on Unreal Engine 5 and native C++.",
      "Нюансов переезда оказалось больше, чем выгоды, а после трёх с лишним лет аудитория готова к чему-то другому, а не к тому же самому с лучшим светом. Значит — отдельный продукт, с чистого листа, на Unreal Engine 5 и нативном C++.",
    ),
    l(
      "It has been built in the background the entire time the live game kept running. That is slower than doing one thing at a time, and it is the only way it could have happened at all: **the live game is what paid for the understanding.**",
      "Он строился в фоне всё то время, пока живая игра продолжала работать. Это медленнее, чем делать по одной вещи за раз, — и это единственный способ, которым это вообще могло случиться: **живая игра и оплатила понимание.**",
    ),
  ],

  /* ------------------------------------------------------------- LEDGER -- */

  ledgerLabel: l("The ledger", "Реестр"),
  ledgerHead: l("What stays. What goes.", "Что остаётся. Что уходит."),
  ledger: {
    keep: {
      k: l("KEPT", "ОСТАВЛЕНО"),
      note: l(
        "Because removing it would remove the game.",
        "Потому что убрать это — значит убрать игру.",
      ),
      items: [
        l("Progression that takes real time", "Прогресс, который требует настоящего времени"),
        l("A world you learn by walking it", "Мир, который узнаёшь, пройдя его ногами"),
        l("Class identity with sharp edges", "Классы с острыми углами и характером"),
        l("Trading and player economy", "Торговля и игровая экономика"),
        l("Open-world contest over spawns", "Борьба за споты в открытом мире"),
        l("The original silhouette of the map", "Оригинальный силуэт карты"),
        l("Wherever the hands already expect things", "То, где руки уже привыкли искать"),
      ],
    },
    change: {
      k: l("CHANGED", "ИЗМЕНЕНО"),
      note: l(
        "Because it was never design — it was the technology of its time.",
        "Потому что это был не дизайн, а технология своего времени.",
      ),
      items: [
        l("Seven-click inventory operations", "Операции в инвентаре в семь кликов"),
        l("Tooltips that hid the actual numbers", "Тултипы, скрывающие настоящие числа"),
        l("No map, no minimap, no waypoints", "Ни карты, ни миникарты, ни маркеров"),
        l(
          "An interface that broke above one resolution",
          "Интерфейс, разваливающийся выше одного разрешения",
        ),
        l("Client authority in the wrong places", "Клиентский авторитет там, где его быть не должно"),
        l(
          "Patching that meant re-downloading everything",
          "Патчи, означавшие перекачку всего заново",
        ),
        l("A foundation with nothing left above it", "Фундамент, над которым больше нечего строить"),
      ],
    },
  },

  /* -------------------------------------------------------- CARRIED OVER - */

  carriedTitle: l("What came across", "Что переехало"),
  carriedHead: l(
    "Nothing came across\nbecause it was already there.",
    "Ничто не переехало\nпросто потому, что было.",
  ),
  carriedBody: l(
    "A clean start means everything has to argue for its seat. Three things won that argument outright — and all three were proved by the live game rather than claimed by a design document.",
    "Чистый лист означает, что каждому придётся отстоять своё место. Три вещи выиграли этот спор сразу — и все три доказала живая игра, а не дизайн-документ.",
  ),
  carried: [
    {
      k: l("THE INTERFACE", "ИНТЕРФЕЙС"),
      v: l(
        "This is the second time I have rebuilt every window in this game. The first time taught me which ones not to move.",
        "Это второй раз, когда я переделываю каждое окно в этой игре. Первый научил, какие из них двигать нельзя.",
      ),
    },
    {
      k: l("TOURNAMENTS", "ТУРНИРЫ"),
      v: l(
        "The automatic tournament system. On the live game it ran itself, week after week, with nobody standing over it.",
        "Автоматическая турнирная система. На живой игре она вела себя сама, неделя за неделей, без надзирателя.",
      ),
    },
    {
      k: l("BATTLE OF ALLIANCES", "БИТВА АЛЬЯНСОВ"),
      v: l(
        "Built for HardLC, and the kind of system players organise their week around. That is the only review that counts.",
        "Сделана для HardLC, и это система, вокруг которой игроки строят свою неделю. Единственный отзыв, который имеет значение.",
      ),
    },
  ],

  /* ------------------------------------------------------------ PILLARS -- */

  pillarsTitle: l("Where the work went", "Куда ушла работа"),
  pillars: [
    {
      k: l("WORLD", "МИР"),
      title: l("A world that streams", "Мир, который стримится"),
      body: l(
        "World Partition and HLOD across large exteriors, rebuilt from the original layout rather than invented. Distant silhouettes stay recognisable — players navigate this world by landmark, and those landmarks had to survive the trip.",
        "World Partition и HLOD на больших экстерьерах, собранных по оригинальной планировке, а не придуманных заново. Дальние силуэты остаются узнаваемыми: в этом мире ориентируются по ориентирам, и они обязаны были пережить переезд.",
      ),
      tags: ["World Partition", "HLOD", "streaming", "landscape", "level design"],
      plate: "worldShot",
    },
    {
      k: l("INTERFACE", "ИНТЕРФЕЙС"),
      title: l("A window system that scales", "Оконная система, которая масштабируется"),
      body: l(
        "CommonUI with an MVVM layer underneath: one window manager, one focus model, one set of input rules. Inventory, tooltips, minimap, maps and vendor screens are the same machinery — which is why the tenth window costs almost nothing, and why the hundredth will not become a special case.",
        "CommonUI со слоем MVVM под ним: один менеджер окон, одна модель фокуса, один набор правил ввода. Инвентарь, тултипы, миникарта, карты и окна торговцев — одна и та же механика. Поэтому десятое окно стоит почти ничего, а сотое не станет частным случаем.",
      ),
      tags: ["CommonUI", "MVVM", "window manager", "tooltips", "minimap", "input routing"],
      plate: "unrealUiShot",
    },
    {
      k: l("LOOK", "ОБЛИК"),
      title: l("Modern rendering, old identity", "Современный рендер, старая идентичность"),
      body: l(
        "Materials and Niagara replace effects that used to be shader assembly, but the reference is always the original: the same colour language, the same readability in a crowded fight. A skill has to be identifiable from across the screen before it is allowed to be pretty.",
        "Материалы и Niagara заменяют эффекты, которые когда-то были шейдерным ассемблером, но эталон всегда оригинал: тот же язык цвета, та же читаемость в плотном бою. Умение сначала обязано опознаваться через весь экран и только потом имеет право быть красивым.",
      ),
      tags: ["Niagara", "materials", "shaders", "lighting", "post"],
      plate: "vfxShot",
    },
    {
      k: l("PIPELINE", "ПАЙПЛАЙН"),
      title: l("Assets nobody exported", "Ассеты, которые никто не экспортировал"),
      body: l(
        "The original content lives in the engine's own containers, with no exporter and no documentation. Getting it out meant reading the formats and writing the tooling: a Blender round-trip that loses nothing, plus batch conversion for meshes, animation, textures and world data. That tooling is the reason this is a rebuild and not a remake.",
        "Оригинальный контент лежит в собственных контейнерах движка — без экспортёра и без документации. Чтобы его достать, пришлось прочитать форматы и написать инструменты: обмен с Blender без потерь плюс пакетная конвертация мешей, анимации, текстур и данных мира. Именно эти инструменты делают проект пересборкой, а не ремейком.",
      ),
      tags: ["binary formats", "Blender round-trip", "batch conversion", "asset pipeline"],
      plate: "toolShot",
    },
  ],

  /* ------------------------------------------------------------ SYSTEMS -- */

  systemsTitle: l("Under the hood", "Под капотом"),
  systems: [
    {
      k: "GAMEPLAY",
      v: l(
        "Data-driven stats, items, skills and quests in native C++",
        "Data-driven статы, предметы, умения и квесты на нативном C++",
      ),
    },
    {
      k: "NETWORK",
      v: l(
        "Server-authoritative simulation, replication budget measured per feature",
        "Симуляция с авторитетом сервера, бюджет репликации измеряется по каждой фиче",
      ),
    },
    {
      k: "SERVICES",
      v: l(
        "Accounts, auth, patching and game services, already live",
        "Аккаунты, авторизация, патчинг и игровые сервисы — уже работают",
      ),
    },
    {
      k: "PERF",
      v: l(
        "Frame budget tracked per subsystem, not discovered at the end",
        "Бюджет кадра отслеживается по подсистемам, а не выясняется в конце",
      ),
    },
    {
      k: "TOOLS",
      v: l(
        "Editor utilities and converters, so content work does not route through one person",
        "Утилиты редактора и конвертеры, чтобы работа над контентом не шла через одного человека",
      ),
    },
    {
      k: "WEB",
      v: l(
        "Site, wiki, account portal and launcher backend, shipped ahead of the client",
        "Сайт, вики, личный кабинет и бэкенд лаунчера выпущены раньше клиента",
      ),
    },
  ],

  /* ----------------------------------------------------------- TIMELINE -- */

  timelineTitle: l("How it got here", "Как оно сюда пришло"),
  timeline: [
    {
      y: l("Phase 01", "Этап 01"),
      t: l("Understanding", "Понимание"),
      d: l(
        "Live operation of the original, and the engine read from both forks at once.",
        "Эксплуатация оригинала вживую — и движок, читаемый сразу по двум форкам.",
      ),
    },
    {
      y: l("Phase 02", "Этап 02"),
      t: l("Modernization", "Модернизация"),
      d: l(
        "64-bit, DirectX 9, HLSL, documented formats — on a client with players on it.",
        "64 бита, DirectX 9, HLSL, задокументированные форматы — на клиенте с живыми игроками.",
      ),
    },
    {
      y: l("Phase 03", "Этап 03"),
      t: l("Conversion", "Конвертация"),
      d: l(
        "Asset tooling, world reconstruction, first Unreal vertical slice — in the background, while the live game kept running.",
        "Тулзы для ассетов, реконструкция мира, первый вертикальный срез на Unreal — в фоне, пока живая игра продолжала работать.",
      ),
    },
    {
      y: l("Now", "Сейчас"),
      t: l("Production", "Производство"),
      d: l(
        "Systems complete, polish pass, web ecosystem live.",
        "Системы готовы, идёт полировка, веб-экосистема работает.",
      ),
    },
    {
      y: l("Next", "Дальше"),
      t: l("Release", "Релиз"),
      d: l("Months, not years.", "Месяцы, не годы."),
    },
  ],

  closing: l(
    "Preservation is not nostalgia. It is knowing which constraints were load-bearing.",
    "Сохранение — это не ностальгия. Это понимание, какие ограничения были несущими.",
  ),

  linksLabel: l("Project links", "Ссылки проекта"),
  linksNote: l(
    "Live, but not announced yet — the switch for these is in site.config.json.",
    "Работают, но анонса ещё не было — переключатель для них лежит в site.config.json.",
  ),
};
