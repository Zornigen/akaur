import { l } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * STORY COPY — every sentence on the main page, in narrative order.
 *
 * The site is a career, not a project page. Unchaos is the climax of the
 * sequence, never its premise. No dates anywhere: the order matters, the years
 * do not. `**bold**` and `*italic*` are rendered by <Rich />; `\n` in a
 * headline becomes a line break.
 * ---------------------------------------------------------------------------
 */

/* ========================================================== 01 · ORIGIN == */

export const origin = {
  n: "01",
  era: "engine",
  title: l("Origin", "Начало"),
  eyebrow: l("Engine internals · Serious Engine 1.5", "Внутренности движка · Serious Engine 1.5"),
  head: l(
    "The game came with an engine.\nSo I went and read it.",
    "К игре прилагался движок.\nЯ пошёл его читать.",
  ),
  body: [
    l(
      "Last Chaos runs on the Serious Engine — Croteam's, licensed and then rewritten hard enough by Barunson that the version number stops being useful. Nominally 1.5. In practice, a fork with its own opinions.",
      "Last Chaos работает на Serious Engine — движке Croteam, лицензированном и переписанном Barunson достаточно сильно, чтобы номер версии перестал что-то значить. Формально 1.5. На практике — форк со своими взглядами.",
    ),
    l(
      "Croteam eventually put their engine source on GitHub, which sounds like the end of the problem and is not. **Their source renders through OpenGL. The Last Chaos fork renders through DirectX 8.1b.** Same ancestor, two different renderers, years of divergence in between. It is a map of a country that has since been rebuilt: extremely useful, and never to be trusted blindly.",
      "Croteam в итоге выложили исходники движка на GitHub — звучит как конец проблемы, но нет. **Их исходник рисует через OpenGL. Форк Last Chaos — через DirectX 8.1b.** Общий предок, два разных рендера и годы расхождения между ними. Это карта страны, которую с тех пор перестроили: крайне полезно и никогда не стоит доверять вслепую.",
    ),
    l(
      "Reading both taught me what an engine actually keeps: geometry in specific structures, polygons and triangles laid out the way one particular renderer wanted them, local space against world space and the transforms between, materials, textures, normals, tangents. Get a convention wrong and the geometry is technically correct and lit completely wrong, which is a fast way to learn what those vectors are for.",
      "Чтение обоих научило тому, что движок на самом деле хранит: геометрию в конкретных структурах, полигоны и треугольники, разложенные так, как хотел один конкретный рендер, локальное пространство против мирового и преобразования между ними, материалы, текстуры, нормали, тангенты. Ошибись в соглашении — и геометрия формально верна, но освещена совершенно неправильно. Быстрый способ понять, зачем нужны эти векторы.",
    ),
    l(
      "What came out of it was tooling. A lot of it — including a **Blender plugin that moves assets in and out of the engine's own formats, both directions, losing nothing.** After that, content work stopped needing me in the room.",
      "Результатом стали инструменты. Много. В том числе **плагин для Blender, который гоняет ассеты в форматы движка и обратно, в обе стороны, без потерь.** После этого работа с контентом перестала требовать моего присутствия.",
    ),
  ],
  tags: [
    l("Serious Engine 1.5", "Serious Engine 1.5"),
    l("OpenGL source ↔ DX8.1b fork", "исходник на OpenGL ↔ форк на DX8.1b"),
    l("world geometry", "геометрия мира"),
    l("local ↔ world space", "локальные ↔ мировые координаты"),
    l("normals & tangents", "нормали и тангенты"),
    l("lossless Blender round-trip", "Blender в обе стороны без потерь"),
    l("content tooling", "тулзы для контента"),
  ],
  pull: l(
    "If a system stops me from doing something,\nI usually start taking apart the layer *below* it.",
    "Если система мешает мне что-то сделать,\nя обычно начинаю разбирать слой *под* ней.",
  ),
};

/* ===================================================== 02 · FOUNDATIONS == */

