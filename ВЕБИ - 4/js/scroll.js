/**
 * scroll.js — Scroll animation module
 * Fade-in / slide-in анімації через IntersectionObserver
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    // Перевіряємо підтримку IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      // Fallback: показуємо всі елементи одразу
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const items = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el    = entry.target;
            const delay = parseInt(el.dataset.delay, 10) || 0;

            setTimeout(function () {
              el.classList.add('visible');
            }, delay);

            observer.unobserve(el); // показуємо лише раз
          }
        });
      },
      {
        threshold:  0.12,  // 12% елементу видно
        rootMargin: '0px 0px -40px 0px'
      }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });

    // ── Scroll-based progress (необов'язково, для hero) ────────
    window.addEventListener('scroll', function () {
      const progress = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight), 1);
      document.documentElement.style.setProperty('--scroll-progress', progress);
    }, { passive: true });

  });
})();
