/**
 * Роутер городов — SEO-структура /gorod/{slug}/
 * Данные: window.CITIES_DATA (cities-data.js) или fetch cities.json
 */
(function () {
  'use strict';

  const grid = document.getElementById('cities-grid');
  const searchInput = document.getElementById('city-search');

  function formatPrice(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  }

  function getSiteRoot() {
    const bodyRoot = document.body?.dataset?.siteRoot;
    if (bodyRoot) return bodyRoot;

    const routerScript = document.querySelector('script[src*="city-router"]');
    if (routerScript?.src) {
      const scriptDir = routerScript.src.replace(/\/[^/]+$/, '/');
      return new URL('../..', scriptDir).pathname.replace(/\/assets\/js\/?$/, '/').replace(/\\/g, '/');
    }

    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/pages/gorod/')) return path.split('/pages/gorod/')[0] + '/';
    if (path.includes('/pages/uslugi/')) return path.split('/pages/uslugi/')[0] + '/';
    if (path.includes('/telegram/')) return path.split('/telegram/')[0] + '/';
    return '/';
  }

  function getGorodBasePath() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/pages/gorod/')) return '';
    if (path.includes('/pages/')) return '../gorod/';
    if (path.includes('/telegram/')) return '../pages/gorod/';
    return 'pages/gorod/';
  }

  function getDataJsonPath() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/pages/gorod/')) return '../../../data/cities.json';
    if (path.includes('/pages/uslugi/')) return '../../data/cities.json';
    if (path.includes('/telegram/')) return '../data/cities.json';
    return 'data/cities.json';
  }

  async function loadCitiesData() {
    if (window.CITIES_DATA?.cities?.length) {
      return window.CITIES_DATA;
    }

    const res = await fetch(getDataJsonPath());
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  function renderCities(cities, gorodBase) {
    if (!grid) return;
    grid.innerHTML = cities.map((city) => `
      <a href="${gorodBase}${city.slug}.html" class="city-link" data-city-slug="${city.slug}">
        ${city.name}
        <span>${city.pointsCount} пунктов · от ${formatPrice(city.priceFrom)} ₽</span>
      </a>
    `).join('');
  }

  async function initCitiesGrid() {
    if (!grid) return;

    const gorodBase = getGorodBasePath();

    try {
      const data = await loadCitiesData();
      const cities = [...data.cities].sort((a, b) => b.population - a.population);

      renderCities(cities, gorodBase);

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
          renderCities(filtered, gorodBase);
        });
      }
    } catch (err) {
      grid.innerHTML = '<p style="color:var(--color-text-muted)">Не удалось загрузить список городов. Обновите страницу или запустите через локальный сервер: <code>npx serve .</code></p>';
      console.error('city-router:', err);
    }
  }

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
      const data = await loadCitiesData();
      return data.cities.find((c) => c.slug === slug);
    },

    getAllCities() {
      return loadCitiesData().then((data) =>
        [...data.cities].sort((a, b) => b.population - a.population)
      );
    }
  };

  initCitiesGrid();
})();
