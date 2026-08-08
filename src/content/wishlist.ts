import { l, type L } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * WISHLIST — edit freely. Nothing else needs to change.
 *
 * want:   optional. 1 would be nice · 2 yes please · 3 actively thinking about it
 *         Leave it off and the card simply shows no meter — better than showing
 *         a made-up one.
 * state:  omit for available · "reserved" · "gifted"
 * image:  optional path under /public, e.g. "/media/wish/monitor.jpg"
 * price:  free text, so put whatever currency you like
 * ---------------------------------------------------------------------------
 */

export const categories = [
  { id: "tech", label: l("Tech", "Техника") },
  { id: "models", label: l("Model engines", "Сборные двигатели") },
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
  want?: 1 | 2 | 3;
  category: CategoryId;
  image?: string;
  state?: "reserved" | "gifted";
};

export const wishIntro = {
  eyebrow: l("Birthday protocol", "Протокол дня рождения"),
  title: l("Wishlist", "Вишлист"),
  lines: [
    l("Another year survived successfully.", "Ещё один год успешно пережит."),
    l(
      "Several humans have requested gift coordinates.",
      "Несколько людей запросили координаты подарков.",
    ),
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
      "Yes, more than half of the list is engines you assemble by hand. I noticed too.",
      "Да, больше половины списка — двигатели, которые собирают руками. Я тоже заметил.",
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
  /* ------------------------------------------------------------------ TECH */
  {
    id: "nothing-phone-3",
    name: l("Nothing Phone (3)", "Nothing Phone (3)"),
    comment: l(
      "A phone designed by people who clearly enjoyed showing you what is underneath the back panel. I respect that as a philosophy.",
      "Телефон, сделанный людьми, которым явно нравилось показывать, что у него под задней крышкой. Уважаю такой подход как философию.",
    ),
    price: "40 000 ₽",
    link: "https://ozon.ru/t/sXgKelF",
    category: "tech",
  },
  {
    id: "rayban-meta",
    name: l(
      "Meta Ray-Ban Wayfarer RW4006, matte black, polarised graphite, 50 (M)",
      "Meta Ray-Ban Wayfarer RW4006, матовый чёрный, поляризация графит, размер 50 (M)",
    ),
    comment: l(
      "Size 50, medium — the number matters more than the brand here. Half the internet orders the wrong one.",
      "Размер 50, средний — тут цифра важнее бренда. Половина интернета заказывает не тот.",
    ),
    price: "31 000 ₽",
    link: "https://ozon.ru/t/fBxuqKL",
    category: "tech",
  },
  {
    id: "nothing-ear-3",
    name: l("Nothing Ear (3)", "Nothing Ear (3)"),
    comment: l(
      "I have spent a lot of time on the other side of a voice codec. It would be nice to hear the result on something decent.",
      "Я провёл немало времени по ту сторону голосового кодека. Хотелось бы послушать результат на чём-то приличном.",
    ),
    price: "11 140 ₽",
    link: "https://ozon.ru/t/1fAUtkv",
    category: "tech",
  },
  {
    id: "dji-mic-mini-2",
    name: l(
      "DJI Mic Mini 2 — lavalier set, 2TX + 1RX + charging case",
      "DJI Mic Mini 2 — петличка, 2TX + 1RX + кейс",
    ),
    comment: l(
      "Two transmitters, one receiver, a case that charges them. Everything I know about audio says the capture end is where quality is won or lost.",
      "Два передатчика, приёмник и кейс, который их заряжает. Всё, что я знаю про звук, говорит: качество выигрывается или теряется на захвате.",
    ),
    price: "8 011 ₽",
    link: "https://ozon.ru/t/j7i2C3K",
    category: "tech",
  },

  /* ---------------------------------------------------------------- MODELS */
  {
    id: "audi-rs6",
    name: l(
      "Audi RS6, 1:8 model kit, GULY10645 — 4 189 pieces",
      "Audi RS6 1:8, сборная модель GULY10645 — 4 189 элементов",
    ),
    comment: l(
      "Four thousand pieces. That is not a gift, that is a two-week project with a documented build order.",
      "Четыре тысячи деталей. Это не подарок, это двухнедельный проект с задокументированным порядком сборки.",
    ),
    price: "8 603 ₽",
    link: "https://ozon.ru/t/l1GmOkq",
    category: "models",
  },
  {
    id: "mk-lambo-v12",
    name: l("Mould King 10169 — Lamborghini V12", "Mould King 10169 — Lamborghini V12"),
    comment: l(
      "Twelve cylinders in a V. The whole appeal is that you can see the thing work once it is together.",
      "Двенадцать цилиндров в V. Вся прелесть в том, что после сборки видно, как оно работает.",
    ),
    price: "8 522 ₽",
    link: "https://ozon.ru/t/ukr0hlR",
    category: "models",
  },
  {
    id: "aircraft-engine",
    name: l(
      "Aircraft engine kit, 10141 — 2 256 pieces",
      "Конструктор «Авиационный двигатель» 10141 — 2 256 деталей",
    ),
    comment: l(
      "Radial engines are the most legible machines ever built. Everything that moves is right there where you can watch it.",
      "Звездообразные двигатели — самые понятные машины из когда-либо построенных. Всё, что движется, на виду.",
    ),
    price: "7 502 ₽",
    link: "https://ozon.ru/t/mULikoG",
    category: "models",
  },
  {
    id: "v10-lfa",
    name: l(
      "Kit 10250 — V10 engine, LFA supercar",
      "Конструктор 10250 — двигатель V10 для спорткара LFA",
    ),
    comment: l(
      "The LFA engine is the one people describe using words normally reserved for music. Worth assembling for that alone.",
      "Про двигатель LFA люди говорят словами, которые обычно приберегают для музыки. Уже ради этого стоит собрать.",
    ),
    price: "6 793 ₽",
    link: "https://ozon.ru/t/LCPBl52",
    category: "models",
  },
  {
    id: "rotary-engine",
    name: l(
      "Rotary engine, powered kit 10214",
      "Электрический конструктор «Роторный двигатель» 10214",
    ),
    comment: l(
      "A Wankel. An engine whose entire premise is that everybody else picked the wrong shape. I want to watch it turn.",
      "Ванкель. Двигатель, вся идея которого в том, что все остальные выбрали неправильную форму. Хочу посмотреть, как он крутится.",
    ),
    price: "6 643 ₽",
    link: "https://ozon.ru/t/j7i2IND",
    category: "models",
  },
  {
    id: "mk-l4",
    name: l(
      "Mould King 10087 — inline-four petrol engine",
      "Mould King 10087 — рядный 4-цилиндровый бензиновый двигатель",
    ),
    comment: l(
      "The most ordinary engine in the world, which is exactly why it is worth understanding first.",
      "Самый обыкновенный двигатель на свете — именно поэтому с него и стоит начинать.",
    ),
    price: "4 781 ₽",
    link: "https://ozon.ru/t/4KRF7EH",
    category: "models",
  },
  {
    id: "mk-turbojet",
    name: l("Mould King 10216 — turbojet engine", "Mould King 10216 — турбореактивный двигатель"),
    comment: l(
      "Compressor, combustion, turbine, nozzle. Four ideas that fit in one sentence and took humanity a while.",
      "Компрессор, камера сгорания, турбина, сопло. Четыре идеи, которые умещаются в одну фразу и до которых человечество шло долго.",
    ),
    price: "4 255 ₽",
    link: "https://ozon.ru/t/sXgKLUo",
    category: "models",
  },
  {
    id: "mk-w16",
    name: l("Mould King 10131 — W16 supercar engine", "Mould King 10131 — двигатель суперкара W16"),
    comment: l(
      "Sixteen cylinders arranged in a W because somebody decided a V was not enough of a commitment.",
      "Шестнадцать цилиндров в форме W, потому что кто-то решил, что V — недостаточно серьёзное заявление.",
    ),
    price: "3 732 ₽",
    link: "https://ozon.ru/t/wEcOF5H",
    category: "models",
  },
  {
    id: "mk-vtec",
    name: l("Mould King 10234 — motorised VTEC engine", "Mould King 10234 — двигатель VTEC с мотором"),
    comment: l(
      "Variable valve timing, in bricks, that actually moves. Someone put real thought into this.",
      "Изменяемые фазы газораспределения — в деталях, и они реально двигаются. Кто-то серьёзно над этим подумал.",
    ),
    price: "3 253 ₽",
    link: "https://ozon.ru/t/3QoaN9i",
    category: "models",
  },
  {
    id: "mk-lsx454",
    name: l(
      "Mould King 10171 — LSX454 V8 with drive motor",
      "Mould King 10171 — LSX454 V8 с приводным мотором",
    ),
    comment: l(
      "The cheapest entry in this whole category and probably the one I would open first.",
      "Самый дешёвый пункт во всей категории — и, вероятно, тот, который я открою первым.",
    ),
    price: "2 192 ₽",
    link: "https://ozon.ru/t/7GvzI1y",
    category: "models",
  },

  /* ----------------------------------------------------------------- TOOLS */
  {
    id: "esp32-box",
    name: l(
      "ESP32-S3 Smart 86 Box, 4-inch 480×480 touchscreen",
      "ESP32-S3 Smart 86 Box с 4-дюймовым сенсорным экраном 480×480",
    ),
    comment: l(
      "A microcontroller with a touchscreen and no assigned purpose. That has never once stopped a board from earning its place on the desk.",
      "Микроконтроллер с сенсорным экраном и без назначенной задачи. Это ещё ни разу не мешало плате занять своё место на столе.",
    ),
    price: "3 612 ₽",
    link: "https://ozon.ru/t/ye6FC00",
    category: "tools",
  },

  /* ------------------------------------------------------------------ DESK */
  {
    id: "belkin-hdmi",
    name: l(
      "Belkin AVC024 — wireless HDMI transmitter",
      "Belkin AVC024 — беспроводной HDMI-трансмиттер",
    ),
    comment: l(
      "One fewer cable crossing the room. I have opinions about latency, and I am prepared to be disappointed.",
      "На один кабель через комнату меньше. У меня есть мнение о задержке, и я готов разочароваться.",
    ),
    price: "6 037 ₽",
    link: "https://ozon.ru/t/7GvOMs2",
    category: "desk",
  },
  {
    id: "ugreen-240w",
    name: l(
      "UGREEN L530 (65868) — USB-C to USB-C, 240 W, 3 m",
      "UGREEN L530 (65868) — USB-C to USB-C, 240 Вт, 3 метра",
    ),
    comment: l(
      "Three metres and 240 watts. The least glamorous thing on this list and the one that would get used daily.",
      "Три метра и 240 ватт. Самый негламурный пункт в списке — и тот, что пошёл бы в дело каждый день.",
    ),
    price: "2 000 ₽",
    link: "https://ozon.ru/t/j7iT08Q",
    category: "desk",
  },

  /* ---------------------------------------------------------------- RANDOM */
  {
    id: "darwin-pillow",
    name: l(
      "Darwin Cell Dream orthopaedic pillow",
      "Ортопедическая подушка для сна Darwin Cell Dream",
    ),
    comment: l(
      "Sitting at a desk for years has consequences, and they present themselves at night. This is the boring, correct answer.",
      "Годы за столом имеют последствия, и предъявляют они себя ночью. Это скучный и правильный ответ.",
    ),
    price: "9 930 ₽",
    link: "https://ozon.ru/t/LCPBzOj",
    category: "random",
  },
];
