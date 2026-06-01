/**
 * theme.js — Theme switcher module
 * Зберігає вибір теми в localStorage
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_theme';
  const DEFAULT     = 'dark';

  /**
   * Читає збережену тему або системну перевагу
   */
  function getSavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    // fallback: системна тема
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  /**
   * Застосовує тему до <html>
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  /**
   * Перемикає між dark ↔ light
   */
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || DEFAULT;
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // ── init ──────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getSavedTheme());

    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.addEventListener('click', toggleTheme);
    }

    // Слухаємо зміну системної теми (якщо користувач не обрав вручну)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  });
})();
