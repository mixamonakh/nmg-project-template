# JS Usage

## Владение файлами

- `js/script.js` — тимлидовский файл. Не редактировать.
- `js/vendor.min.js` — тимлидовский/vendor файл. Не редактировать.
- Моя проектная логика пишется только в `js/main.js`.
- `js/main.js` подключается после `js/script.js`.

## Использование базы

Экземпляры и глобальные переменные из `js/script.js` можно использовать в `js/main.js` только с проверкой:

```js
if (typeof bodyScrollBar !== 'undefined') {
	bodyScrollBar.scrollTo(0, 0, 1000);
}
```

Для проектных блоков тоже сначала проверять наличие DOM:

```js
if ($('.project-block').length) {
	// project logic
}
```

## Smooth Scrollbar

Главный скролл живет в `.scroll-container` и инициализируется в `js/script.js`.

Новый проектный скролл-контейнер добавлять в `js/main.js`:

```js
let popupScrollBar;
if ($('.popup-scroll').length) {
	popupScrollBar = Scrollbar.init(document.querySelector('.popup-scroll'), {
		damping: 0.05,
		thumbMinSize: 50,
		syncCallbacks: true
	});
}
```

## Loader

Когда понадобится loader:

- раскомментировать `#loader` в HTML;
- стили писать в `sass/main.sass` или partials;
- JS писать в `js/main.js`;
- `js/script.js` не менять.

## Нельзя редактировать

- `js/script.js`
- `js/vendor.min.js`

## Classes

- `.section` получает `active` при входе в экран.
- `.not-add-active` отключает автодобавление `active`.
- `.from-left`, `.from-right`, `.y-opacity` уже имеют reveal-анимации.
- `.scroll-top` скроллит наверх.
- `.scroll-to` скроллит к `href`.
- `.trigger` переключает `html.open-menu`, если меню включено.
