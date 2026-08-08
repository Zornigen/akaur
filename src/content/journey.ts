import { l, type L } from "@/i18n";

/**
 * ---------------------------------------------------------------------------
 * THE CHAIN — the thesis of the whole site.
 *
 * Not "35 technologies I know". Each row is a problem that had no solution at
 * the level I was working on, so it pushed me down to the next one. Read top to
 * bottom it is a career; read as a list it is a stack.
 * ---------------------------------------------------------------------------
 */

export type Link = {
  n: string;
  need: L;
  led: L;
  tags: string[];
};

export const links: Link[] = [
  {
    n: "01",
    need: l("I needed a game client to do something new", "Нужно было, чтобы клиент делал новое"),
    led: l("so I had to understand C++", "пришлось разобраться в C++"),
    tags: ["C++", "native code", "debugging"],
  },
  {
    n: "02",
    need: l("I needed to change how it looked", "Нужно было менять картинку"),
    led: l("so I went into rendering", "полез в рендеринг"),
    tags: ["DirectX", "HLSL", "shaders", "textures"],
  },
  {
    n: "03",
    need: l("I needed to work with resources nobody documented", "Нужно было работать с недокументированными ресурсами"),
    led: l("so I learned to read bytes", "научился читать байты"),
    tags: ["binary formats", "parsers", "conversion tools", "encodings"],
  },
  {
    n: "04",
    need: l("I needed multiplayer to be stable", "Нужно было, чтобы мультиплеер держался"),
    led: l("so I learned networking properly", "разобрался в сети всерьёз"),
    tags: ["TCP", "UDP", "protocol design", "reliability"],
  },
  {
    n: "05",
    need: l("Players were in different regions", "Игроки оказались в разных регионах"),
    led: l("so routing became a gameplay feature", "маршрутизация стала геймплейной фичей"),
    tags: ["proxies", "geo routing", "latency", "jitter"],
  },
  {
    n: "06",
    need: l("I needed updates to reach machines", "Нужно было доставлять обновления на машины"),
    led: l("so I built delivery", "построил доставку"),
    tags: ["patcher", "object storage", "CDN"],
  },
  {
    n: "07",
    need: l("I needed accounts and a website", "Нужны были аккаунты и сайт"),
    led: l("so I crossed into web", "ушёл в веб"),
    tags: ["backend", "frontend", "APIs", "databases", "auth"],
  },
  {
    n: "08",
    need: l("I needed it to stay up without me watching", "Нужно было, чтобы всё стояло без моего присмотра"),
    led: l("so I learned to run machines", "научился держать машины"),
    tags: ["Linux", "nginx", "TLS", "DNS", "deployment", "monitoring"],
  },
  {
    n: "09",
    need: l("The old game stopped being able to grow", "Старая игра перестала быть способной расти"),
    led: l("so I started rebuilding the foundation", "начал пересобирать фундамент"),
    tags: ["Unreal Engine 5", "architecture", "asset pipeline"],
  },
];
