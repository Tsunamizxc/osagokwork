/**
 * Роутер городов — SEO-структура /gorod/{slug}/
 * В WP: заменяется на custom post type "city" или таксономию
 */
(function () {
  'use strict';

  const grid = document.getElementById('cities-grid');
  const searchInput = document.getElementById('city-search');

  if (!grid) return;

  const basePath = detectBasePath();

  function detectBasePath() {
    const path = window.location.pathname;
    if (path.includes('/pages/')) return '../../pages/gorod/';
    return 'pages/gorod/';
  }

  function renderCities(cities) {
    grid.innerHTML = cities.map((city) => `
      <a href="${basePath}${city.slug}.html" class="city-link" data-city-slug="${city.slug}">
        ${city.name}
        <span>${city.pointsCount} пунктов · от ${formatPrice(city.priceFrom)} ₽</span>
      </a>
    `).join('');
  }

  function formatPrice(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  }

  async function loadCities() {
    try {
      const dataPath = basePath.includes('../') ? '../../data/cities.json' : 'data/cities.json';
      const res = await fetch(dataPath);
      const data = await res.json();
      const cities = data.cities.sort((a, b) => b.population - a.population);

      renderCities(cities);

      const countEl = document.getElementById('cities-count');
      if (countEl) countEl.textContent = cities.length;

      if (searchInput) {
        searchInput.addEventListener('input', () => {
          const query = searchInput.value.trim().toLowerCase();
          const filtered = query
            ? cities.filter((c) =>
                c.name.toLowerCase().includes(query) ||
                c.region.toLowerCase().includes(query)
              )
            : cities;
          renderCities(filtered);
        });
      }
    } catch (err) {
      grid.innerHTML = '<p style="color:var(--color-text-muted)">Не удалось загрузить список городов</p>';
      console.error('city-router:', err);
    }
  }

  /**
   * Подстановка SEO-мета для городских страниц
   * WP: заменяется на Yoast/RankMath шаблоны
   */
  window.AvtoDiagnostCity = {
    applyCityMeta(city, serviceKey) {
      const body = document.body;
      body.dataset.city = city.slug;
      body.dataset.page = serviceKey || 'city_tehosmotr';

      const titleEl = document.querySelector('title');
      const descEl = document.querySelector('meta[name="description"]');
      const h1El = document.querySelector('[data-city-h1]');

      if (!titleEl) return;

      const templates = {
        title: 'Техосмотр в {city} — запись онлайн, цены, адреса | АвтоДиагност',
        description: 'Запись на техосмотр в {cityPrepositional}. {pointsCount} пунктов техосмотра. Цены от {priceFrom} ₽. Онлайн-запись без очереди.',
        h1: 'Техосмотр в {cityPrepositional}'
      };

      const vars = {
        '{city}': city.name,
        '{cityPrepositional}': city.namePrepositional,
        '{pointsCount}': city.pointsCount,
        '{priceFrom}': formatPrice(city.priceFrom)
      };

      Object.entries(vars).forEach(([key, val]) => {
        templates.title = templates.title.replace(key, val);
        templates.description = templates.description.replace(key, val);
        templates.h1 = templates.h1.replace(key, val);
      });

      titleEl.textContent = templates.title;
      if (descEl) descEl.setAttribute('content', templates.description);
      if (h1El) h1El.textContent = templates.h1;

      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.href = `https://avtodiagnost.ru/gorod/${city.slug}/`;
      }
    },

    async getCity(slug) {
      const dataPath = document.body.dataset.basePath
        ? document.body.dataset.basePath + 'data/cities.json'
        : (window.location.pathname.includes('/pages/') ? '../../../data/cities.json' : 'data/cities.json');
      const res = await fetch(dataPath);
      const data = await res.json();
      return data.cities.find((c) => c.slug === slug);
    }
  };

  loadCities();
})();
