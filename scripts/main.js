// /scripts/main.js
// Minimal shared behavior. Keep global scope clean via IIFE.
(() => {
  'use strict';
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
})();
