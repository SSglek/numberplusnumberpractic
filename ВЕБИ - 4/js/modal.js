/**
 * modal.js — Project modal module
 * Відкриття/закриття модального вікна для карток проєктів
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const overlay   = document.getElementById('modalOverlay');
    const closeBtn  = document.getElementById('modalClose');
    const modalImg  = document.getElementById('modalImg');
    const modalTitle= document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalTech = document.getElementById('modalTech');
    const modalLink = document.getElementById('modalLink');

    if (!overlay) return;

    // Відкриття: клік на картку або кнопку
    document.querySelectorAll('.project-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        // Отримуємо дані з data-атрибутів
        const title = card.dataset.title || '';
        const desc  = card.dataset.desc  || '';
        const tech  = card.dataset.tech  || '';
        const link  = card.dataset.link  || '#';

        // Копіюємо SVG-зображення з картки
        const imgEl = card.querySelector('.project-card__img');
        modalImg.innerHTML = imgEl ? imgEl.innerHTML : '';

        modalTitle.textContent = title;
        modalDesc.textContent  = desc;
        modalTech.textContent  = '🛠 ' + tech;
        modalLink.href         = link;

        openModal();
      });

      // Клавіатурна доступність
      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });

    // Закриття
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) closeModal();
    });

    function openModal() {
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      // Фокус на закривачку
      requestAnimationFrame(function () {
        closeBtn.focus();
      });
    }

    function closeModal() {
      overlay.hidden = true;
      document.body.style.overflow = '';
    }
  });
})();
