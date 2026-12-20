# Перенос утверждённого макета в Next.js

Рабочий журнал переноса (шаг 5). Источник вида — страницы из `mockup-v3/block-mockups/waarom-kweker/BUILD-MAP.md`;
значения — из `DESIGN.md` (там, где DESIGN.md решил расхождение, сайт следует ему, а не макету). Продуктовые правила —
`PRODUCT.md`, решения хозяина — `docs/mockup-decisions.md`.

Сайт: `site/` (Next.js 16, App Router, TypeScript). Запуск: `cd site && npm install && npm run dev` →
http://localhost:3000. Подробности и инструменты проверки — `site/README.md`.

## Статус

| # | Страница | Маршрут | Статус |
|---|---|---|---|
| 1 | Проект, токены, общие компоненты | — | готово |
| 2 | Главная (`index.html`) | `/` | ожидает |
| 3 | Assortiment | `/assortiment` | ожидает |
| 4 | Шаблон сорта (7 × `soort-*.html`) | `/assortiment/[slug]` | ожидает |
| 5 | Substraat | `/substraat` | ожидает |
| 6 | Plantgids | `/plantgids` | ожидает |
| 7 | Groothandel | `/groothandel` | ожидает |
| 8 | Bestellen + bedankt | `/bestellen`, `/bestellen/bedankt` | ожидает |
| 9 | Garantie (+ PDF), voorwaarden, privacy, annuleren | `/garantie`, `/voorwaarden`, `/privacy`, `/annuleren` | ожидает |

**Следующий шаг:** перенос главной (шаг 2).

## Устройство проекта

- `styles/tokens.css` — все токены DESIGN.md (цвета, шкала, межстрочные, отступы, радиусы, тени, «выбранное
  состояние», заливка карточки «Veld»). Компоненты не пишут сырые hex — это проверяет `npm run check:tokens`.
- `app/globals.css` — сброс, шаги типографики (`.t-display`, `.t-page-title`, `.t-headline`, `.t-subhead`, `.t-title`,
  `.t-figure`, `.t-lead`, `.t-label`, `.t-small`, `.t-nav`, `.t-micro`), ссылки, фокус, рамка `.frame` с полем страницы,
  ритм секций `.section`, отступ под шапку `.page-top`.
- Брейкпоинты: только `min-width` 600 / 861 / 1100 и исключения из DESIGN.md (1024 — оформление заказа; 560 и 720 —
  Plantgids, 720 — юридические страницы; 1600 — шире рамки; `max-width` 340–420 — узкие телефоны).
- Общие компоненты (`components/`): `Header` (пилюля, меню телефона, «Bestellen», корзина), `CartDrawer`, `Footer`,
  `Button` (primary 54, hero 56, compact 40, outline), `Card` (field / mist / paper / sheet), `ChoiceTile`,
  `OptionCard`, `TextField` / `TextArea` / `SelectField`, `QtyStepper`, иконки.
- Корзина (`lib/cart.ts`): сорт + размер + количество и мешки субстрата, в `localStorage` (`tr-cart-v1`); названия и
  цены берутся из `content/` при отрисовке. Ящик корзины открывается отовсюду через `cartDrawer.open()`.
- Тексты, цены, условия доставки и пути к фото — в `content/` (`site.ts`, `shop.ts`, `varieties.ts`, `meta.ts`;
  страницы — `content/pages/<страница>.ts`).
- Фото — `public/img/` (копия `img/` макета), выводятся через `next/image`. PDF гарантии — `public/aangroeigarantie.pdf`.
- Шрифты: Newsreader 500 и Nunito Sans (переменный, opsz 6–12, 300–800), латиница, локально через `next/font/local`.
  Скрипт `font_nunito.py` не перенесён: веса 650/430 и размеры заданы прямо.

## Отличия от макета

Общие (шаг 1):

1. **Значения DESIGN.md вместо макета** (Resolved 1–16): межстрочный 16 px текста 1.6 (в макете 1.55 — подвал на
   телефоне стал на ~23 px выше); кнопки 54 px с полями 32 px (в макете 52 px / 26 px и подписи 15 px — теперь 16 px);
   линии — два токена; подчёркивание ссылок 1 px, отступ 3 px (в подвале было 4 px); фокус со смещением 3 px.
2. **Брейкпоинты** перенесены по DESIGN.md (Technical decisions 1): подвал раскладывается в 4 колонки с 1100 px (в
   макете с 1024), две колонки с 600 (в макете с 700), большое имя внизу с 861 (в макете с 860). На 1024 px подвал
   поэтому в две колонки, как и шапка — в варианте для телефона.
3. **Меню шапки:** промежуток между пунктами 20 px на всех ширинах (DESIGN.md, Header); в макете на 1440 — 28 px.
4. **Счётчик корзины** 13 px / 650 (в макете 11 px / 700): минимальный размер шкалы — 13 px, вес 700 → 650.
5. **Корзина хранится в `localStorage`** (в макете — `sessionStorage`), чтобы не терялась при закрытии вкладки.
   Внешне не видно.
6. **Кнопка Hero** — цвет Hero Wine `#8a2d4b` из DESIGN.md (в макете поверх стоял `#843050`; под зерном разница почти
   не видна).
7. **Страница 404** — в макете её нет; одна строка «Deze pagina bestaat niet.» и кнопка «Bekijk de planten» — новый
   текст, нужно утверждение хозяина.

## Проверки

Каждая страница проверяется на 360 / 390 / 768 / 1024 / 1440: сравнение с макетом по блокам (`scripts/compare.mjs`),
аудит (`scripts/audit-page.mjs`: горизонтальный скролл, axe WCAG 2.2 AA с контрастом, видимый фокус, размеры целей),
`npm run lint`, `npm run typecheck`, `npm run check:tokens`, `npm run build`, детектор Impeccable.

Шаг 1: `lint`, `typecheck`, `check:tokens`, `build` — чисто; `scripts/smoke-shell.mjs` (меню, корзина с двумя
строками, количество, удаление, фокус) — 17/17; аудит пустой страницы на 390 и 1440 — без нарушений; шапка, меню,
корзина и подвал сверены с макетом на 390 и 1440.
