import { l } from "@/i18n";
import { site } from "@/content/site";

/** Per-route <title> and description. */
export const seo = {
  home: {
    title: site.tagline,
    description: site.description,
  },
  unchaos: {
    title: l("Unchaos", "Unchaos"),
    description: l(
      "Unchaos — a 2005 MMORPG rebuilt in Unreal Engine 5: World Partition, CommonUI + MVVM interface architecture, custom asset conversion, server-authoritative multiplayer and a live web ecosystem.",
      "Unchaos — MMORPG 2005 года, пересобранная на Unreal Engine 5: World Partition, интерфейс на CommonUI + MVVM, свои конвертеры ассетов, мультиплеер с авторитетом сервера и живая веб-экосистема.",
    ),
  },
  systems: {
    title: l("Systems", "Системы"),
    description: l(
      "Selected engineering stories: reading proprietary binary formats, migrating a 2005 C++ client, realtime voice over Opus and UDP, CommonUI + MVVM interface architecture, World Partition streaming, geographic proxy routing and live operation.",
      "Избранные инженерные истории: чтение проприетарных бинарных форматов, перенос C++ клиента 2005 года, реалтайм-голос на Opus и UDP, интерфейс на CommonUI + MVVM, стриминг World Partition, гео-маршрутизация и живая эксплуатация.",
    ),
  },
  wishlist: {
    title: l("Wishlist", "Вишлист"),
    description: l(
      "Birthday protocol. Gift coordinates, provided because “I don't know, nothing” turned out not to be a useful answer.",
      "Протокол дня рождения. Координаты подарков — потому что «да не надо ничего» оказалось не самым полезным ответом.",
    ),
  },
  notFound: {
    title: l("Nothing here", "Ничего нет"),
    description: l("This route does not exist.", "Такого маршрута не существует."),
  },
};