export const experiments = {
  n: "02",
  era: "lab",
  title: l("Foundations", "Фундамент"),
  eyebrow: l("The client as a laboratory", "Клиент как лаборатория"),
  head: l(
    "Then I started replacing\nthe foundations underneath it.",
    "Потом я начал менять\nфундамент под ним.",
  ),
  body: [
    l(
      "The stock client is 32-bit, DirectX 8.1b, and its shaders are the assembly kind you write out by hand. The client I work on now is 64-bit, DirectX 9 and HLSL. Each of those is one short sentence and a very long stretch of calendar.",
      "Стоковый клиент — 32-битный, DirectX 8.1b, и шейдеры в нём того самого вида, который пишут ассемблерным текстом руками. Клиент, с которым я работаю сейчас, — 64-битный, DirectX 9 и HLSL. Каждый такой переход — одно короткое предложение и очень длинный отрезок календаря.",
    ),
    l(
      "**8.1b and 9 look adjacent and are not.** They differ in how resources are managed, how state is set and how shaders are fed — so a migration is not search-and-replace. It is re-deriving what the old code was actually asking the GPU for, then asking a different API for the same picture. Moving from 32 to 64 bit is the same shape of problem one layer down: every assumption about pointer width and struct layout that stayed invisible for twenty years becomes visible at once.",
      "**8.1b и 9 выглядят соседними, но не являются ими.** Они по-разному управляют ресурсами, по-разному выставляют состояние и по-разному кормят шейдеры — поэтому миграция это не «найти и заменить». Это восстановление того, о чём старый код на самом деле просил GPU, и просьба к другому API нарисовать ту же картинку. Переход с 32 на 64 бита — задача той же формы уровнем ниже: каждое допущение о ширине указателя и раскладке структур, невидимое двадцать лет, становится видимым разом.",
    ),
    l(
      "Around all of that sat the smaller experiments: edge detection kernels, normal map handling, texture processing, work moved onto the GPU because that is where it belongs. None of it was a project. All of it was the same habit — a rendering pipeline is a very fast machine for deciding what a pixel should be, and it is worth knowing exactly how it decides.",
      "Вокруг всего этого крутились эксперименты помельче: ядра детекции границ, работа с картами нормалей, обработка текстур, перенос вычислений на GPU, потому что там им и место. Ничто из этого не было проектом. Всё это было одной привычкой: пайплайн рендеринга — очень быстрая машина для решения, каким будет пиксель, и стоит точно знать, как именно он решает.",
    ),
  ],
  items: [
    { k: "32-BIT → 64-BIT", v: l("every hidden assumption, at once", "все скрытые допущения разом") },
    { k: "DX8.1b → DX9", v: l("not adjacent, despite the numbering", "не соседи, вопреки нумерации") },
    { k: "ASM → HLSL", v: l("shaders that can be maintained", "шейдеры, которые можно поддерживать") },
    { k: "SOBEL / PREWITT", v: l("edge detection kernels", "ядра детекции границ") },
    { k: "NORMAL MAPS", v: l("tangent space, reconstruction", "касательное пространство, реконструкция") },
    { k: "TEXTURES", v: l("processing and compression", "обработка и компрессия") },
  ],
  /* labels around the hex dump / shader panels */
  depth: {
    hexFile: "tex_armor_02.ntf",
    hexNote: l("custom container · 0x40 header", "свой контейнер · заголовок 0x40"),
    hexAria: l(
      "Hex dump of a proprietary texture container",
      "Hex-дамп проприетарного контейнера текстур",
    ),
    shaderAria: l("HLSL shader fragment", "Фрагмент шейдера на HLSL"),
    ann: [
      { b: "4E 54 46 30", v: l("magic", "сигнатура") },
      { b: "00 04 00 04", v: l("1024 × 1024", "1024 × 1024") },
      { b: "44 58 54 35", v: l("block format", "блочный формат") },
      { b: "89 50 4E 47", v: l("payload begins", "начало данных") },
    ],
  },
};

/* ======================================================= 03 · OMNICHAOS == */

