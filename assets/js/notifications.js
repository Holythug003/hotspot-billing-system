/* ============================================================
   Toast Notifications
   Usage: toast('success'|'error'|'info'|'warn', title, message)
   ============================================================ */

(function () {
  const ICONS = {
    success: { i: 'bi-check-circle-fill', c: 'var(--primary)' },
    error:   { i: 'bi-x-circle-fill',     c: 'var(--red)' },
    info:    { i: 'bi-info-circle-fill',  c: 'var(--secondary)' },
    warn:    { i: 'bi-exclamation-triangle-fill', c: 'var(--orange)' },
  };

  function ensureStack() {
    let stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }
    return stack;
  }

  window.toast = function (type, title, message, timeout = 4200) {
    const cfg = ICONS[type] || ICONS.info;
    const stack = ensureStack();
    const el = document.createElement('div');
    el.className = `toast-app ${type}`;
    el.innerHTML = `
      <div class="tic" style="color:${cfg.c}"><i class="bi ${cfg.i}"></i></div>
      <div class="tbody"><strong>${title}</strong><span>${message || ''}</span></div>
      <button class="btn-close ms-auto" style="font-size:.6rem"></button>`;
    el.querySelector('.btn-close').addEventListener('click', () => dismiss(el));
    stack.appendChild(el);
    if (timeout) setTimeout(() => dismiss(el), timeout);
  };

  function dismiss(el) {
    el.style.transition = 'opacity .3s, transform .3s';
    el.style.opacity = '0';
    el.style.transform = 'translateX(40px)';
    setTimeout(() => el.remove(), 300);
  }

  // Demo: periodic live payment notifications on dashboard
  window.startLiveFeed = function () {
    const phones = ['0712••456', '0723••901', '0701••233', '0790••870', '0738••112'];
    const amts = [10, 20, 50, 100, 200];
    setInterval(() => {
      if (document.hidden) return;
      const p = phones[Math.floor(Math.random() * phones.length)];
      const a = amts[Math.floor(Math.random() * amts.length)];
      window.toast('success', 'M-Pesa payment', `KES ${a} received from ${p}`);
    }, 18000);
  };
})();
