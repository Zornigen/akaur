import { l } from "@/i18n";

/**
 * Interface strings — labels, buttons, captions. Page copy lives in /content.
 */
export const ui = {
  nav: {
    unchaos: l("Unchaos", "Unchaos"),
    systems: l("Systems", "Системы"),
    wishlist: l("Wishlist", "Вишлист"),
    home: l("Home", "Главная"),
    today: l("Today", "Сегодня"),
  },

  a11y: {
    skip: l("Skip to content", "Перейти к содержанию"),
    sections: l("Sections", "Разделы"),
    homeLink: l("Alex Kaur — home", "Alex Kaur — на главную"),
    language: l("Language", "Язык"),
    filterBy: l("Filter by category", "Фильтр по категории"),
  },

  hero: {
    scroll: l("scroll", "листай"),
    next: l("01 — origin", "01 — начало"),
  },

  plate: {
    awaiting: l("awaiting asset", "ассет не подставлен"),
    placeholder: l("Placeholder", "Заглушка"),
  },

  transformation: {
    title: l("Last Chaos → Unchaos", "Last Chaos → Unchaos"),
    from: l("STOCK", "СТОК"),
    to: l("UE5", "UE5"),
  },

  wish: {
    all: l("All", "Все"),
    openLink: l("open link", "открыть ссылку"),
    taken: l("taken", "занято"),
    received: l("received", "подарено"),
    noPrice: l("—", "—"),
  },

  common: {
    backHome: l("Back to the beginning", "Вернуться к началу"),
    deepDive: l("Open the Unchaos deep dive", "Открыть разбор Unchaos"),
    stories: l("Selected engineering stories", "Избранные инженерные истории"),
    olderHalf: l("How the older half was built", "Как строилась первая половина"),
    whatItPointsAt: l("What all of it is currently pointed at", "На что всё это сейчас направлено"),
    tellMe: l("Tell me before you buy something", "Скажи до того, как что-то купишь"),
    backSerious: l("Back to the serious website", "Назад на серьёзный сайт"),
  },

  footer: {
    line: l(
      "Built here, deployed by the same person.",
      "Собрано здесь, задеплоено тем же человеком.",
    ),
  },

  notFound: {
    tag: l("404 · unmapped", "404 · вне карты"),
    title: l("Nothing here.", "Здесь ничего нет."),
    body: l(
      "Which is at least a clear signal. Most systems fail less honestly than this.",
      "По крайней мере честно. Большинство систем ломается куда менее внятно.",
    ),
  },
};