export const omnichaos = {
  n: "03",
  era: "early",
  title: l("OmniChaos", "OmniChaos"),
  eyebrow: l("The first live world", "Первый живой мир"),
  head: l(
    "The first world that had\nactual people in it.",
    "Первый мир, в котором\nбыли живые люди.",
  ),
  body: [
    l(
      "OmniChaos was a Last Chaos world, its community, and the site at **omnichaos.com** holding them together. It is also the point where this stopped being one person's hobby: it was a team then, and it is the same people now — still here, including on the Unreal build.",
      "OmniChaos — это мир Last Chaos, его сообщество и сайт **omnichaos.com**, который всё это держал. И это же момент, когда всё перестало быть хобби одного человека: тогда это была команда, и это те же люди сейчас — по-прежнему здесь, включая работу над версией на Unreal.",
    ),
    l(
      "It is where the job changed shape, too. Administering a game means keeping alive something somebody else built. Somewhere in there it became development. One example out of many: instead of picking a channel after login, we let players move between locations — **and between game servers — without re-authenticating.** That is not a setting. That is session state, protocol and server topology, all of which have to agree with each other.",
      "И здесь же работа сменила форму. Администрировать игру — значит поддерживать живым то, что построил кто-то другой. Где-то тут это стало разработкой. Один пример из многих: вместо выбора канала после авторизации мы дали игрокам переходить между локациями — **и между игровыми серверами — без переавторизации.** Это не настройка. Это состояние сессии, протокол и топология серверов, которые обязаны договориться между собой.",
    ),
    l(
      "It closed the way projects close: attention moved on, and we moved focus to HardLC — partly to free up enough room to keep preparing the Unreal build in the background. The domain is still there. Bringing it back would take a day, and it would be a step backwards.",
      "Он закрылся так, как закрываются проекты: внимание сместилось, а мы перенесли фокус на HardLC — в том числе чтобы освободить место и параллельно готовить версию на Unreal. Домен на месте. Поднять его — вопрос дня, и это был бы шаг назад.",
    ),
  ],
  creditsLabel: l("Not alone, then or since", "Не в одиночку — ни тогда, ни сейчас"),
  credits: ["Troub Leshot", "Егор Soul", "Константин Kostella"],
  chainLabel: l("How it went", "Как это шло"),
  chain: [
    l("OmniChaos", "OmniChaos"),
    l("running and modifying a live MMORPG", "эксплуатация и модификация живой MMORPG"),
    l("HardLC", "HardLC"),
    l(
      "the Unreal build, prepared in the background all along",
      "версия на Unreal, которая всё это время готовилась в фоне",
    ),
    l("Unchaos", "Unchaos"),
  ],
};

/* ========================================================== 04 · HARDLC == */

