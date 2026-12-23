# MOBILINE — лабораторная работа №2
**Автор:** Туров Максим Викторович, III курс, ИВТ-4  
**Тема:** Верстка сайта по макету. Адаптивная верстка  
**Вариант №5:** Продажа мобильных телефонов и аксессуаров.

## Задание
Адаптировать структуру учебного лендинга JabTV под собственную тематику, используя HTML5, CSS3 и JavaScript. Реализовать адаптивную верстку, проверку форм, трансформации и плавные переходы.

Исходный учебный шаблон: https://github.com/exxxar/JabTV-Landing-Page . Сохранена последовательность блоков: навигация, двухколоночный первый экран, описание, галерея, карточки, подписка и подвал. Тема, фотографии, цвета и содержимое переработаны. В шаблоне одна основная страница; дополнительные страницы магазина созданы самостоятельно. Видеоблок заменён тематической фотографией. Отдельный макет письма не был найден среди присланных материалов, поэтому письмо оформлено самостоятельно.

## Страницы
- index.html — главная, обзор, галерея с увеличением, популярные товары, подписка.
- catalog.html — каталог, поиск, категории, сортировка по цене.
- iphone.html, samsung.html, pixel.html, airpods.html, magsafe.html, cable.html — карточки товаров.
- cart.html — корзина, количества, удаление, сумма, демонстрационный заказ.
- contacts.html — обратная связь.
- email.html — отдельное письмо с табличной версткой и встроенными стилями. Для реальной рассылки нужно заменить относительные ссылки и путь изображения на абсолютные HTTPS-адреса размещённого сайта.

## Технологии
HTML5 (header, nav, main, section, article, aside, figure, figcaption, footer, details, summary, dialog), CSS3 (flexbox, grid, media queries, position, transition, transform, cubic-bezier), JavaScript без библиотек, localStorage. Валидация форм HTML5: required, type=email, type=tel, pattern, minlength, maxlength. Все формы учебные, отправки на сервер нет. Цены и комплектации демонстрационные.

## Адаптив
Mobile-first: 320, 768, 1000, 1280 px. Меню на узких экранах раскрывается кнопкой, карточки перестраиваются из одной в две и три колонки. Галерея изменяет расположение. Учитывается prefers-reduced-motion. Изображения увеличиваются по hover; переключатель темы и кнопка «Наверх» вращаются на 360°. Плавность обеспечивают transition и функции ease, ease-in-out, cubic-bezier.

## Запуск
Распаковать архив и открыть index.html. Для наиболее стабильной работы localStorage между страницами использовать HTTP: из папки проекта выполнить `python -m http.server 8000` (Python 3), затем открыть http://localhost:8000. Устанавливать зависимости не нужно.

## Публикация на GitHub Pages
1. Создать публичный репозиторий (например, mobile-store-lab2).
2. Загрузить **содержимое** папки mobile-store, а не саму папку. index.html должен быть в корне репозитория вместе с assets.
3. Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save.
4. Дождаться публикации и открыть адрес, показанный в Settings → Pages.
5. В Chrome/Edge открыть DevTools (F12), Lighthouse, выбрать режим Mobile и выполнить Analyze page load для основных страниц. При необходимости устранить замечания; целевой показатель каждой категории — 90+.
6. В Chrome, Firefox, Edge и при возможности Safari проверить меню, тему, галерею, поиск, сортировку, корзину, формы и отсутствие горизонтальной прокрутки на 320/768/1000/1280 px. Для HTML использовать https://validator.w3.org/nu/, для CSS https://jigsaw.w3.org/css-validator/.

## SEO и проверка
На веб-страницах заданы уникальные title, description, Open Graph, viewport, lang, robots, осмысленные alt. Email имеет noindex, так как не предназначен для поисковой выдачи. Все фото локальные, WebP, с размерами; письмо использует JPEG. Статическая проверка списка файлов, внутренних ссылок, идентификаторов и синтаксиса JS выполнена до упаковки. Официальная W3C-валидация, проверка в нескольких браузерах и Lighthouse после публикации остаются отдельными шагами — результаты не выдуманы.

## Источники фотографий
Фотографии получены из Wikimedia Commons; файл email-hero.jpg основан на том же фото, что hero.webp. Изменены размер и формат.
- iphone.webp — IPHONE 15, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:IPhone_15_Pro_Max.JPG
- samsung.webp — Benlisquare, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_Ultra_with_retail_box,_front.jpg
- pixel.webp — SimonWaldherr, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Google_Pixel_8_Pro.jpg
- airpods.webp — Hajoon0102, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:AirPods_Pro_(2nd_generation).jpg
- magsafe.webp — James Tamim, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:MagSafe_and_USB-C_Cable_Charger_for_iPhone.jpg
- cable.webp — Xxmarijnw, CC0, https://commons.wikimedia.org/wiki/File:USB-C.png
- hero.webp / email-hero.jpg — SimonWaldherr, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_Ultra_and_iPhone_13_Pro_Backside.jpg

Лицензии фотографий: https://creativecommons.org/licenses/by-sa/4.0/ и https://creativecommons.org/publicdomain/zero/1.0/
