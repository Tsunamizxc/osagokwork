/**
 * Аналитика — Яндекс.Метрика, Google Analytics, цели
 * Перед запуском: замените ID счётчиков на реальные
 */
(function () {
  'use strict';

  const CONFIG = {
    yandexMetrikaId: '00000000',      // ← заменить
    googleAnalyticsId: 'G-XXXXXXXX', // ← заменить
    debug: true                       // false на продакшене
  };

  const goals = {
    cta_click: 'cta_click',
    module_loaded: 'module_loaded',
    form_submit: 'form_submit',
    phone_click: 'phone_click',
    city_select: 'city_select'
  };

  function log(...args) {
    if (CONFIG.debug) console.log('[Analytics]', ...args);
  }

  function initYandexMetrika() {
    if (CONFIG.yandexMetrikaId === '00000000') {
      log('Яндекс.Метрика: укажите реальный ID в analytics.js');
      return;
    }

    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

    window.ym(CONFIG.yandexMetrikaId, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true,
      ecommerce: 'dataLayer'
    });

    log('Яндекс.Метрика инициализирована:', CONFIG.yandexMetrikaId);
  }

  function initGoogleAnalytics() {
    if (CONFIG.googleAnalyticsId === 'G-XXXXXXXX') {
      log('Google Analytics: укажите реальный ID в analytics.js');
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.googleAnalyticsId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', CONFIG.googleAnalyticsId);

    log('Google Analytics инициализирован:', CONFIG.googleAnalyticsId);
  }

  function trackEvent(name, params) {
    log('Event:', name, params);

    if (window.ym && CONFIG.yandexMetrikaId !== '00000000') {
      window.ym(CONFIG.yandexMetrikaId, 'reachGoal', goals[name] || name, params);
    }

    if (window.gtag && CONFIG.googleAnalyticsId !== 'G-XXXXXXXX') {
      window.gtag('event', name, params);
    }
  }

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener('click', () => trackEvent('phone_click', { phone: link.href }));
  });

  initYandexMetrika();
  initGoogleAnalytics();

  window.AvtoDiagnostAnalytics = { trackEvent, goals, CONFIG };
})();
