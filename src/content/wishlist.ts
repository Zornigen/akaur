import { l, type L } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * WISHLIST — edit freely. Nothing else needs to change.
 *
 * want:   1 would be nice · 2 yes please · 3 actively thinking about it
 * state:  omit for available · "reserved" · "gifted"
 * image:  optional path under /public, e.g. "/media/wish/monitor.jpg"
 * price:  free text, so put whatever currency you like
 * ---------------------------------------------------------------------------
 */

export const categories = [
  { id: "tech", label: l("Tech", "Техника") },
  { id: "tools", label: l("Tools", "Инструменты") },
  { id: "desk", label: l("Desk", "Стол") },
  { id: "games", label: l("Games", "Игры") },
  { id: "random", label: l("Random", "Разное") },
  { id: "experiences", label: l("Experiences", "Впечатления") },
  { id: "absurd", label: l("Ridiculous but I want it", "Абсурд, но хочу") },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type WishItem = {
  id: string;
  name: L;
  comment: L;
  price?: string;
  link?: string;
  want: 1 | 2 | 3;
  category: CategoryId;
  image?: string;
  state?: "reserved" | "gifted";
};

export const wishIntro = {
  eyebrow: l("Birthday protocol", "Протокол дня рождения"),
  title: l("Wishlist", "Вишлист"),
  lines: [
    l("Another year survived successfully.", "Ещё один год успешно пережит."),
    l("Several humans have requested gift coordinates.", "Несколько людей запросили координаты подарков."),
    l("They are provided below.", "Ниже они предоставлены."),
  ],
  sub: l(
    "Because “I don’t know, nothing” is apparently not a useful answer.",
    "Потому что «да не надо ничего» — оказывается, не самый полезный ответ.",
  ),
  rules: [
    l(
      "Nothing here is expected. This is a reference document, not an invoice.",
      "Ничего из этого не ожидается. Это справочный документ, а не счёт.",
    ),
    l(
      "If you take something, tell me — otherwise I end up with three of it.",
      "Если что-то берёшь — скажи, иначе у меня будет три штуки.",
    ),
    l(
      "Cheap entries are on the list because I actually want them, not to be polite.",
      "Дешёвые пункты тут потому, что я их правда хочу, а не из вежливости.",
    ),
  ],
  outro: l(
    "If none of this appeals, the correct fallback is coffee. It has never once been wrong.",
    "Если ничего не подошло — правильный запасной вариант это кофе. Он ещё ни разу не был ошибкой.",
  ),
};

export const wantLabel: Record<1 | 2 | 3, L> = {
  1: l("would be nice", "было бы неплохо"),
  2: l("yes please", "да, хочу"),
  3: l("actively thinking about it", "думаю об этом регулярно"),
};

export const wishItems: WishItem[] = [
  {
    id: "monitor",
    name: l("A second monitor, same model as the first", "Второй монитор, той же модели, что и первый"),
    comment: l(
      "The mismatched pair has been bothering me for about a year, which is roughly nine months longer than it should have.",
      "Разнокалиберная пара раздражает меня примерно год — это месяцев на девять дольше, чем следовало бы.",
    ),
    price: "≈ €550",
    want: 3,
    category: "tech",
  },
  {
    id: "nvme",
    name: l("4 TB NVMe drive", "NVMe на 4 ТБ"),
    comment: l(
      "Unreal projects are not small. Neither are my mistakes, and I keep both.",
      "Проекты на Unreal не маленькие. Мои ошибки тоже, и я храню и то, и другое.",
    ),
    price: "≈ €280",
    want: 3,
    category: "tech",
  },
  {
    id: "chair",
    name: l("A chair I don't have to justify", "Кресло, которое не надо оправдывать"),
    comment: l(
      "Eight hours a day for several years. I have run the numbers and they are not in my favour.",
      "Восемь часов в день несколько лет подряд. Я посчитал, и счёт не в мою пользу.",
    ),
    price: "≈ €700",
    want: 3,
    category: "desk",
  },
  {
    id: "coffee",
    name: l("Genuinely good coffee, whole bean", "По-настоящему хороший кофе в зёрнах"),
    comment: l(
      "Consumable, impossible to duplicate, always correct. The safest entry on this list.",
      "Расходник, невозможно продублировать, всегда уместно. Самый безопасный пункт списка.",
    ),
    price: "≈ €30",
    want: 3,
    category: "random",
  },
  {
    id: "keyboard",
    name: l("Mechanical keyboard — tactile, not loud", "Механическая клавиатура — тактильная, но не громкая"),
    comment: l(
      "I share walls with people who never agreed to clicky switches. Their patience is a finite resource.",
      "У меня общие стены с людьми, которые не подписывались на кликающие свитчи. Их терпение — конечный ресурс.",
    ),
    price: "≈ €160",
    want: 2,
    category: "tech",
  },
  {
    id: "arm",
    name: l("A monitor arm that does not sag", "Кронштейн для монитора, который не проседает"),
    comment: l(
      "Two have already given up. I am told this is a solved problem and I would like to see the proof.",
      "Два уже сдались. Мне говорят, что задача решённая, и я хотел бы увидеть доказательство.",
    ),
    price: "≈ €90",
    want: 2,
    category: "desk",
  },
  {
    id: "solder",
    name: l("A proper soldering station", "Нормальная паяльная станция"),
    comment: l(
      "So that a dying keyboard or controller becomes a repair instead of a purchase. Also I want to.",
      "Чтобы умирающая клавиатура или геймпад становились ремонтом, а не покупкой. И ещё потому что хочется.",
    ),
    price: "≈ €120",
    want: 2,
    category: "tools",
  },
  {
    id: "steam",
    name: l("Anything already on my Steam wishlist", "Что угодно из моего вишлиста в Steam"),
    comment: l(
      "Coordinates provided in a second system. Redundancy is good engineering practice.",
      "Координаты продублированы во второй системе. Резервирование — хорошая инженерная практика.",
    ),
    want: 2,
    category: "games",
  },
  {
    id: "socks",
    name: l("Socks", "Носки"),
    comment: l(
      "This is not a filler entry. I am completely serious and slightly embarrassed.",
      "Это не пункт для объёма. Я абсолютно серьёзен и слегка смущён.",
    ),
    price: "≈ €15",
    want: 2,
    category: "random",
  },
  {
    id: "analyzer",
    name: l("USB logic analyzer", "USB логический анализатор"),
    comment: l(
      "No project needs it yet. That has never once stopped a piece of equipment from earning its place.",
      "Ни одному проекту он пока не нужен. Это ещё ни разу не мешало железке занять своё место.",
    ),
    price: "≈ €90",
    want: 1,
    category: "tools",
  },
  {
    id: "offline",
    name: l("A day somewhere with no signal", "День там, где нет связи"),
    comment: l(
      "Not a metaphor and not a self-care slogan. Somewhere with measurably no connectivity.",
      "Не метафора и не лозунг про заботу о себе. Место, где связи нет измеримо.",
    ),
    want: 2,
    category: "experiences",
  },
  {
    id: "crt",
    name: l("A working CRT monitor", "Рабочий ЭЛТ-монитор"),
    comment: l(
      "I want to see the original client the way it was actually meant to be seen. This is a serious request wearing a joke as a disguise.",
      "Хочу увидеть оригинальный клиент таким, каким его вообще-то задумывали. Это серьёзная просьба, переодетая в шутку.",
    ),
    price: "≈ €80",
    want: 3,
    category: "absurd",
  },
  {
    id: "rack",
    name: l("An actual server rack", "Настоящая серверная стойка"),
    comment: l(
      "There is nowhere to put it. I am aware of this. I want it anyway.",
      "Её некуда ставить. Я в курсе. Всё равно хочу.",
    ),
    price: "≈ €400",
    want: 1,
    category: "absurd",
  },
  {
    id: "retro",
    name: l("Something physical and specific from 2005", "Что-нибудь физическое и конкретное из 2005-го"),
    comment: l(
      "A boxed copy, a manual, a strategy guide. Ask me first — the specificity is the whole point.",
      "Коробка, мануал, гайд по прохождению. Спроси заранее — вся суть в конкретике.",
    ),
    want: 2,
    category: "games",
    state: "reserved",
  },
];
