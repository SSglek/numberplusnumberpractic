/**
 * form.js — Contact form module
 * Валідація, localStorage, підтвердження надсилання
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_form_data';

  document.addEventListener('DOMContentLoaded', function () {
    const form      = document.getElementById('contactForm');
    if (!form) return;

    const nameInput  = document.getElementById('fname');
    const emailInput = document.getElementById('femail');
    const msgInput   = document.getElementById('fmsg');
    const saveCheck  = document.getElementById('fsave');
    const submitBtn  = document.getElementById('submitBtn');
    const btnText    = submitBtn.querySelector('.btn-text');
    const btnLoader  = submitBtn.querySelector('.btn-loader');
    const successEl  = document.getElementById('formSuccess');

    const nameErr    = document.getElementById('nameError');
    const emailErr   = document.getElementById('emailError');
    const msgErr     = document.getElementById('msgError');

    // ── Відновити збережені дані ────────────────────────────────
    loadSavedData();

    // ── Очистити помилки при фокусі ─────────────────────────────
    [nameInput, emailInput, msgInput].forEach(function (inp) {
      inp.addEventListener('input', function () {
        clearError(inp);
      });
    });

    // ── Submit ─────────────────────────────────────────────────
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateForm()) return;

      // Зберегти в localStorage (якщо чекбокс)
      if (saveCheck && saveCheck.checked) {
        saveFormData();
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }

      // Симуляція надсилання
      showLoader(true);
      setTimeout(function () {
        showLoader(false);
        showSuccess();
        form.reset();
        localStorage.removeItem(STORAGE_KEY); // очищаємо після успіху
      }, 1400);
    });

    // ── Валідація ──────────────────────────────────────────────
    function validateForm() {
      let isValid = true;

      // Ім'я: мінімум 2 символи
      const name = nameInput.value.trim();
      if (!name || name.length < 2) {
        setError(nameInput, nameErr, "Введіть ваше ім'я (мінімум 2 символи)");
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Email: формат
      const email = emailInput.value.trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        setError(emailInput, emailErr, 'Введіть вашу email-адресу');
        isValid = false;
      } else if (!emailRe.test(email)) {
        setError(emailInput, emailErr, 'Введіть коректний email (наприклад: you@gmail.com)');
        isValid = false;
      } else {
        clearError(emailInput);
      }

      // Повідомлення: мінімум 10 символів
      const msg = msgInput.value.trim();
      if (!msg || msg.length < 10) {
        setError(msgInput, msgErr, 'Повідомлення має містити щонайменше 10 символів');
        isValid = false;
      } else {
        clearError(msgInput);
      }

      return isValid;
    }

    function setError(input, errEl, msg) {
      input.classList.add('error');
      if (errEl) errEl.textContent = msg;
    }

    function clearError(input) {
      input.classList.remove('error');
      const errId = input.id + 'Error';
      const errEl = document.getElementById(errId.replace('fname','name').replace('femail','email').replace('fmsg','msg'));
      if (errEl) errEl.textContent = '';
    }

    // ── localStorage helpers ───────────────────────────────────
    function saveFormData() {
      const data = {
        name:  nameInput.value.trim(),
        email: emailInput.value.trim(),
        // не зберігаємо текст повідомлення — приватна інформація
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.warn('Не вдалося зберегти дані:', e);
      }
    }

    function loadSavedData() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (data.name  && nameInput)  nameInput.value  = data.name;
        if (data.email && emailInput) emailInput.value = data.email;
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    // ── UI helpers ─────────────────────────────────────────────
    function showLoader(on) {
      submitBtn.disabled   = on;
      btnText.hidden       = on;
      btnLoader.hidden     = !on;
    }

    function showSuccess() {
      successEl.hidden = false;
      successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // Сховати через 6 секунд
      setTimeout(function () {
        successEl.hidden = true;
      }, 6000);
    }
  });
})();