export const hardlc = {
  n: "04",
  era: "live",
  title: l("HardLC", "HardLC"),
  eyebrow: l("One product. Every layer.", "Один продукт. Все слои."),
  head: l("A live game is not\na hobby project.", "Живая игра — это\nне пет-проект."),
  body: [
    l(
      "HardLC is not “I set up a private server”. It is a live product across three regions, with weekly sieges and a patch cycle that has to survive somebody's bad connection at two in the morning. It has peaked around eleven hundred concurrent in the European zone alone, and the Thai region clears a thousand on its own.",
      "HardLC — это не «я поднял приватный сервер». Это живой продукт в трёх регионах, с еженедельными осадами и циклом обновлений, который обязан пережить чей-то плохой интернет в два часа ночи. Пик — около тысячи ста одновременно только в европейской зоне, а тайский регион сам по себе перебирает за тысячу.",
    ),
    l(
      "It is also not a solo project, and pretending otherwise would be the cheap version of this story. It is a team. **What I do inside it is specific: I take the things there is nobody else to take.** “Nobody can carry this one” is, functionally, a job description — and it is how you end up working in every layer of a product instead of one.",
      "И это не соло-проект — притворяться иначе было бы дешёвой версией этой истории. Это команда. **Моя роль внутри конкретная: я беру то, что взять больше некому.** «Это никто не вывозит» — функционально должностная инструкция, и именно так оказываешься в каждом слое продукта, а не в одном.",
    ),
    l(
      "One part is entirely mine: the interface. All of it, every window down to the last one, rebuilt — under the rule that whatever players' hands already know stays where their hands expect it. Redesigning a twenty-year-old MMO interface is mostly the discipline of *not* moving the things that work.",
      "Одна часть здесь полностью моя: интерфейс. Весь, каждое окно до последнего, переделан — по правилу, что то, что руки игрока уже знают, остаётся там, где руки этого ждут. Переделка интерфейса двадцатилетней MMO — это в основном дисциплина *не* трогать то, что работает.",
    ),
  ],
  layersLabel: l("One product, top to bottom", "Один продукт, сверху донизу"),
  layers: [
    {
      k: l("PLAYER", "ИГРОК"),
      v: l("Support, community, live events", "Поддержка, сообщество, живые ивенты"),
      role: l("product", "продукт"),
    },
    {
      k: l("INTERFACE", "ИНТЕРФЕЙС"),
      v: l("Every window in the game, rebuilt", "Все окна в игре, переделаны"),
      role: l("mine, all of it", "моё, целиком"),
    },
    {
      k: l("CLIENT", "КЛИЕНТ"),
      v: l("Native C++, 64-bit, DirectX 9, HLSL", "Нативный C++, 64 бита, DirectX 9, HLSL"),
      role: l("gameplay", "геймплей"),
    },
    {
      k: l("ANTI-CHEAT", "АНТИЧИТ"),
      v: l("Own protection plus EAC integration", "Своя защита плюс интеграция EAC"),
      role: l("security", "защита"),
    },
    {
      k: l("NETWORK", "СЕТЬ"),
      v: l("Protocol, reliability, latency budget", "Протокол, надёжность, бюджет задержки"),
      role: l("network", "сеть"),
    },
    {
      k: l("GAME SERVER", "ИГРОВОЙ СЕРВЕР"),
      v: l("Authoritative simulation, sessions", "Авторитетная симуляция, сессии"),
      role: l("backend", "бэкенд"),
    },
    {
      k: l("DATABASE", "БАЗА ДАННЫХ"),
      v: l("Accounts, characters, years of migrations", "Аккаунты, персонажи, годы миграций"),
      role: l("backend", "бэкенд"),
    },
    {
      k: l("LINUX", "LINUX"),
      v: l("Hosts and processes under supervision", "Хосты и процессы под супервизором"),
      role: l("devops", "девопс"),
    },
    {
      k: l("PROXY / ROUTING", "ПРОКСИ / МАРШРУТЫ"),
      v: l("Geographic nodes, reverse proxy, TLS, DNS", "Гео-ноды, обратный прокси, TLS, DNS"),
      role: l("devops", "девопс"),
    },
    {
      k: l("PATCH / CDN", "ПАТЧИ / CDN"),
      v: l("Patcher, object storage, delivery", "Патчер, объектное хранилище, доставка"),
      role: l("devops", "девопс"),
    },
    {
      k: l("PAYMENTS", "ПЛАТЕЖИ"),
      v: l("Several processors, several regions", "Несколько провайдеров, несколько регионов"),
      role: l("commerce", "коммерция"),
    },
    {
      k: l("WEB", "ВЕБ"),
      v: l("Site, accounts, backend and frontend", "Сайт, аккаунты, бэкенд и фронтенд"),
      role: l("web", "веб"),
    },
    {
      k: l("LIVE OPS", "ЭКСПЛУАТАЦИЯ"),
      v: l("Deployment, monitoring, production debugging", "Деплой, мониторинг, отладка на проде"),
      role: l("operations", "эксплуатация"),
    },
  ],
  rolesLabel: l("Hats worn, usually in the same week", "Шляпы, обычно за одну неделю"),
  roles: [
    l("gameplay programmer", "геймплей-программист"),
    l("interface architect", "архитектор интерфейса"),
    l("backend developer", "бэкенд-разработчик"),
    l("network engineer", "сетевой инженер"),
    l("web developer", "веб-разработчик"),
    l("devops", "девопс"),
    l("product designer", "продуктовый дизайнер"),
    l("game designer", "геймдизайнер"),
    l("support", "поддержка"),
  ],
  /* packet-flow diagram */
  net: {
    aria: l(
      "Packet flow between client, edge proxy and game server",
      "Поток пакетов между клиентом, edge-прокси и игровым сервером",
    ),
    laneTcp: l("TCP · TLS · ordered", "TCP · TLS · по порядку"),
    laneUdp: l("UDP · state · voice", "UDP · состояние · голос"),
    nodes: [
      { k: l("CLIENT", "КЛИЕНТ"), v: l("player machine", "машина игрока") },
      { k: l("EDGE", "EDGE"), v: l("geo proxy · TLS", "гео-прокси · TLS") },
      { k: l("SERVER", "СЕРВЕР"), v: l("authoritative sim", "авторитетная симуляция") },
    ],
    stats: [
      { k: l("RTT", "RTT"), v: l("38 ms", "38 мс") },
      { k: l("Jitter", "Джиттер"), v: l("±4 ms", "±4 мс") },
      { k: l("Loss", "Потери"), v: l("0.7 %", "0,7 %") },
      { k: l("Voice frame", "Голосовой кадр"), v: l("20 ms @ 48 kHz", "20 мс @ 48 кГц") },
    ],
  },
  /* command-center topology */
  topo: {
    aria: l(
      "Infrastructure topology: client, edge proxies, game servers, services, storage and CDN",
      "Топология инфраструктуры: клиент, edge-прокси, игровые серверы, сервисы, хранилище и CDN",
    ),
    columns: [
      {
        k: l("CLIENT", "КЛИЕНТ"),
        nodes: [l("game client", "игровой клиент"), l("launcher", "лаунчер")],
      },
      {
        k: l("EDGE", "EDGE"),
        nodes: [
          l("eu · proxy", "eu · прокси"),
          l("cis · proxy", "снг · прокси"),
          l("th · proxy", "th · прокси"),
        ],
      },
      {
        k: l("GAME", "ИГРА"),
        nodes: [
          l("world server", "сервер мира"),
          l("login", "логин"),
          l("chat / voice", "чат / голос"),
        ],
      },
      {
        k: l("SERVICES", "СЕРВИСЫ"),
        nodes: [l("api", "api"), l("accounts", "аккаунты"), l("payments", "платежи")],
      },
      {
        k: l("STORAGE", "ХРАНИЛИЩЕ"),
        nodes: [l("object storage", "объектное хранилище"), l("cdn edge", "cdn edge")],
      },
    ],
    legend: [
      l("linux hosts under supervision", "linux-хосты под супервизором"),
      l("reverse proxy · tls · dns", "обратный прокси · tls · dns"),
      l("geographic routing", "географическая маршрутизация"),
      l("object storage → cdn", "объектное хранилище → cdn"),
      l("patch distribution", "раздача патчей"),
      l("logs · metrics · postmortems", "логи · метрики · разборы"),
    ],
  },
  voiceTitle: l("Integrated voice", "Встроенный голос"),
  voice: [
    { k: "CODEC", v: l("Opus · 48 kHz · 20 ms frames", "Opus · 48 кГц · кадры по 20 мс") },
    { k: "SIGNAL", v: l("TCP + TLS · channel state", "TCP + TLS · состояние каналов") },
    { k: "AUDIO", v: l("UDP · loss-tolerant transport", "UDP · транспорт, терпимый к потерям") },
    { k: "CAPTURE", v: l("device I/O · voice activity detection", "устройства · детекция голоса") },
  ],
};

