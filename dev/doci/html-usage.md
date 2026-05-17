# HTML Usage

## Страница

- На каждой странице писать класс на `body`: `page-{name-page}`.
- `index.html`: `<body class="page-index">`.
- `about.html`: `<body class="page-about">`.

## Head

- SEO держать в стандартном блоке: `title`, `description`, `canonical`, `og:*`, `twitter:card`.
- Favicon держать в комментарии до финальной настройки.
- Порядок CSS не менять:

```html
<link rel="stylesheet" type="text/css" href="css/vendor.min.css">
<link rel="stylesheet" type="text/css" href="fonts/font.css">
<link rel="stylesheet" type="text/css" href="css/style.css">
<link rel="stylesheet" type="text/css" href="css/main.css">
```

## Body

- Активная база лежит внутри `.main > .main-scroll > .scroll-container > .content`.
- `loader`, `header`, `menu`, `footer` держать в комментариях и раскомментировать только когда нужны.
- Новые экраны добавлять как `.section`.
- `.scroll-to` должен ссылаться на существующий `id`.

## Scripts

Порядок JS не менять:

```html
<script src="js/vendor.min.js"></script>
<script src="js/script.js"></script>
<script src="js/main.js"></script>
```

## Нельзя редактировать

- `css/style.css`
- `js/script.js`
- `css/vendor.min.css`
- `js/vendor.min.js`
