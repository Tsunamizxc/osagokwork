/**
 * ПРИМЕР: замените этим файлом ваш готовый модуль записи на техосмотр
 *
 * Контракт:
 *   function initTehosmotrBooking(container, options)
 *   container — DOM-элемент .module-slot
 *   options.city — slug города (или null)
 *   options.page — тип страницы
 */
function initTehosmotrBooking(container, options) {
  const city = options.city || '';

  container.innerHTML = `
    <form class="demo-booking-form" id="demo-booking">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
        <label style="display:flex;flex-direction:column;gap:0.35rem">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Город</span>
          <select name="city" style="padding:0.75rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);color:var(--color-text);font:inherit">
            <option value="">Выберите город</option>
            <option value="moskva" ${city === 'moskva' ? 'selected' : ''}>Москва</option>
            <option value="sankt-peterburg" ${city === 'sankt-peterburg' ? 'selected' : ''}>Санкт-Петербург</option>
            <option value="ekaterinburg" ${city === 'ekaterinburg' ? 'selected' : ''}>Екатеринбург</option>
          </select>
        </label>
        <label style="display:flex;flex-direction:column;gap:0.35rem">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Госномер</span>
          <input type="text" name="plate" placeholder="А123БВ777" required
            style="padding:0.75rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);color:var(--color-text);font:inherit">
        </label>
        <label style="display:flex;flex-direction:column;gap:0.35rem">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Телефон</span>
          <input type="tel" name="phone" placeholder="+7 (___) ___-__-__" required
            style="padding:0.75rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);color:var(--color-text);font:inherit">
        </label>
        <label style="display:flex;flex-direction:column;gap:0.35rem">
          <span style="font-size:var(--text-sm);color:var(--color-text-muted)">Дата</span>
          <input type="date" name="date" required
            style="padding:0.75rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);color:var(--color-text);font:inherit">
        </label>
      </div>
      <button type="submit" class="btn btn-primary btn-lg">Записаться на техосмотр</button>
      <p style="margin-top:0.75rem;font-size:var(--text-xs);color:var(--color-text-dim)">Демо-форма. Замените на ваш модуль.</p>
    </form>
  `;

  container.querySelector('#demo-booking').addEventListener('submit', (e) => {
    e.preventDefault();
    if (window.AvtoDiagnostAnalytics) {
      window.AvtoDiagnostAnalytics.trackEvent('form_submit', {
        form: 'tehosmotr-booking',
        city: container.querySelector('[name=city]').value
      });
    }
    alert('Демо: заявка отправлена. Подключите ваш бэкенд.');
  });
}
