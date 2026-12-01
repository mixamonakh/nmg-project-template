# CSS Usage

## Владение файлами

- `css/style.css` — тимлидовский файл. Не редактировать.
- `css/vendor.min.css` — тимлидовский/vendor файл. Не редактировать.
- Мои стили пишутся в `sass/main.sass` и Sass partials.
- `css/main.css` — compiled output из `sass/main.sass`.
- `media` и `v-system` — стандарт разработки, всегда подключены через `dev/_arch.sass`.
- `banner` и `widget-system` не использовать без явной команды человека.

## Sass entry

Основная точка входа:

```sass
@use '../dev/arch' as *
@use 'settings/tokens'
@use 'header'
@use 'footer'
```

Модули из `dev/arch` собираются в `dev/_arch.sass`:

```sass
@forward 'arch/media'
@forward 'arch/v-system'
```

Не добавлять в `dev/_arch.sass` `banner` или `widget-system` без явной команды человека.

В проектных Sass-файлах подключать только собранный entry:

```sass
@use '../dev/arch' as *
```

## Как писать стили

- Общие цвета и шрифтовые семейства задаются в `sass/settings/_tokens.sass`. База использует `--dark` для фона и `--yellow` для выделения текста и полосы прокрутки.
- Общие стили — в `sass/main.sass`. Для новой секции со своими стилями создай partial по имени секции, например `sass/_partners.sass`, и подключи через `@use 'partners'`.
- Page-specific стили при необходимости держать под `body.page-{name-page}`.
- В `fonts/font.css` не писать обычные стили.
- Размеры писать через `v()`, например `width: v(320)`. Для нового размера добавь положительное значение в `$v-values` в `dev/arch/v-system/_vars.sass`. Переменные для обоих знаков генерируются при сборке.
- `px` в проектных стилях не использовать. Если очень нужно — только после согласования.
- Тимлидовские utility-классы из `css/style.css` можно использовать как основу.
- Если нужного utility-класса нет, например `mb-{n}`, `g-{n}`, `rg-{n}`, добавлять его в личный Sass и компилировать в `css/main.css`.
- Новые utility-классы писать в той же логике именования и брейкпоинтов, которая уже есть в проекте.

## Адаптив

| Правило | Ширина |
|---|---|
| `+l`, отступы `.mb-t-*` | до 1440.98px |
| `+m` | до 767.98px |
| `+sm`, отступы `.mb-m-*` | до 579.98px |
| `.col-md-*`, `.d-md-*` | от 580px |

Например, при 640px действует `+m`, колонка `.col-md-6` занимает половину ряда, а мобильный отступ `.mb-m-70` уже выключен.

## Компиляция

```sh
npx sass sass/main.sass css/main.css --style=expanded --no-source-map
```

Никогда не компилировать в `css/style.css`.