/* =========================================================== 06 · CHAIN == */

export const chain = {
  n: "06",
  era: "live",
  title: l("The chain", "Цепочка"),
  head: l("Nobody planned this skill set.", "Этот набор навыков никто не планировал."),
  body: [
    l(
      "It did not come from picking technologies off a list. It came from one product repeatedly refusing to work until somebody understood one more layer of it — and being the person available to go and do that.",
      "Он появился не из выбора технологий по списку. Он появился потому, что один продукт раз за разом отказывался работать, пока кто-нибудь не разберётся ещё в одном его слое, — и этим кем-нибудь оказывался я.",
    ),
  ],
  closing: l(
    "One problem kept walking me down\nto the next level of the system.",
    "Одна и та же задача раз за разом\nуводила меня на уровень ниже.",
  ),
};

/* ====================================================== 08 · WHY REBUILD = */

export const whyRebuild = {
  n: "08",
  era: "bridge",
  title: l("Why rebuild it", "Зачем пересобирать"),
  head: l(
    "At some point the ceiling\nstops being a bug list.",
    "В какой-то момент потолок\nперестаёт быть списком багов.",
  ),
  body: [
    l(
      "You can carry an old client a very long way. We did: 64-bit, DirectX 9, HLSL, formats documented, tooling written, systems extended far past what anyone built them for. That is real work and none of it was wasted — most of it is still running right now.",
      "Старый клиент можно тащить очень долго. Мы и тащили: 64 бита, DirectX 9, HLSL, задокументированные форматы, написанные инструменты, системы, растянутые далеко за то, для чего их делали. Это настоящая работа, и она не пропала — большая её часть крутится прямо сейчас.",
    ),
    l(
      "But eventually the things you cannot do stop being separate problems and turn out to be one problem wearing different masks, and that problem is the foundation. **That is the only honest reason to rebuild something.** Not because the old thing is bad. Because you finally understand it well enough to know what it will never become.",
      "Но в какой-то момент вещи, которые ты не можешь сделать, перестают быть отдельными проблемами и оказываются одной и той же проблемой в разных масках — и эта проблема есть фундамент. **Это единственная честная причина что-то пересобирать.** Не потому что старое плохое. А потому что ты наконец понял его достаточно, чтобы знать, чем оно никогда не станет.",
    ),
  ],
  legacy: l(
    "Legacy systems look strange today because they were built by people solving real constraints you no longer have. Reading them properly is its own engineering skill — and it is the one that made everything after it possible.",
    "Старые системы выглядят странно сегодня, потому что их делали люди, решавшие настоящие ограничения, которых у тебя больше нет. Читать их как следует — отдельный инженерный навык, и именно он сделал возможным всё, что было после.",
  ),
  transitionStages: [
    {
      key: "legacy",
      label: l("STOCK", "СТОК"),
      meta: [
        l("32-BIT", "32 БИТА"),
        l("DIRECTX 8.1b", "DIRECTX 8.1b"),
        l("HAND-WRITTEN SHADER ASM", "ШЕЙДЕРНЫЙ АСМ РУКАМИ"),
        l("CUSTOM CONTAINERS", "СВОИ КОНТЕЙНЕРЫ"),
        l("OWN PIPELINES", "СВОИ ПАЙПЛАЙНЫ"),
      ],
      note: l(
        "It worked. For a very long time, with a lot of players.",
        "Это работало. Очень долго и с большим количеством игроков.",
      ),
    },
    {
      key: "understand",
      label: l("UNDERSTAND", "ПОНЯТЬ"),
      meta: [
        l("READ BOTH FORKS", "ЧИТАТЬ ОБА ФОРКА"),
        l("TRACE", "ОТТРАССИРОВАТЬ"),
        l("DOCUMENT", "ЗАДОКУМЕНТИРОВАТЬ"),
        l("REPRODUCE", "ВОСПРОИЗВЕСТИ"),
      ],
      note: l(
        "Learn why each decision was made before touching any of them.",
        "Понять, почему каждое решение принято именно так, прежде чем трогать хоть одно.",
      ),
    },
    {
      key: "preserve",
      label: l("PRESERVE", "СОХРАНИТЬ"),
      meta: [
        l("IDENTITY", "ИДЕНТИЧНОСТЬ"),
        l("PACING", "ТЕМП"),
        l("WORLD", "МИР"),
        l("MUSCLE MEMORY", "МЫШЕЧНАЯ ПАМЯТЬ"),
      ],
      note: l(
        "Some friction is the game. Removing it removes the game.",
        "Часть трения — это и есть игра. Убрать его — убрать игру.",
      ),
    },
    {
      key: "rebuild",
      label: l("REBUILD", "ПЕРЕСОБРАТЬ"),
      meta: [
        l("RE-ARCHITECT", "ПЕРЕПРОЕКТИРОВАТЬ"),
        l("CONVERT", "СКОНВЕРТИРОВАТЬ"),
        l("MODERNIZE", "МОДЕРНИЗИРОВАТЬ"),
        l("MEASURE", "ИЗМЕРИТЬ"),
      ],
      note: l(
        "New engine, new pipelines, deliberate changes only.",
        "Новый движок, новые пайплайны и только осознанные изменения.",
      ),
    },
    {
      key: "modern",
      label: l("MODERN", "СОВРЕМЕННОСТЬ"),
      meta: [
        l("UNREAL ENGINE 5", "UNREAL ENGINE 5"),
        l("MODERN RENDERING", "СОВРЕМЕННЫЙ РЕНДЕР"),
        l("COMMONUI · MVVM", "COMMONUI · MVVM"),
        l("WORLD PARTITION", "WORLD PARTITION"),
        l("LIVE INFRASTRUCTURE", "ЖИВАЯ ИНФРАСТРУКТУРА"),
      ],
      note: l("Approaching release.", "Близко к релизу."),
    },
  ],
  closing: l(
    "You cannot rebuild something properly until you understand why the old thing worked.",
    "Нельзя нормально пересобрать вещь, пока не поймёшь, почему работала старая.",
  ),
};

