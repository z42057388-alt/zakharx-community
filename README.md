# zakharx-community

**ZBrowser** — это красивый и удобный статический концепт браузера, который теперь ощущается как настоящий продукт: с полноценной chrome-зоной, вкладками, bookmarks bar, history, downloads, settings и command palette.

## Что внутри

- реалистичный browser UI с titlebar, tab strip, toolbar и status bar;
- стартовая страница с quick actions и live-метриками сессии;
- bookmarks bar и боковая навигация по ключевым разделам;
- отдельные страницы для workspace, media, history, downloads, settings, docs и design system;
- command palette, focus mode, управление вкладками и поиск по внутренним разделам;
- кастомный логотип и favicon для фирменного браузерного бренда.

## Запуск локально

Откройте `index.html` напрямую в браузере или поднимите локальный сервер:

```bash
python3 -m http.server 8000
```

После этого откройте `http://localhost:8000`.

## Как пользоваться

- `＋` — новая вкладка;
- `⌘` или `Ctrl/Cmd + K` — открыть command palette;
- в адресной строке можно вводить `workspace`, `media`, `downloads`, `settings`, `docs`, `design` или любой поисковый запрос;
- `◐` — focus mode, чтобы скрыть лишние панели.
