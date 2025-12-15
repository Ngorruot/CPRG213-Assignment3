// /scripts/contact.js
// Contact form submit with validation and user feedback.
(() => {
  'use strict';

  const form = document.getElementById('contact-form');
  const errorsBox = document.getElementById('form-errors');
  const successMsg = document.getElementById('form-success');

  if (!form || !errorsBox || !successMsg) return;

  function showErrors(msgs) {
    if (!msgs.length) {
      errorsBox.style.display = 'none';
      errorsBox.innerHTML = '';
      return;
    }
    const list = msgs.map(m => `<li>${m}</li>`).join('');
    errorsBox.innerHTML = `<ul>${list}</ul>`;
    errorsBox.style.display = 'block';
  }

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();

    const errors = [];

    if (!name) errors.push('Name is required.');
    if (!email) {
      errors.push('Email is required.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Enter a valid email address.');
    }
    if (message.length < 10) errors.push('Message must be at least 10 characters.');

    showErrors(errors);

    if (errors.length === 0) {
      successMsg.hidden = false;
      form.reset();
      // Keep success visible; hide errors.
      showErrors([]);
    }
  });
})();
