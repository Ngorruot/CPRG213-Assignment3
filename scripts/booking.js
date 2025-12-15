// /scripts/booking.js
// Booking day select/clear + rate select + total calculator. Accessible buttons for days.
(() => {
  'use strict';

  const prices = Object.freeze({ half: 75, full: 120 }); // explicit data types via number literals
  const state = { selected: new Set(), rate: /** @type {'half'|'full'} */ ('half') };

  const daysWrap = document.getElementById('days');
  const clearBtn = document.getElementById('clear-days');
  const rateSel = document.getElementById('rate');
  const totalOut = document.getElementById('total');

  if (!daysWrap || !clearBtn || !rateSel || !totalOut) return;

  // Build Mon–Sun of the current week so screenshots are reproducible.
  const today = new Date();
  const dayIdx = (today.getDay() + 6) % 7; // Mon=0 ... Sun=6
  const monday = new Date(today);
  monday.setDate(today.getDate() - dayIdx);

  const formatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
  const machineFmt = (d) => d.toISOString().slice(0,10);

  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'day';
    btn.setAttribute('aria-pressed', 'false');
    btn.dataset.date = machineFmt(d);
    btn.textContent = formatter.format(d);
    btn.addEventListener('click', () => toggleDay(btn));
    btn.addEventListener('keydown', (ev) => {
      // Arrow navigation for accessibility
      const idx = Array.from(daysWrap.children).indexOf(btn);
      if (ev.key === 'ArrowRight') { (daysWrap.children[idx + 1] || daysWrap.firstElementChild).focus(); }
      if (ev.key === 'ArrowLeft')  { (daysWrap.children[idx - 1] || daysWrap.lastElementChild).focus(); }
    });
    daysWrap.appendChild(btn);
  }

  function toggleDay(btn) {
    const key = btn.dataset.date;
    if (!key) return;
    if (state.selected.has(key)) {
      state.selected.delete(key);
      btn.setAttribute('aria-pressed', 'false');
      btn.classList.remove('selected');
    } else {
      state.selected.add(key);
      btn.setAttribute('aria-pressed', 'true');
      btn.classList.add('selected');
    }
    renderTotal();
  }

  clearBtn.addEventListener('click', () => {
    state.selected.clear();
    for (const el of daysWrap.querySelectorAll('.day')) {
      el.setAttribute('aria-pressed', 'false');
      el.classList.remove('selected');
    }
    renderTotal();
  });

  rateSel.addEventListener('change', () => {
    const v = rateSel.value === 'full' ? 'full' : 'half';
    state.rate = v;
    renderTotal();
  });

  function renderTotal() {
    const count = state.selected.size;
    const subtotal = count * prices[state.rate];
    totalOut.value = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(subtotal);
    totalOut.textContent = totalOut.value;
  }

  // initial render
  renderTotal();
})();
