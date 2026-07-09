# Интеграция модулей с WordPress

## Слоты модулей

Каждый модуль вставляется в HTML через `.module-slot`:

```html
<div class="module-slot"
     data-module="tehosmotr-booking"
     data-wp-shortcode="[module_tehosmotr_booking]">
</div>
```

| Модуль | data-module | WP Shortcode | Файл |
|--------|-------------|--------------|------|
| Запись на техосмотр | `tehosmotr-booking` | `[module_tehosmotr_booking]` | `modules/tehosmotr-booking.js` |
| Калькулятор ОСАГО | `osago-calculator` | `[module_osago_calculator]` | `modules/osago-calculator.js` |
| Заказ дубликата ДК | `dublikat-order` | `[module_dublikat_order]` | `modules/dublikat-order.js` |

## Подключение вашего модуля

1. Положите JS-файл в `/modules/`
2. Экспортируйте функцию инициализации в `window`:

```js
function initTehosmotrBooking(container, options) {
  // container — DOM-элемент слота
  // options.city — slug города (для городских страниц)
  // options.page — тип страницы (home, tehosmotr, city_tehosmotr...)
}
```

3. Зарегистрируйте в `assets/js/modules-loader.js` → `MODULES_REGISTRY`

## Миграция в WordPress

### Структура темы

```
wp-theme-avtodiagnost/
├── style.css              ← импорт assets/css/*
├── functions.php          ← enqueue скриптов, регистрация shortcodes
├── header.php             ← из index.html <header>
├── footer.php             ← из index.html <footer>
├── front-page.php         ← главная
├── page-usluga.php        ← шаблон услуги
├── single-city.php        ← шаблон города
├── inc/
│   ├── shortcodes.php     ← обёртки модулей
│   └── cities-cpt.php     ← Custom Post Type "Города"
└── assets/                ← копия из этого проекта
```

### Custom Post Type «Города»

- Slug: `gorod/{city-slug}/`
- Поля ACF: `points_count`, `price_from`, `phone`, `name_prepositional`, `region`
- Импорт из `data/cities.json` через WP-CLI или плагин

### Shortcode-пример (functions.php)

```php
add_shortcode('module_tehosmotr_booking', function($atts) {
    $city = $atts['city'] ?? '';
    ob_start(); ?>
    <div class="module-slot"
         data-module="tehosmotr-booking"
         data-city="<?php echo esc_attr($city); ?>">
    </div>
    <?php return ob_get_clean();
});
```

### SEO в WP

- Yoast SEO / Rank Math — шаблоны title/description для CPT «Города»
- Шаблон title: `Техосмотр в %%city%% — запись онлайн | АвтоДиагност`
- Canonical: `https://site.ru/gorod/%%slug%%/`
- Schema.org: LocalBusiness + Service (уже в moskva.html)

### URL-структура

```
/                           — главная
/uslugi/tehosmotr/          — техосмотр
/uslugi/osago/              — ОСАГО
/uslugi/dublikat-dk/        — дубликат
/gorod/moskva/              — техосмотр в Москве
/gorod/moskva/osago/        — ОСАГО в Москве (опционально)
```

## Генерация городских страниц

Для массового создания страниц из `cities.json`:

```bash
node scripts/generate-cities.js
```

Скрипт копирует `pages/gorod/moskva.html` как шаблон для каждого города из JSON.
