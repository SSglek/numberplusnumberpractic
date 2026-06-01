/**
 * main.js — Main entry point
 * Допоміжні функції та ініціалізація
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    // ── "Back to top" smooth scroll ────────────────────────────
    const topBtn = document.getElementById('backToTop');
    if (topBtn) {
      topBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ── Hero "Дізнатися більше" smooth scroll ─────────────────
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // ── Текстовий typing effect для hero підзаголовку ──────────
    const sub = document.querySelector('.hero__sub');
    if (sub) {
      const text = sub.textContent;
      sub.textContent = '';
      sub.style.opacity = '1';

      let i = 0;
      const type = function () {
        if (i < text.length) {
          sub.textContent += text[i++];
          setTimeout(type, 45);
        }
      };

      // Запускаємо після невеликої затримки
      setTimeout(type, 800);
    }

    // ── Skill cards hover: reveal details (extra interactivity) ─
    document.querySelectorAll('.skill-card').forEach(function (card) {
      card.setAttribute('tabindex', '0');
    });

    // ── Log збереженого повідомлення (для демонстрації) ─────────
    const savedForm = localStorage.getItem('portfolio_form_data');
    if (savedForm) {
      console.info('[Portfolio] Збережені контактні дані знайдено в localStorage');
    }

  });
})();
