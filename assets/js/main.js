/**
 * Основная логика UI — готова к переносу в WP theme
 */
(function () {
  'use strict';

  /* --- Мобильное меню --- */
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobile-nav');

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- FAQ аккордеон --- */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach((open) => {
        open.classList.remove('is-open');
        open.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --- Активный пункт меню --- */
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-main a').forEach((link) => {
    if (link.getAttribute('href') && currentPath.includes(link.getAttribute('href').replace(/^\.\.\//, ''))) {
      link.classList.add('is-active');
    }
  });

  /* --- CTA трекинг --- */
  document.querySelectorAll('[data-cta]').forEach((el) => {
    el.addEventListener('click', () => {
      if (window.AvtoDiagnostAnalytics) {
        window.AvtoDiagnostAnalytics.trackEvent('cta_click', {
          cta: el.dataset.cta,
          page: document.body.dataset.page || 'unknown'
        });
      }
    });
  });

  /* --- Плавный скролл к якорям --- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
