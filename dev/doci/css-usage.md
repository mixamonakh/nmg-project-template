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

- Общие проектные стили — в `sass/main.sass`.
- Компоненты — в partials, например `sass/_header.sass`.
- Page-specific стили при необходимости держать под `body.page-{name-page}`.
- В `fonts/font.css` не писать обычные стили.
- Размеры писать через `v()`, например `width: v(320)`.
- `px` в проектных стилях не использовать. Если очень нужно — только после согласования.
- Тимлидовские utility-классы из `css/style.css` можно использовать как основу.
- Если нужного utility-класса нет, например `mb-{n}`, `g-{n}`, `rg-{n}`, добавлять его в личный Sass и компилировать в `css/main.css`.
- Новые utility-классы писать в той же логике именования и брейкпоинтов, которая уже есть в проекте.

## Компиляция

```sh
npx sass sass/main.sass css/main.css --style=expanded --no-source-map
```

Никогда не компилировать в `css/style.css`.