/* ========================================================= 09 · UNCHAOS == */

export const unchaosSection = {
  n: "09",
  era: "modern",
  title: l("Unchaos", "Unchaos"),
  eyebrow: l("It was never going to be a port.", "Портом это не стало бы никогда."),
  head: l("Unchaos", "Unchaos"),
  body: [
    l(
      "We looked hard at making it a successor to HardLC. The migration nuances outnumbered the benefits, and after three-plus years people are ready for a different thing anyway. So it is a separate product, starting clean.",
      "Мы всерьёз смотрели на вариант сделать её преемницей HardLC. Нюансов переезда оказалось больше, чем выгоды, а после трёх с лишним лет люди и так готовы к другому. Так что это отдельный продукт, стартующий с чистого листа.",
    ),
    l(
      "What does come across is what earned it: **the interface**, and the systems worth their place — the automatic tournament system, Battle of Alliances. Everything else gets the same question asked of it: is this how the game *feels*, or is this just how it was possible to build back then?",
      "Что переезжает — то, что это заслужило: **интерфейс** и системы, стоящие своего места, — автоматическая турнирная система, Битва Альянсов. Всему остальному задаётся один и тот же вопрос: это то, как игра *ощущается*, или просто то, как её тогда можно было сделать?",
    ),
    l(
      "Same world. Modern foundation. Unreal Engine 5 and native C++, with all of the above applied on purpose rather than by accident.",
      "Тот же мир. Современный фундамент. Unreal Engine 5 и нативный C++, и всё вышеперечисленное применено осознанно, а не по случайности.",
    ),
  ],
  cols: [
    {
      k: l("WORLD", "МИР"),
      items: [
        l("World Partition, HLOD, streaming", "World Partition, HLOD, стриминг"),
        l("large exteriors, original layout", "большие экстерьеры, оригинальная планировка"),
        l("landmarks that survived the port", "ориентиры, пережившие перенос"),
      ],
    },
    {
      k: l("INTERFACE", "ИНТЕРФЕЙС"),
      items: [
        l("CommonUI + MVVM architecture", "архитектура на CommonUI + MVVM"),
        l("one window manager, one focus model", "один менеджер окон, одна модель фокуса"),
        l("carried over from HardLC, deliberately", "перенесён из HardLC осознанно"),
      ],
    },
    {
      k: l("SYSTEMS", "СИСТЕМЫ"),
      items: [
        l("automatic tournament system", "автоматическая турнирная система"),
        l("Battle of Alliances", "Битва Альянсов"),
        l("data-driven gameplay layer", "data-driven геймплейный слой"),
      ],
    },
  ],
};

