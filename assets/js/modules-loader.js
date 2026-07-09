/**
 * Загрузчик пользовательских модулей
 *
 * Подключение: положите ваш JS-модуль в /modules/ и зарегистрируйте в MODULES_REGISTRY.
 * В WordPress: каждый модуль = shortcode или Gutenberg block.
 */
(function () {
  'use strict';

  const MODULES_REGISTRY = {
    'tehosmotr-booking': {
      path: 'modules/tehosmotr-booking.js',
      init: 'initTehosmotrBooking'
    },
    'osago-calculator': {
      path: 'modules/osago-calculator.js',
      init: 'initOsagoCalculator'
    },
    'dublikat-order': {
      path: 'modules/dublikat-order.js',
      init: 'initDublikatOrder'
    }
  };

  const loaded = new Set();

  function getBasePath() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/pages/gorod/')) return '../../../';
    if (path.includes('/pages/uslugi/')) return '../../';
    if (path.includes('/telegram/')) return '../';
    return '';
  }

  async function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function initModule(slot) {
    const moduleId = slot.dataset.module;
    const config = MODULES_REGISTRY[moduleId];

    if (!config || loaded.has(moduleId)) return;

    const base = getBasePath();
    const fullPath = base + config.path;

    try {
      await loadScript(fullPath);

      const initFn = window[config.init];
      if (typeof initFn === 'function') {
        const placeholder = slot.querySelector('.module-placeholder');
        if (placeholder) placeholder.remove();

        initFn(slot, {
          city: document.body.dataset.city || null,
          page: document.body.dataset.page || 'home'
        });

        slot.classList.add('is-loaded');
        loaded.add(moduleId);

        if (window.AvtoDiagnostAnalytics) {
          window.AvtoDiagnostAnalytics.trackEvent('module_loaded', { module: moduleId });
        }
      }
    } catch (err) {
      console.warn(`Модуль "${moduleId}" не найден — ожидается ваш файл: ${fullPath}`);
    }
  }

  function initAll() {
    document.querySelectorAll('.module-slot[data-module]').forEach(initModule);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.AvtoDiagnostModules = { MODULES_REGISTRY, initModule };
})();
