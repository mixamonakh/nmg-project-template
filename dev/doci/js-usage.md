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

## Интерактивный блок

Пример для секции контактов. У каждого экземпляра свой `id` панели и соответствующий `aria-controls` на кнопке.

```html
<div class="contact-actions">
	<button type="button" class="contact-toggle js-contact-toggle"
		aria-controls="contact-methods-1" aria-expanded="false">Способы связи</button>
	<div class="contact-methods" id="contact-methods-1" hidden>Контакты проекта</div>
</div>
```

```sass
.contact-actions.is-open .contact-toggle
	text-decoration: underline

.contact-toggle:focus-visible
	outline: v(2) solid currentColor
```

Этот обработчик для `js/main.js` помещается внутрь существующей функции-обёртки.

```js
function initContactActions() {
	document.querySelectorAll('.js-contact-toggle').forEach((toggleEl) => {
		const actionsEl = toggleEl.closest('.contact-actions');
		const panelEl = document.getElementById(toggleEl.getAttribute('aria-controls'));
		if (!actionsEl || !panelEl || !actionsEl.contains(panelEl)) return;

		// Внутри Smooth Scrollbar пробел должен нажимать кнопку.
		toggleEl.addEventListener('keydown', (event) => {
			if (event.key === ' ') event.stopPropagation();
		});

		toggleEl.addEventListener('click', () => {
			const shouldOpen = panelEl.hidden;
			panelEl.hidden = !shouldOpen;
			actionsEl.classList.toggle('is-open', shouldOpen);
			toggleEl.setAttribute('aria-expanded', String(shouldOpen));

			if (typeof bodyScrollBar !== 'undefined') bodyScrollBar.update();
			if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
		});
	});
}

initContactActions();
```

## Smooth Scrollbar

Главный скролл живет в `.scroll-container` и инициализируется в `js/script.js`.

После изменения высоты блока обнови скролл и позиции триггеров, как в примере выше. Если высота меняется плавно, финальный пересчёт делай по завершении перехода.

Новый проектный скролл-контейнер добавлять в `js/main.js`:

```js
let popupScrollBar;
const popupEl = document.querySelector('.popup-scroll');
if (popupEl && typeof Scrollbar !== 'undefined') {
	popupScrollBar = Scrollbar.init(popupEl, {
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

## Простые анимации по классам

- HTML отмечает элемент классом, JS меняет состояние, Sass компонента задаёт визуальный эффект. Например, переход заголовка секции можно описать через `.section.active .card-title`. База добавляет `active` при входе секции в экран, а `.not-add-active` отключает это поведение.
- `.from-left` и `.from-right` обозначают направление. Для первого класса базовый JS меняет `--scale` с 0% до 100%, для второго — со 100% до 0%. Если это нужно по макету, используй `var(--scale)` в Sass самого компонента.
- Для `.y-opacity` базовый GSAP уже управляет прозрачностью и смещением.
- Анимацию первого экрана в проектном JS запускай при `html.ready`. Если класс уже есть, запускай сразу, иначе дождись изменения `class` через `MutationObserver` и отключи наблюдатель после запуска.

## Навигация

- `.scroll-top` скроллит наверх.
- `.scroll-to` скроллит к `href`.
- `.trigger` переключает `html.open-menu`, если меню включено.
