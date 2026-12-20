# Карта сборки макета (waarom-kweker)

Страницы сайта не пишутся руками: их собирают скрипты из `tools/`. Почти все страницы берут шапку, корзину,
мобильное меню и подвал из уже собранного `index.html`, поэтому порядок важен. Всё, что перечислено здесь,
нужно для сборки и лежит на своём месте. Варианты, ревью и старые черновики перенесены в `archive/`
(с той же структурой папок; скрипты в `archive/tools/` из архива не запускаются, им нужны файлы из этой папки).

Карта снята трассировкой: каждый скрипт запускался с записью всех открытых файлов и импортированных модулей.
Пересборка по порядку ниже даёт страницы, байт-в-байт совпадающие с закоммиченными (проверено 20.12.2026).

## Порядок сборки

Все команды запускаются из этой папки (`mockup-v3/block-mockups/waarom-kweker`), аргумент `.` — папка со страницами.

```sh
python3 tools/build_as3_sad.py .        # 0. блок ассортимента для главной -> tools/as3-sad.html
python3 tools/finalize_main.py .        # 1. index.html
python3 tools/build_garantie4.py .      # 2. garantie.html
python3 tools/build_soorten.py .        # 3. soort-*.html (7 страниц)
python3 tools/build_groothandel.py .    # 4. groothandel-a.html (промежуточный файл)
python3 tools/build_groothandel_d.py .  # 5. groothandel.html
python3 tools/build_assortiment_a.py .  # 6. assortiment.html
python3 tools/build_substraat.py .      # 7. substraat.html
python3 tools/build_bestellen_a.py .    # 8. bestellen.html, bestellen-bedankt.html
python3 tools/build_legal.py .          # 9. voorwaarden.html, privacy.html
python3 tools/build_plantgids.py .      # 10. plantgids.html
python3 tools/build_annuleren.py .      # 11. annuleren.html
python3 tools/apply_font.py .           # 12. последний шаг: Nunito Sans на всех 18 страницах
node tools/build_garantie_pdf.cjs .     # 13. aangroeigarantie.pdf (нужны playwright и сеть для шрифтов Google)
python3 tools/build_preview.py . "$TMPDIR/maket-preview.html"   # 14. по желанию: весь макет одним файлом для телефона
```

## Страница → скрипт → исходные файлы → CSS/JS

Общее для всех страниц, кроме главной: `index.html` (шапка, корзина, меню, подвал и все их стили),
затем `tools/apply_font.py` + `tools/font_nunito.py` (список страниц берётся из `PAGES` в `tools/build_preview.py`).

| Страница | Скрипт | Исходные файлы и модули | CSS / JS |
|---|---|---|---|
| `index.html` | `tools/finalize_main.py` | `varianten.html` (исходник главной, правится руками), `tools/as3-sad.html`; модули `tools/calc3.py`, `tools/fase1c.py`, `tools/footer.py`, `tools/handtekening.py`, `tools/header_pill.py`, `tools/hoe_werkt.py` | `tools/assortiment.css`, `buttons.css`, `calc3.css`, `card-veld.css`, `contact.css`, `fase1b.css`, `fase1c.css`, `fd-podpis.css`, `fonts.css`, `footer.css`, `founder-contact.css`, `founder-desktop.css`, `founder-helper.css`, `header2.css`, `hero-bottom-left.css`, `hoe-werkt-main.css`, `home-faq.css`, `k-tekst.css`, `logo.css`, `planttijd.css`, `scale.css`, `substraat-home.css`, `surfaces.css`; JS: `tools/calc3.js`, `fase1c.js`, `header2.js`, `sd-rows.js` |
| `tools/as3-sad.html` (часть главной) | `tools/build_as3_sad.py` | `../../src/data/content.ts`; модуль `tools/calc3.py` | — |
| `soort-*.html` (7) | `tools/build_soorten.py` | `index.html`; модули `tools/soort.py`, `tools/calc3.py` | `tools/soort.css`; JS `tools/soort.js` |
| `assortiment.html` | `tools/build_assortiment_a.py` | `index.html`; модули `tools/calc3.py`, `tools/soort.py` | `tools/assortiment_a.css` |
| `substraat.html` | `tools/build_substraat.py` | `index.html`; модули `tools/calc3.py`, `tools/soort.py` | `tools/soort.css`, `tools/substraat.css`; JS `tools/substraat.js` |
| `plantgids.html` | `tools/build_plantgids.py` | `index.html`; модули `tools/plantgids_texts.py`, `tools/soort.py`, `tools/calc3.py` | `tools/legal.css`, `tools/plantgids.css` |
| `groothandel-a.html` (промежуточный, не страница сайта) | `tools/build_groothandel.py` | `index.html` | `tools/groothandel.css`, `tools/fd-podpis.css` |
| `groothandel.html` | `tools/build_groothandel_d.py` | `groothandel-a.html`, `index.html`; модуль `tools/calc3.py` | `tools/groothandel_d.css` (+ стили из `groothandel-a.html`) |
| `bestellen.html`, `bestellen-bedankt.html` | `tools/build_bestellen_a.py` | `index.html`, `groothandel.html` (проверка ссылки на форму); модули `tools/calc3.py`, `tools/soort.py` | `tools/bestellen_a.css` |
| `garantie.html` | `tools/build_garantie4.py` | `index.html` | `tools/garantie4.css` |
| `voorwaarden.html`, `privacy.html` | `tools/build_legal.py` | `index.html`; модуль `tools/legal_texts.py` | `tools/legal.css` |
| `annuleren.html` | `tools/build_annuleren.py` | `index.html` | `tools/legal.css`, `tools/annuleren.css` |
| `aangroeigarantie.pdf` | `tools/build_garantie_pdf.cjs` | `garantie.html`, `img/logo/top-rhododendrons-web.svg` | стили внутри скрипта |

## Что ещё нужно страницам в браузере

- `img/` — фотографии и иконки, на которые ссылаются страницы (52 файла, все на месте); `img/pay/` и `img/logo/`
  целиком (иконки оплаты и логотипы, с описанием источников в `img/pay/CREDITS.md`).
- Шрифты: Nunito Sans и Newsreader подключаются из Google Fonts; локальных шрифтов страницы не используют
  (папка `fonts/` с Allo нужна была только варианту `index-allo.html` и перенесена в `archive/fonts/`).
- `aangroeigarantie.pdf` — ссылка «Alle voorwaarden als pdf» на `garantie.html`.

## Архив

`archive/` — всё, что не страница сайта и не участвует в сборке: варианты и ревью-страницы (`*-review*`, `*-fable*`,
`fase*`, `fd-*`, `bestellen-accent/dots/week/kal/prog-*`, `kritiek.html` и др.), их скрипты и CSS (`archive/tools/`),
скриншоты для ревью и неиспользуемые картинки (`archive/img/`). Пути внутри архивных страниц не правились, поэтому
картинки в них могут не открываться.
