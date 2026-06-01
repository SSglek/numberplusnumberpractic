/**
 * nav.js — Navigation module
 * Мобільне меню, активні посилання, sticky header
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const header = document.getElementById('header');
    const burger = document.getElementById('burger');
    const nav    = document.getElementById('nav');
    const links  = document.querySelectorAll('.nav__link');

    // ── Burger / мобільне меню ─────────────────────────────────
    if (burger && nav) {
      burger.addEventListener('click', function () {
        const isOpen = nav.classList.toggle('open');
        burger.classList.toggle('open', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      // Закрити при кліку на посилання
      links.forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });

      // Закрити при кліку поза меню
      document.addEventListener('click', function (e) {
        if (nav.classList.contains('open') &&
            !nav.contains(e.target) &&
            !burger.contains(e.target)) {
          closeMenu();
        }
      });

      // Закрити при ESC
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu();
      });
    }

    function closeMenu() {
      nav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    // ── Scrolled header shadow ─────────────────────────────────
    function onScroll() {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 40);
      highlightActive();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial

    // ── Active nav link на основі скролу ──────────────────────
    const sections = Array.from(document.querySelectorAll('section[id]'));

    function highlightActive() {
      const scrollY = window.scrollY + 120;
      let current = '';

      sections.forEach(function (sec) {
        if (scrollY >= sec.offsetTop) {
          current = sec.getAttribute('id');
        }
      });

      links.forEach(function (link) {
        const href = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', href === current);
      });
    }
  });
})();