/* =========================================================== EXPERIENCE == */

export const experience = {
  n: "05",
  era: "live",
  title: l("Experience", "Опыт"),
  head: l("Interaction cost is a real cost.", "Цена взаимодействия — настоящая цена."),
  body: [
    l(
      "Running a live game for years teaches one thing no amount of reading does: which of your decisions people actually feel. Old interfaces are full of friction. Some of it is careless — seven clicks for something that should be one. Some of it is the game: deliberate pacing, deliberate scarcity, deliberate weight.",
      "Годы эксплуатации живой игры учат тому, чему не научит никакое чтение: какие из твоих решений люди реально чувствуют. Старые интерфейсы переполнены трением. Часть его — небрежность: семь кликов там, где должен быть один. Часть — сама игра: намеренный темп, намеренная нехватка, намеренный вес.",
    ),
    l(
      "Removing the first kind is quality of life. Removing the second kind is removing the game. And there is a third rule outranking both: **whatever players' hands already know stays where their hands expect it.** A better layout that breaks ten years of muscle memory is not better.",
      "Убрать первое — это QoL. Убрать второе — убрать игру. И есть третье правило, которое старше обоих: **то, что руки игрока уже знают, остаётся там, где руки этого ждут.** Более удачная раскладка, ломающая десять лет мышечной памяти, не более удачная.",
    ),
  ],
  principles: [
    {
      k: l("HIERARCHY", "ИЕРАРХИЯ"),
      v: l("The important thing should look important.", "Важное должно выглядеть важным."),
    },
    {
      k: l("DENSITY", "ПЛОТНОСТЬ"),
      v: l(
        "MMO players want information. Give it to them, arranged.",
        "Игроки в MMO хотят информации. Дай её — но разложенной по местам.",
      ),
    },
    {
      k: l("COST", "ЦЕНА"),
      v: l("Count the clicks. Then count them again.", "Посчитай клики. Потом посчитай ещё раз."),
    },
    {
      k: l("MEMORY", "ПАМЯТЬ"),
      v: l(
        "Familiar beats optimal. Move things only for a reason.",
        "Привычное сильнее оптимального. Двигай только ради причины.",
      ),
    },
    {
      k: l("CONSISTENCY", "ПОСЛЕДОВАТЕЛЬНОСТЬ"),
      v: l(
        "One window system. One set of rules. No exceptions.",
        "Одна оконная система. Один набор правил. Без исключений.",
      ),
    },
    {
      k: l("RESTRAINT", "СДЕРЖАННОСТЬ"),
      v: l(
        "Preserve useful complexity. Drop outdated friction.",
        "Сохранить полезную сложность. Выбросить устаревшее трение.",
      ),
    },
  ],
};

/* ========================================================== PHILOSOPHY == */

export const manifesto = {
  title: l("Position", "Позиция"),
  lines: [
    l(
      "Every abstraction is useful.\nUntil it isn't.",
      "Каждая абстракция полезна.\nПока не перестаёт.",
    ),
    l(
      "Legacy doesn't mean worthless.\nModern doesn't automatically mean better.",
      "Легаси не значит бесполезное.\nСовременное не значит автоматически лучшее.",
    ),
    l(
      "Architecture matters.\nSo does the button the player actually presses.",
      "Архитектура важна.\nКнопка, которую жмёт игрок, — тоже.",
    ),
    l(
      "A system isn't finished when it compiles.\nIt is finished when people can use it.",
      "Система не закончена, когда собралась.\nОна закончена, когда ею могут пользоваться люди.",
    ),
  ],
};

export const ending = {
  n: "11",
  title: l("End", "Конец"),
  head: l("From byte to player.", "От байта до игрока."),
  note: l(
    "No contact form. No availability banner. If you have something worth saying, the address is right there.",
    "Ни формы обратной связи, ни баннера «открыт к предложениям». Если есть что сказать по делу — адрес прямо здесь.",
  ),
};
