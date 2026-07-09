/**
 * Модуль записи на техосмотр
 * Города загружаются из window.CITIES_DATA (assets/js/cities-data.js)
 */
function initTehosmotrBooking(container, options) {
  const preselectedCity = options.city || document.body.dataset.city || '';

  const fieldStyle = 'padding:0.75rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);color:var(--color-text);font:inherit;width:100%';
  const labelStyle = 'display:flex;flex-direction:column;gap:0.35rem';

  container.innerHTML = `
    <form class="demo-booking-form" id="demo-booking">
      <div class="booking-form-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
        <label style="${labelStyle};grid-column:1/-1">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Город</span>
          <input type="search" id="booking-city-search" placeholder="Начните вводить название города..." autocomplete="off"
            style="${fieldStyle}">
          <select name="city" id="booking-city-select" required style="${fieldStyle};margin-top:0.5rem">
            <option value="">Выберите город</option>
          </select>
        </label>
        <label style="${labelStyle}">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Госномер</span>
          <input type="text" name="plate" placeholder="А123БВ777" required style="${fieldStyle}">
        </label>
        <label style="${labelStyle}">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Телефон</span>
          <input type="tel" name="phone" placeholder="+7 (___) ___-__-__" required style="${fieldStyle}">
        </label>
        <label style="${labelStyle}">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Дата</span>
          <input type="date" name="date" required style="${fieldStyle}">
        </label>
        <label style="${labelStyle}">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Время</span>
          <select name="time" style="${fieldStyle}">
            <option value="09:00">09:00</option>
            <option value="10:00">10:00</option>
            <option value="11:00">11:00</option>
            <option value="12:00">12:00</option>
            <option value="14:00">14:00</option>
            <option value="15:00">15:00</option>
            <option value="16:00">16:00</option>
            <option value="17:00">17:00</option>
          </select>
        </label>
      </div>
      <button type="submit" class="btn btn-primary btn-lg">Записаться на техосмотр</button>
      <p id="booking-city-count" style="margin-top:0.75rem;font-size:var(--text-xs);color:var(--color-text-dim)"></p>
    </form>
  `;

  const select = container.querySelector('#booking-city-select');
  const searchInput = container.querySelector('#booking-city-search');
  const countEl = container.querySelector('#booking-city-count');
  let allCities = [];

  function getCities() {
    if (window.CITIES_DATA?.cities?.length) {
      return [...window.CITIES_DATA.cities].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    }
    return [];
  }

  function renderOptions(cities, selectedSlug) {
    const options = ['<option value="">Выберите город</option>'];
    cities.forEach((city) => {
      const selected = city.slug === selectedSlug ? ' selected' : '';
      options.push(`<option value="${city.slug}"${selected}>${city.name} — от ${city.priceFrom.toLocaleString('ru-RU')} ₽</option>`);
    });
    select.innerHTML = options.join('');
    if (countEl) {
      countEl.textContent = cities.length
        ? `Доступно ${cities.length} городов`
        : 'Список городов загружается...';
    }
  }

  function initCities() {
    allCities = getCities();
    renderOptions(allCities, preselectedCity);

    if (preselectedCity && allCities.length) {
      const city = allCities.find((c) => c.slug === preselectedCity);
      if (city && searchInput) searchInput.value = city.name;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();
      const current = select.value;
      const filtered = query
        ? allCities.filter((c) =>
            c.name.toLowerCase().includes(query) ||
            c.region.toLowerCase().includes(query)
          )
        : allCities;
      renderOptions(filtered, current || preselectedCity);
    });

    searchInput.addEventListener('change', () => {
      const match = allCities.find((c) => c.name.toLowerCase() === searchInput.value.trim().toLowerCase());
      if (match) select.value = match.slug;
    });
  }

  select.addEventListener('change', () => {
    const city = allCities.find((c) => c.slug === select.value);
    if (city && searchInput) searchInput.value = city.name;
  });

  initCities();

  if (!allCities.length && window.AvtoDiagnostCity?.getAllCities) {
    window.AvtoDiagnostCity.getAllCities().then((cities) => {
      allCities = cities.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
      renderOptions(allCities, preselectedCity);
    });
  }

  container.querySelector('#demo-booking').addEventListener('submit', (e) => {
    e.preventDefault();
    const citySlug = select.value;
    const cityName = allCities.find((c) => c.slug === citySlug)?.name || citySlug;

    if (!citySlug) {
      alert('Выберите город из списка');
      return;
    }

    if (window.AvtoDiagnostAnalytics) {
      window.AvtoDiagnostAnalytics.trackEvent('form_submit', {
        form: 'tehosmotr-booking',
        city: citySlug,
        cityName
      });
    }
    alert(`Демо: заявка на техосмотр в г. ${cityName} отправлена. Подключите ваш бэкенд.`);
  });

  if (window.matchMedia('(max-width: 768px)').matches) {
    const grid = container.querySelector('.booking-form-grid');
    if (grid) grid.style.gridTemplateColumns = '1fr';
  }
}
