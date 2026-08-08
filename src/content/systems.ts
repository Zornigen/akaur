import { l, type L } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * /systems — selected engineering stories.
 *
 * Ordered roughly by how far down the stack they sit. Numbering is positional,
 * so entries can be reordered freely. "We" where it was the team, "I" where it
 * was actually me — that distinction is the point of the page.
 * ---------------------------------------------------------------------------
 */

export type Story = {
  domain: L;
  title: L;
  hook: L;
  detail: L[];
  stack: string[];
};

export const systemsIntro = {
  eyebrow: l("Engineering notes", "Инженерные заметки"),
  title: l("Systems", "Системы"),
  lede: l(
    "Selected problems, and what they actually required. Open the ones you care about.",
    "Избранные задачи и то, чего они на самом деле потребовали. Открывай те, что интересны.",
  ),
  note: l(
    "Ordered roughly by how far down the stack they go, not by how impressive they sound.",
    "Порядок примерно по глубине в стеке, а не по тому, как эффектно звучит.",
  ),
};

export const stories: Story[] = [
  /* ------------------------------------------------------------------ 01 */
  {
    domain: l("Engine internals", "Внутренности движка"),
    title: l("Two forks of the same engine", "Два форка одного движка"),
    hook: l(
      "Last Chaos runs on the Serious Engine. Croteam open-sourced theirs. The two had been apart long enough that the source is a lead, not an answer.",
      "Last Chaos работает на Serious Engine. Croteam выложили свой в открытый доступ. Разошлись они достаточно давно, чтобы исходник был зацепкой, а не ответом.",
    ),
    detail: [
      l(
        "The published source renders through OpenGL. The fork the game actually ships renders through DirectX 8.1b, on top of years of Barunson's own changes. So the source tells you what the structures were called and roughly what they meant, and then stops being reliable exactly where it gets interesting.",
        "Опубликованный исходник рисует через OpenGL. Форк, на котором игра реально ездит, рисует через DirectX 8.1b поверх многолетних правок Barunson. То есть исходник подсказывает, как назывались структуры и что примерно значили, — и перестаёт быть надёжным ровно там, где становится интересно.",
      ),
      l(
        "Reading them against each other is the actual technique: the open version gives you vocabulary and intent, the shipped one gives you truth. Geometry structures, polygons and triangles in the layout one particular renderer wanted, local against world space, materials, textures, normals, tangents.",
        "Настоящий приём — читать их друг против друга: открытая версия даёт словарь и намерение, отгруженная даёт истину. Структуры геометрии, полигоны и треугольники в раскладке, которую хотел конкретный рендер, локальное против мирового пространства, материалы, текстуры, нормали, тангенты.",
      ),
      l(
        "Normals and tangents are where it stops being abstract. Get a convention wrong and the geometry is technically correct and lit completely wrong — a fast and slightly humiliating way to learn what those vectors are actually for. Everything downstream, every tool and every conversion, depends on having got those conventions right first.",
        "На нормалях и тангентах это перестаёт быть абстракцией. Ошибись в соглашении — и геометрия формально верна, а освещена совершенно неправильно. Быстрый и слегка унизительный способ понять, зачем эти векторы нужны. Всё, что дальше, — каждый инструмент и каждая конвертация — держится на том, что эти соглашения угаданы верно.",
      ),
    ],
    stack: [
      "Serious Engine 1.5",
      "OpenGL source ↔ DX8.1b fork",
      "world geometry",
      "local ↔ world space",
      "normals & tangents",
    ],
  },

  /* ------------------------------------------------------------------ 02 */
  {
    domain: l("Content pipeline", "Пайплайн контента"),
    title: l("Content nobody ever exported", "Контент, который никто не экспортировал"),
    hook: l(
      "Meshes, animation, textures and world data live in the engine's own containers. No exporter, no spec, and nobody left to ask.",
      "Меши, анимация, текстуры и данные мира лежат в собственных контейнерах движка. Ни экспортёра, ни спецификации, ни того, у кого спросить.",
    ),
    detail: [
      l(
        "The loop is the same every time: dump bytes, find the magic, guess at the header, check whether the offsets land somewhere sane, write a reader, watch it produce garbage, adjust, repeat. Alignment and struct padding matter. So do string encodings — a client written for one locale does not store text the way you would like, and several bugs turned out to be an encoding mismatch that stayed invisible because the original tooling made the same wrong assumption consistently.",
        "Цикл каждый раз один и тот же: дампишь байты, находишь сигнатуру, угадываешь заголовок, проверяешь, попадают ли смещения в осмысленные места, пишешь ридер, смотришь, как он выдаёт мусор, правишь, повторяешь. Важны выравнивание и паддинг структур. И кодировки строк: клиент, написанный под одну локаль, хранит текст не так, как хотелось бы, и несколько багов оказались расхождением кодировок, невидимым только потому, что оригинальные тулзы делали ту же неверную догадку одинаково последовательно.",
      ),
      l(
        "The piece I am most attached to is a **Blender plugin that carries assets in and out of the engine's formats in both directions without losing anything.** Round-tripping is the hard requirement: an exporter alone lets you look, an importer alone lets you replace, and only both together let content actually be worked on.",
        "Больше всего я привязан к **плагину для Blender, который таскает ассеты в форматы движка и обратно, в обе стороны, ничего не теряя.** Обмен туда-обратно — жёсткое требование: один экспортёр позволяет смотреть, один импортёр — заменять, и только оба вместе позволяют с контентом реально работать.",
      ),
      l(
        "Once that existed, content work stopped routing through me, which is the entire point of tools. It is also the reason the Unreal project is a rebuild rather than a remake — without conversion, everything would have had to be made from scratch, and that is a different and much weaker project.",
        "Как только он появился, работа с контентом перестала идти через меня — ради этого инструменты и делают. И это же причина, почему проект на Unreal — пересборка, а не ремейк: без конвертации всё пришлось бы делать с нуля, а это совсем другой и куда более слабый проект.",
      ),
    ],
    stack: ["binary parsing", "alignment & padding", "encodings", "Blender round-trip", "batch conversion"],
  },

  /* ------------------------------------------------------------------ 03 */
  {
    domain: l("Rendering migration", "Миграция рендера"),
    title: l("Replacing the floor while people stand on it", "Замена пола, пока по нему ходят"),
    hook: l(
      "The stock client is 32-bit, DirectX 8.1b, with shaders written out as assembly. The live one is 64-bit, DirectX 9 and HLSL. Nobody got to log out while that happened.",
      "Стоковый клиент — 32 бита, DirectX 8.1b, шейдеры ассемблерным текстом. Живой — 64 бита, DirectX 9 и HLSL. И никто не выходил из игры, пока это происходило.",
    ),
    detail: [
      l(
        "8.1b and 9 sit next to each other in the version numbering and nowhere else. Resource management, state setting and how shaders are fed all changed, so porting is not substitution — it is reconstructing what the old code was really asking the GPU to do, then obtaining the same image from an API that wants to be asked differently.",
        "8.1b и 9 стоят рядом в нумерации версий и больше нигде. Управление ресурсами, выставление состояния и способ кормить шейдеры изменились, поэтому портирование — не подстановка, а восстановление того, о чём старый код на самом деле просил GPU, и получение той же картинки от API, которое хочет, чтобы его просили иначе.",
      ),
      l(
        "The 32 → 64 bit move is the same shape of problem one floor down. Twenty years of assumptions about pointer width, struct layout and padding sit quietly inside a codebase until the day they all become load-bearing at once. Moving shader assembly to HLSL was the pleasant part by comparison — at least the result is something a human can still read next year.",
        "Переход с 32 на 64 бита — задача той же формы этажом ниже. Двадцать лет допущений о ширине указателя, раскладке структур и паддинге тихо лежат в кодовой базе до дня, когда все разом становятся несущими. Перевод шейдерного ассемблера в HLSL по сравнению с этим был приятной частью: по крайней мере результат человек сможет прочитать и через год.",
      ),
      l(
        "None of it is visible to a player, which is the correct outcome. The measure of a foundation swap is that the game looks the same and can now do things it could not.",
        "Ничего из этого игрок не видит, и это правильный результат. Мерило замены фундамента в том, что игра выглядит так же, а может теперь то, чего не могла.",
      ),
    ],
    stack: ["DX8.1b → DX9", "x86 → x64", "shader asm → HLSL", "Sobel / Prewitt", "texture processing"],
  },

  /* ------------------------------------------------------------------ 04 */
  {
    domain: l("Legacy codebase", "Легаси-кодовая база"),
    title: l("Making an old codebase compile again", "Как заставить старую базу снова собираться"),
    hook: l(
      "A native C++ client written for a compiler two decades old, still expected to run and still expected to receive features.",
      "Нативный C++ клиент под компилятор двадцатилетней давности, который всё ещё должен работать и всё ещё должен получать новые фичи.",
    ),
    detail: [
      l(
        "Moving onto a current toolchain and C++17 is not a checkbox. Old code relies on behaviour later standards tightened, on headers that no longer exist, and on assumptions about types and lifetimes that a modern compiler is entirely right to complain about. Most of the work is deciding which complaints are the compiler being pedantic and which are twenty-year-old bugs that never happened to fire.",
        "Переход на актуальный тулчейн и C++17 — не галочка. Старый код опирается на поведение, которое поздние стандарты ужесточили, на заголовки, которых больше нет, и на допущения о типах и временах жизни, к которым современный компилятор придирается совершенно справедливо. Большая часть работы — решить, где компилятор занудствует, а где перед тобой двадцатилетний баг, которому просто не выпало случая выстрелить.",
      ),
      l(
        "The rule I worked to: change what the compiler forces you to change, and resist the urge to rewrite everything you personally dislike. **A migration that also rearchitects is a migration you cannot bisect when it breaks** — and it will break, in front of players, at an inconvenient hour.",
        "Правило, которого я держался: меняй то, что вынуждает менять компилятор, и не поддавайся желанию переписать всё, что тебе лично не нравится. **Миграция, которая заодно перестраивает архитектуру, — это миграция, которую нельзя пробисектить, когда всё сломается**, а сломается обязательно: при игроках и в неудобный час.",
      ),
    ],
    stack: ["C++17", "toolchain migration", "legacy refactoring", "bisecting", "debugging"],
  },

  /* ------------------------------------------------------------------ 05 */
  {
    domain: l("Session & topology", "Сессии и топология"),
    title: l("Changing servers without logging out", "Смена сервера без выхода из игры"),
    hook: l(
      "The stock flow is: authenticate, then pick a channel, and that choice follows you until you quit. We replaced it with moving between locations — and between game servers — with no re-authentication at all.",
      "Стоковый сценарий: авторизовался, выбрал канал — и этот выбор с тобой до выхода. Мы заменили его переходом между локациями и между игровыми серверами вообще без переавторизации.",
    ),
    detail: [
      l(
        "It sounds like a menu change and it is not. Identity, session state and world state all live in different places, and a handover means every one of them has to agree about who you are, mid-flight, while the client keeps rendering and the player keeps holding a movement key down.",
        "Звучит как правка меню, но это не она. Идентичность, состояние сессии и состояние мира живут в разных местах, и передача означает, что все они обязаны согласиться, кто ты такой, прямо на лету — пока клиент продолжает рисовать, а игрок продолжает держать клавишу движения.",
      ),
      l(
        "So it is protocol work, server topology work and session work at once: hand the player off, keep the connection sane through the swap, make failure states recoverable rather than a kick to the login screen. Getting it wrong is not a subtle bug — it is somebody's character standing in the wrong world.",
        "Значит, это одновременно работа над протоколом, над топологией серверов и над сессиями: передать игрока, удержать соединение вменяемым во время перекладки, сделать отказы восстановимыми, а не выбросом на экран логина. Ошибка здесь не тонкая — это чей-то персонаж, стоящий не в том мире.",
      ),
      l(
        "The payoff is entirely invisible, which is the compliment. Nobody notices a loading screen that is not there.",
        "Отдача полностью незаметна, и это комплимент. Никто не замечает экран загрузки, которого нет.",
      ),
    ],
    stack: ["session state", "protocol", "server topology", "handover", "failure recovery"],
  },

  /* ------------------------------------------------------------------ 06 */
  {
    domain: l("Realtime audio", "Реалтайм-аудио"),
    title: l("Voice that had to fit inside a game's budget", "Голос, который должен влезть в бюджет игры"),
    hook: l(
      "Integrated voice for the game, built into the client rather than bolted on with a second application.",
      "Встроенный в игру голос — прямо в клиенте, а не вторым приложением сбоку.",
    ),
    detail: [
      l(
        "The client speaks the Mumble/Murmur protocol: TLS over TCP for signaling and channel state, UDP for the audio itself, because a voice frame that arrives late is worse than one that never arrives at all.",
        "Клиент говорит по протоколу Mumble/Murmur: TLS поверх TCP для сигналинга и состояния каналов, UDP — для самого аудио, потому что опоздавший голосовой кадр хуже, чем не пришедший вовсе.",
      ),
      l(
        "Opus at 48 kHz in 20 ms frames, with voice activity detection so an open microphone does not become everybody's problem. Capture and playback go through the platform audio stack, with device changes handled at runtime — people unplug headsets mid-raid and expect the game to cope.",
        "Opus на 48 кГц кадрами по 20 мс и детекция голосовой активности, чтобы открытый микрофон не становился проблемой всей группы. Захват и воспроизведение идут через системный аудиостек, смена устройств обрабатывается на лету: люди выдёргивают наушники посреди рейда и ждут, что игра это переживёт.",
      ),
      l(
        "The interesting part is not the codec. It is everything around it: switching channels without a gap, reconnecting without losing state, and keeping all of it off the frame thread so audio never costs the game its frame time.",
        "Интересен не кодек. Интересно всё вокруг: переключение каналов без паузы, переподключение без потери состояния и вынос всего этого с кадрового потока, чтобы аудио никогда не отъедало у игры время кадра.",
      ),
    ],
    stack: ["Opus", "Mumble / Murmur", "UDP", "TLS", "device I/O", "voice activity detection"],
  },

  /* ------------------------------------------------------------------ 07 */
  {
    domain: l("Integrity", "Целостность"),
    title: l("Cheating is a product problem", "Читерство — это продуктовая задача"),
    hook: l(
      "An open-world MMO where players compete over spawns has an economy, and an economy with an exploit in it is not a fair fight — it is an expensive one for everyone honest.",
      "В MMO с открытым миром, где дерутся за споты, есть экономика, а экономика с эксплойтом — это не честная драка, а дорогая: для всех, кто играет честно.",
    ),
    detail: [
      l(
        "The structural half of the answer is architectural: authority in the right place. A lot of what people call cheating in old clients is simply the client having been trusted with a decision it should never have owned. Moving those decisions server-side removes whole categories of problem permanently, and costs bandwidth and latency budget to do.",
        "Структурная половина ответа — архитектурная: авторитет там, где надо. Многое из того, что в старых клиентах называют читерством, — это просто клиент, которому доверили решение, которое он не должен был принимать. Перенос таких решений на сервер убирает целые классы проблем навсегда и стоит бюджета трафика и задержки.",
      ),
      l(
        "The rest is protection: our own on the client side, plus integrating Easy Anti-Cheat and making it coexist with an engine that predates it by a very long way. That coexistence is the part nobody writes about — a twenty-year-old client does things a modern protection layer is entitled to find suspicious.",
        "Остальное — защита: своя на стороне клиента плюс интеграция Easy Anti-Cheat и приведение его к сосуществованию с движком, который старше него на очень много лет. Про это сосуществование никто не пишет: двадцатилетний клиент делает вещи, которые современный защитный слой имеет полное право счесть подозрительными.",
      ),
      l(
        "And a third part that is not technical at all: deciding what actually harms the game. Not everything players do that surprises you is an attack, and treating it as one costs you the players who were only being clever.",
        "И третья часть, совсем не техническая: решить, что на самом деле вредит игре. Не всё удивившее тебя поведение игроков — атака, и если считать иначе, теряешь тех, кто просто был изобретателен.",
      ),
    ],
    stack: ["server authority", "client protection", "Easy Anti-Cheat", "telemetry", "policy"],
  },

  /* ------------------------------------------------------------------ 08 */
  {
    domain: l("Interface architecture", "Архитектура интерфейса"),
    title: l("Every window in the game, twice", "Все окна в игре, дважды"),
    hook: l(
      "I rebuilt the entire interface of this game once on the live client, and I am doing it again in Unreal. The second pass is easier only because the first one taught me what not to touch.",
      "Я один раз переделал весь интерфейс этой игры на живом клиенте и делаю это заново на Unreal. Второй заход проще только потому, что первый научил, чего не трогать.",
    ),
    detail: [
      l(
        "MMO interfaces are dense by nature, and the failure mode is not ugliness — it is the tenth window needing its own special case. On the live client the discipline was mostly restraint: every window rebuilt, but **whatever players' hands already know stays where their hands expect it.** A better layout that costs ten years of muscle memory is not better.",
        "Интерфейсы MMO плотные по природе, и провал здесь не уродство, а десятое окно, которому нужен собственный частный случай. На живом клиенте дисциплина была в основном про сдержанность: каждое окно переделано, но **то, что руки игрока уже знают, остаётся там, где руки этого ждут.** Более удачная раскладка ценой десяти лет мышечной памяти не более удачная.",
      ),
      l(
        "In Unreal it becomes architecture. CommonUI with an MVVM layer underneath: views bind to view models, game state never reaches a widget directly. That sounds like ceremony until the day a stat changes in three places at once and all three update without anybody having wired them together.",
        "На Unreal это становится архитектурой. CommonUI со слоем MVVM под ним: вьюхи биндятся к вью-моделям, игровое состояние никогда не доходит до виджета напрямую. Звучит как лишняя церемония ровно до того дня, когда стат меняется сразу в трёх местах и все три обновляются, хотя их никто не связывал руками.",
      ),
      l(
        "One window manager owns z-order, focus, input routing and gamepad navigation. Inventory, tooltips, minimap, full map and vendor screens are instances of the same machinery — which is why the tenth window costs almost nothing and the hundredth will not be a special case either.",
        "Один менеджер окон владеет z-порядком, фокусом, маршрутизацией ввода и навигацией с геймпада. Инвентарь, тултипы, миникарта, полная карта и окна торговцев — экземпляры одной механики. Поэтому десятое окно стоит почти ничего, а сотое тоже не станет частным случаем.",
      ),
    ],
    stack: ["CommonUI", "MVVM", "window manager", "focus & input routing", "interaction cost"],
  },

  /* ------------------------------------------------------------------ 09 */
  {
    domain: l("Large worlds", "Большие миры"),
    title: l("Making an old world stream", "Как заставить старый мир стримиться"),
    hook: l(
      "The original map was authored for a client that loaded zones. Modern expectations are continuous, and the seams do not move just because the engine did.",
      "Оригинальная карта делалась под клиент, который грузил зоны. Современные ожидания — непрерывность, и швы не сдвигаются оттого, что сменился движок.",
    ),
    detail: [
      l(
        "World Partition changes the unit of work from zone to cell, which is a better model and not a free one. Content authored with loading screens in mind hides its seams in exactly the places a streaming world exposes first.",
        "World Partition меняет единицу работы с зоны на ячейку — модель лучше, но не бесплатная. Контент, сделанный в расчёте на экраны загрузки, прячет швы ровно там, где стриминговый мир вскрывает их первыми.",
      ),
      l(
        "HLOD carries the distant silhouette, and that matters more here than in most projects: players navigate this world by landmark. If the mountain on the horizon is missing or the wrong shape, they are lost in a place they know by heart — which is a worse failure than a visible pop-in.",
        "Дальний силуэт держит HLOD, и здесь это важнее, чем в большинстве проектов: в этом мире ориентируются по ориентирам. Если гора на горизонте отсутствует или не той формы, человек теряется в месте, которое знает наизусть, — а это провал похуже заметного попапа.",
      ),
      l(
        "Budget work runs continuously rather than as a final pass: cell size, HLOD levels and draw distance get measured as content lands, not after it has all landed and nobody remembers which piece cost what.",
        "Работа с бюджетом идёт непрерывно, а не финальным проходом: размер ячейки, уровни HLOD и дальность отрисовки измеряются по мере появления контента, а не после того, как всё приехало и никто уже не помнит, что сколько стоило.",
      ),
    ],
    stack: ["World Partition", "HLOD", "streaming", "profiling", "landscape", "content pipeline"],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    domain: l("Infrastructure", "Инфраструктура"),
    title: l("Putting the servers closer to the players", "Как придвинуть серверы к игрокам"),
    hook: l(
      "Latency is not a number in a settings menu. It is whether a skill felt like it fired.",
      "Задержка — это не число в меню настроек. Это ощущение, что умение сработало.",
    ),
    detail: [
      l(
        "Players are not where the game servers are, and the regions are far apart — Europe, the CIS and Thailand do not share a good path to anywhere. Geographic proxy nodes shorten and stabilise the route: a player connects to a nearby edge and the edge holds a good path to the core.",
        "Игроки находятся не там, где игровые серверы, и регионы разнесены: Европа, СНГ и Таиланд не делят между собой хороший маршрут никуда. Географические прокси-ноды укорачивают и стабилизируют путь: игрок подключается к ближнему узлу, а тот держит хорошую дорогу до ядра.",
      ),
      l(
        "Often the win is not raw round-trip time but variance. **Consistent 90 ms beats 60 ms that spikes** — a player can learn a delay, but nobody can learn a delay that changes. That distinction decides where nodes go far more than a map does.",
        "Часто выигрыш не в самом RTT, а в разбросе. **Стабильные 90 мс лучше, чем 60 мс со всплесками**: задержку можно выучить, а меняющуюся задержку — нет. Именно это, а не карта, решает, где ставить ноды.",
      ),
      l(
        "Underneath it: Linux hosts with processes under supervision, a reverse proxy in front terminating TLS, DNS arranged so a node can be replaced without a client update, and logs collected somewhere they will actually get read.",
        "Под этим: Linux-хосты с процессами под супервизором, обратный прокси спереди с терминацией TLS, DNS, устроенный так, чтобы ноду можно было заменить без обновления клиента, и логи, собранные туда, где их правда будут читать.",
      ),
    ],
    stack: ["geo routing", "edge proxies", "TLS", "DNS", "jitter", "supervision"],
  },

  /* ------------------------------------------------------------------ 11 */
  {
    domain: l("Commerce", "Коммерция"),
    title: l("Taking money in three regions", "Как принимать деньги в трёх регионах"),
    hook: l(
      "A live game with players in Europe, the CIS and Thailand cannot use one payment provider, and every provider you add is a different set of ways for a transaction to end up in a state nobody designed for.",
      "Живая игра с игроками в Европе, СНГ и Таиланде не обходится одним платёжным провайдером, а каждый добавленный провайдер — это новый набор способов для транзакции оказаться в состоянии, которое никто не проектировал.",
    ),
    detail: [
      l(
        "Over the years that has meant working with everything from Stripe and PayPal through to regional processors like Centapp and Pally. They agree on almost nothing: not on currencies, not on callback semantics, not on what a retry means, not on how long a payment is allowed to be pending before it is somebody's support ticket.",
        "За годы это означало работу со всем подряд: от Stripe и PayPal до региональных вроде Centapp и Pally. Они не сходятся почти ни в чём — ни в валютах, ни в семантике колбэков, ни в том, что значит повтор, ни в том, сколько платежу позволено висеть в ожидании, прежде чем он станет чьим-то тикетом в поддержку.",
      ),
      l(
        "So the interesting engineering is not the integration, it is the invariant: **money leaves a player exactly once and arrives in their account exactly once**, across unreliable callbacks, duplicate notifications, and the player who refreshed the page fourteen times. Idempotency is the whole job.",
        "Поэтому интересная инженерия тут не в интеграции, а в инварианте: **деньги уходят у игрока ровно один раз и приходят на его аккаунт ровно один раз** — при ненадёжных колбэках, дублирующихся уведомлениях и игроке, который обновил страницу четырнадцать раз. Идемпотентность — это и есть вся работа.",
      ),
      l(
        "And the part that has nothing to do with code: when it goes wrong it is a real person's real money, and there is no support department behind you. That changes how carefully you write it.",
        "И часть, к коду не относящаяся вовсе: когда что-то ломается, это настоящие деньги настоящего человека, и отдела поддержки за спиной нет. Это меняет то, насколько аккуратно ты это пишешь.",
      ),
    ],
    stack: ["multiple processors", "idempotency", "callbacks & retries", "reconciliation", "regions"],
  },

  /* ------------------------------------------------------------------ 12 */
  {
    domain: l("Live operation", "Живая эксплуатация"),
    title: l("The parts that only exist because it is live", "То, что существует только потому, что это живое"),
    hook: l(
      "A running game generates a second set of engineering problems that no design document predicts.",
      "Работающая игра порождает второй набор инженерных проблем, которых не предсказывает ни один дизайн-документ.",
    ),
    detail: [
      l(
        "Patching has to work on bad connections and half-finished downloads. Deployment has to be repeatable at three in the morning by whoever is awake. Production bugs arrive as a screenshot from a player and have to become a stack trace.",
        "Патчинг должен работать на плохом соединении и недокачанных файлах. Деплой должен быть воспроизводимым в три ночи тем, кто не спит. Продовый баг приходит скриншотом от игрока и должен превратиться в стек-трейс.",
      ),
      l(
        "Operating your own product changes how you write it. You stop shipping code you cannot observe, you start logging the thing you will want in a week rather than the thing you want now, and you get very honest about which features are worth their operational cost.",
        "Когда сам эксплуатируешь свой продукт, начинаешь иначе его писать. Перестаёшь выкатывать код, за которым не можешь наблюдать, начинаешь логировать то, что понадобится через неделю, а не то, что хочется сейчас, и очень честно смотришь, какие фичи стоят своей операционной цены.",
      ),
      l(
        "It is also the only way to find out whether a system is any good. Nothing about a design survives contact with a thousand people doing things nobody considered — and that is not a complaint, it is the most useful review you will ever get.",
        "И это единственный способ выяснить, хороша ли система. Ни одна часть дизайна не переживает контакта с тысячей людей, делающих то, о чём никто не подумал, — и это не жалоба, а самый полезный отзыв, который вообще можно получить.",
      ),
    ],
    stack: ["patching", "deployment", "monitoring", "log analysis", "postmortems", "support"],
  },
];
