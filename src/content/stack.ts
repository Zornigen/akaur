import { l, type L } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * THE STACK — byte → player.
 *
 * `sig` is the debug-overlay annotation. `example` is the part that matters
 * here: every layer names something real from the path, so the spine reads as
 * a career rather than a glossary.
 * ---------------------------------------------------------------------------
 */

export type Layer = {
  n: string;
  name: L;
  sig: string;
  body: L;
  example: L;
  tone?: "cold" | "warm";
};

export const layers: Layer[] = [
  {
    n: "00",
    name: l("BYTE", "БАЙТ"),
    sig: "offset · alignment · endianness",
    body: l(
      "Everything above this exists to decide what a handful of bytes should be.",
      "Всё, что выше, существует только чтобы решить, какими будут несколько байт.",
    ),
    example: l(
      "Reading the engine's structures against two forks that had drifted apart.",
      "Чтение структур движка против двух форков, разошедшихся друг с другом.",
    ),
    tone: "cold",
  },
  {
    n: "01",
    name: l("ASSET", "АССЕТ"),
    sig: "container → mesh → engine",
    body: l(
      "Geometry, textures and animation live in formats somebody invented and nobody wrote down.",
      "Геометрия, текстуры и анимация лежат в форматах, которые кто-то придумал и никто не описал.",
    ),
    example: l(
      "A Blender plugin that round-trips the engine's formats without losing anything.",
      "Плагин для Blender, который гоняет форматы движка туда-обратно без потерь.",
    ),
    tone: "cold",
  },
  {
    n: "02",
    name: l("RENDERER", "РЕНДЕР"),
    sig: "ps_5_0 · draw calls · passes",
    body: l(
      "The machine that turns all of it into pixels, sixty times a second.",
      "Машина, которая превращает всё это в пиксели шестьдесят раз в секунду.",
    ),
    example: l(
      "DirectX 8.1b to 9, hand-written shader assembly to HLSL, on a live client.",
      "DirectX 8.1b в 9, шейдерный ассемблер руками в HLSL — на живом клиенте.",
    ),
    tone: "cold",
  },
  {
    n: "03",
    name: l("ENGINE", "ДВИЖОК"),
    sig: "subsystems · tick · memory",
    body: l(
      "Tick order, memory, streaming, and the editor everyone else works in.",
      "Порядок тиков, память, стриминг и редактор, в котором работают все остальные.",
    ),
    example: l(
      "Serious Engine 1.5 from the inside, then Unreal Engine 5 from the inside.",
      "Serious Engine 1.5 изнутри, потом Unreal Engine 5 изнутри.",
    ),
  },
  {
    n: "04",
    name: l("GAMEPLAY", "ГЕЙМПЛЕЙ"),
    sig: "data-driven · replicated",
    body: l(
      "Stats, items, skills, quests — the rules everything else exists to serve.",
      "Статы, предметы, умения, квесты — правила, ради которых работает всё остальное.",
    ),
    example: l(
      "MMORPG systems shipped to a live server and then argued about by players.",
      "Системы MMORPG, выкаченные на живой сервер, — и потом обсуждённые игроками.",
    ),
  },
  {
    n: "05",
    name: l("UI / UX", "UI / UX"),
    sig: "CommonUI · MVVM",
    body: l(
      "Density without friction. The tenth window has to cost almost nothing.",
      "Плотность без трения. Десятое окно должно стоить почти ничего.",
    ),
    example: l(
      "Every window in a live MMO, rebuilt without moving what hands already know.",
      "Все окна живой MMO переделаны — не сдвинув то, что руки уже знают.",
    ),
    tone: "warm",
  },
  {
    n: "06",
    name: l("NETWORK", "СЕТЬ"),
    sig: "TCP + UDP · RTT budget",
    body: l(
      "A budget in milliseconds, and a plan for the packet that never arrives.",
      "Бюджет в миллисекундах и план на пакет, который так и не пришёл.",
    ),
    example: l(
      "Protocol work, plus integrated voice over Opus and UDP.",
      "Работа над протоколом плюс встроенный голос на Opus и UDP.",
    ),
    tone: "cold",
  },
  {
    n: "07",
    name: l("SERVER", "СЕРВЕР"),
    sig: "authoritative · must not die",
    body: l(
      "The machine that is allowed to be right, and is not allowed to fall over.",
      "Машина, которой разрешено быть правой и запрещено падать.",
    ),
    example: l(
      "Moving between locations and between game servers without re-authenticating.",
      "Переход между локациями и между игровыми серверами без переавторизации.",
    ),
  },
  {
    n: "08",
    name: l("DATABASE", "БАЗА ДАННЫХ"),
    sig: "accounts · characters · state",
    body: l(
      "A schema that has to survive a live game and years of migrations.",
      "Схема, которая обязана пережить живую игру и годы миграций.",
    ),
    example: l(
      "Accounts and characters that people would genuinely riot over losing.",
      "Аккаунты и персонажи, за потерю которых устроили бы настоящий бунт.",
    ),
  },
  {
    n: "09",
    name: l("INFRASTRUCTURE", "ИНФРАСТРУКТУРА"),
    sig: "Linux · nginx · TLS · DNS",
    body: l(
      "The part players never see until it fails, and then it is all they see.",
      "Часть, которую игроки не видят, пока она не сломается, — и тогда видят только её.",
    ),
    example: l(
      "Linux hosts and geographic proxy nodes across three regions.",
      "Linux-хосты и географические прокси-ноды в трёх регионах.",
    ),
  },
  {
    n: "10",
    name: l("WEB", "ВЕБ"),
    sig: "frontend · API · auth",
    body: l(
      "The second product that grows around every online game.",
      "Второй продукт, который вырастает вокруг любой онлайн-игры.",
    ),
    example: l(
      "omnichaos.com, then hardlc.com, then the Unchaos portal — and this page.",
      "omnichaos.com, потом hardlc.com, потом портал Unchaos — и эта страница.",
    ),
    tone: "warm",
  },
  {
    n: "11",
    name: l("PLAYER", "ИГРОК"),
    sig: "the only real benchmark",
    body: l(
      "Someone presses a button and something happens. Everything below exists for this.",
      "Кто-то нажимает кнопку, и что-то происходит. Всё, что ниже, существует ради этого.",
    ),
    example: l(
      "Peaks past a thousand, on servers that are running while you read this.",
      "Пики за тысячу — на серверах, которые работают, пока ты это читаешь.",
    ),
    tone: "warm",
  },
];

export const stackTitle = l("The stack", "Стек");

export const stackLead = l(
  "Every layer below names something that actually had to be done.",
  "За каждым слоем ниже — то, что реально пришлось делать.",
);

export const stackClosing = l(
  "Eventually there were fewer and fewer layers I hadn't touched.",
  "В какой-то момент слоёв, которых я не трогал, почти не осталось.",
);
