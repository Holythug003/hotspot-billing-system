/* ============================================================
   Hotspot Billing System — Core App
   Renders reusable sidebar/navbar/footer, handles theme,
   counters, dropdowns, tables, and global UX.
   ============================================================ */

/* ---------- Navigation config (single source of truth) ---------- */
const NAV_CONFIG = [
  {
    title: 'Main',
    items: [
      { key: 'dashboard',       label: 'Dashboard',       icon: 'bi-grid-1x2-fill', href: 'index.html', badge: null },
      { key: 'online-users',    label: 'Online Users',    icon: 'bi-broadcast',     href: 'pages/online-users.html', badge: '128' },
      { key: 'active-sessions', label: 'Active Sessions', icon: 'bi-activity',      href: 'pages/active-sessions.html', badge: '96' },
      { key: 'system-status',   label: 'System Status',   icon: 'bi-hdd-network',   href: 'pages/routers.html', badge: null },
    ],
  },
  {
    title: 'Hotspot',
    items: [
      { key: 'packages',        label: 'Packages',        icon: 'bi-box-seam',      href: 'pages/packages.html' },
      { key: 'users',           label: 'Users',           icon: 'bi-people-fill',   href: 'pages/users.html' },
      { key: 'devices',         label: 'Devices',         icon: 'bi-router-fill',   href: 'pages/devices.html' },
      { key: 'vouchers',        label: 'Vouchers',        icon: 'bi-ticket-perforated-fill', href: 'pages/vouchers.html' },
      { key: 'session-history', label: 'Session History', icon: 'bi-clock-history', href: 'pages/active-sessions.html' },
    ],
  },
  {
    title: 'Payments',
    items: [
      { key: 'transactions',    label: 'Transactions',     icon: 'bi-credit-card-2-front-fill', href: 'pages/transactions.html' },
      { key: 'mpesa',           label: 'M-Pesa Integration', icon: 'bi-phone-fill', href: 'pages/mpesa.html' },
      { key: 'payment-settings',label: 'Payment Settings', icon: 'bi-sliders',     href: 'pages/settings.html' },
      { key: 'reports',         label: 'Reports',          icon: 'bi-bar-chart-fill', href: 'pages/reports.html' },
    ],
  },
  {
    title: 'Network',
    items: [
      { key: 'routers',         label: 'Routers',          icon: 'bi-hdd-rack-fill', href: 'pages/routers.html' },
      { key: 'access-points',   label: 'Access Points',    icon: 'bi-wifi',          href: 'pages/devices.html' },
      { key: 'bandwidth',       label: 'Bandwidth Control',icon: 'bi-speedometer2',  href: 'pages/routers.html' },
    ],
  },
  {
    title: 'System',
    items: [
      { key: 'admins',          label: 'Admins',           icon: 'bi-person-badge-fill', href: 'pages/admins.html' },
      { key: 'logs',            label: 'Logs',             icon: 'bi-journal-text',  href: 'pages/admins.html' },
      { key: 'settings',        label: 'Settings',         icon: 'bi-gear-fill',     href: 'pages/settings.html' },
    ],
  },
];

/* ---------- Build sidebar markup ---------- */
function buildSidebar(activeKey, base) {
  let html = `
    <div class="sidebar__brand">
      <span class="brand-icon"><i class="bi bi-wifi"></i></span>
      <span class="brand-text">Hotspot Billing<small>ISP Management Suite</small></span>
    </div>
    <nav class="sidebar__nav">`;

  NAV_CONFIG.forEach(section => {
    html += `<div class="nav-section"><div class="nav-section__title">${section.title}</div>`;
    section.items.forEach(item => {
      const active = item.key === activeKey ? ' active' : '';
      const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
      html += `<a class="nav-link-item${active}" href="${base}${item.href}" data-bs-toggle="tooltip" data-bs-placement="right" title="${item.label}">
                 <i class="bi ${item.icon}"></i><span>${item.label}</span>${badge}
               </a>`;
    });
    html += `</div>`;
  });

  html += `</nav>`;
  return html;
}

/* ---------- Build navbar markup ---------- */
function buildNavbar(pageTitle, breadcrumb) {
  const crumbs = (breadcrumb || ['Home', pageTitle])
    .map((c, i, a) => i === a.length - 1
      ? `<span class="text-main fw-semibold">${c}</span>`
      : `<span>${c}</span><span class="sep">/</span>`)
    .join(' ');

  return `
    <div class="navbar-top__left">
      <button class="icon-btn" id="menuToggle" aria-label="Toggle menu"><i class="bi bi-list"></i></button>
      <div>
        <h1 class="navbar-top__title">${pageTitle}</h1>
        <p class="navbar-top__breadcrumb">${crumbs}</p>
      </div>
    </div>
    <div class="d-flex align-items-center gap-2">
      <div class="navbar-search d-none d-lg-block">
        <i class="bi bi-search"></i>
        <input type="text" placeholder="Search anything..." id="globalSearch">
      </div>

      <div class="dropdown">
        <button class="icon-btn" data-bs-toggle="dropdown" aria-label="Notifications"><i class="bi bi-bell"></i><span class="dot"></span></button>
        <div class="dropdown-menu dropdown-menu-end" style="width: 320px;">
          <div class="d-flex justify-content-between align-items-center px-2 py-1 mb-1">
            <strong>Notifications</strong><span class="badge-status badge-online">4 new</span>
          </div>
          <div class="notif-item"><div class="nic bg-grad-primary"><i class="bi bi-cash-coin"></i></div><div class="ntext"><strong>Payment received</strong><br><span>KES 50 from 0712••456</span><br><small>2 min ago</small></div></div>
          <div class="notif-item"><div class="nic bg-grad-secondary"><i class="bi bi-person-plus"></i></div><div class="ntext"><strong>New user connected</strong><br><span>MAC AC:DE:48:00:11</span><br><small>9 min ago</small></div></div>
          <div class="notif-item"><div class="nic bg-grad-orange"><i class="bi bi-exclamation-triangle"></i></div><div class="ntext"><strong>Router high CPU</strong><br><span>RB-Reception at 87%</span><br><small>21 min ago</small></div></div>
          <div class="notif-item"><div class="nic bg-grad-pink"><i class="bi bi-ticket-perforated"></i></div><div class="ntext"><strong>Voucher batch generated</strong><br><span>50 vouchers · 1 Day plan</span><br><small>1 hr ago</small></div></div>
          <a href="#" class="dropdown-item justify-content-center text-primary-c fw-semibold mt-1">View all</a>
        </div>
      </div>

      <button class="icon-btn d-none d-md-grid" id="fullscreenBtn" aria-label="Fullscreen"><i class="bi bi-arrows-fullscreen"></i></button>
      <button class="icon-btn" id="themeToggle" aria-label="Toggle dark mode"><i class="bi bi-moon-stars"></i></button>

      <div class="dropdown">
        <div class="profile-chip" data-bs-toggle="dropdown">
          <span class="avatar">EW</span>
          <span class="pinfo"><strong>Emmanuel W.</strong><br><small>Super Admin</small></span>
          <i class="bi bi-chevron-down ms-1" style="font-size:.7rem"></i>
        </div>
        <div class="dropdown-menu dropdown-menu-end" style="width: 220px;">
          <div class="px-2 py-2 mb-1 border-bottom"><strong>Emmanuel WiFi</strong><br><small class="text-muted">admin@emmanuelwifi.co.ke</small></div>
          <a class="dropdown-item" href="#"><i class="bi bi-person"></i> My Profile</a>
          <a class="dropdown-item" href="#"><i class="bi bi-gear"></i> Account Settings</a>
          <a class="dropdown-item" href="#"><i class="bi bi-shield-lock"></i> Security</a>
          <a class="dropdown-item text-danger" href="#"><i class="bi bi-box-arrow-right"></i> Sign Out</a>
        </div>
      </div>
    </div>`;
}

/* ---------- Build footer markup ---------- */
function buildFooter() {
  const y = new Date().getFullYear();
  return `<span>© ${y} Hotspot Billing System · Emmanuel WiFi</span>
          <span>v1.0.0 · Built with Bootstrap 5 &amp; Chart.js</span>`;
}

/* ---------- Theme handling ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('hb-theme', theme);
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars';
}
function initTheme() {
  applyTheme(localStorage.getItem('hb-theme') || 'light');
}

/* ---------- Animated counters ---------- */
function animateCounters(root = document) {
  root.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseFloat(el.getAttribute('data-counter'));
    const prefix = el.getAttribute('data-prefix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const dur = 1100;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = prefix + val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ---------- Page bootstrap ---------- */
function initPage(opts) {
  const { active, title, breadcrumb, base = '' } = opts;

  const sidebar = document.getElementById('sidebar');
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  if (sidebar) sidebar.innerHTML = buildSidebar(active, base);
  if (navbar) navbar.innerHTML = buildNavbar(title, breadcrumb);
  if (footer) footer.innerHTML = buildFooter();

  initTheme();
  wireGlobalEvents();
  animateCounters();

  // Init Bootstrap tooltips
  if (window.bootstrap) {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));
  }

  // Late charts hook
  if (typeof window.initCharts === 'function') window.initCharts();
  if (typeof window.initTables === 'function') window.initTables();

  // Welcome toast
  setTimeout(() => {
    if (typeof window.toast === 'function' && !sessionStorage.getItem('hb-welcomed')) {
      window.toast('success', 'System online', 'All routers reporting healthy.');
      sessionStorage.setItem('hb-welcomed', '1');
    }
  }, 900);
}

/* ---------- Global events ---------- */
function wireGlobalEvents() {
  const body = document.body;

  // Theme toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    if (typeof window.refreshCharts === 'function') window.refreshCharts();
  });

  // Menu toggle (collapse on desktop, drawer on mobile)
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    if (window.innerWidth <= 991) {
      body.classList.toggle('sidebar-open');
      toggleBackdrop(body.classList.contains('sidebar-open'));
    } else {
      body.classList.toggle('sidebar-collapsed');
      localStorage.setItem('hb-collapsed', body.classList.contains('sidebar-collapsed') ? '1' : '0');
    }
  });

  // Restore collapse state on desktop
  if (window.innerWidth > 991 && localStorage.getItem('hb-collapsed') === '1') {
    body.classList.add('sidebar-collapsed');
  }

  // Fullscreen
  document.getElementById('fullscreenBtn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  // Global search demo
  document.getElementById('globalSearch')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && typeof window.toast === 'function') {
      window.toast('info', 'Search', `Searching for "${e.target.value || '...'}"`);
    }
  });
}

function toggleBackdrop(show) {
  let bd = document.querySelector('.sidebar-backdrop');
  if (!bd) {
    bd = document.createElement('div');
    bd.className = 'sidebar-backdrop';
    bd.addEventListener('click', () => {
      document.body.classList.remove('sidebar-open');
      bd.classList.remove('show');
    });
    document.body.appendChild(bd);
  }
  bd.classList.toggle('show', show);
}

/* ============================================================
   Data table utilities — search, sort, pagination, CSV export
   Attach by wrapping a <table class="data-table"> in an element
   with [data-table] and (optionally) [data-page-size].
   ============================================================ */
function initTables() {
  document.querySelectorAll('[data-table]').forEach(wrap => {
    const table = wrap.querySelector('table.data-table');
    if (!table) return;
    const tbody = table.querySelector('tbody');
    const allRows = Array.from(tbody.querySelectorAll('tr'));
    const pageSize = parseInt(wrap.dataset.pageSize || '8', 10);
    let filtered = allRows.slice();
    let page = 1;
    let sortCol = -1, sortDir = 1;

    const searchInput = wrap.querySelector('[data-table-search]');
    const pager = wrap.querySelector('[data-table-pager]');
    const info = wrap.querySelector('[data-table-info]');

    function render() {
      allRows.forEach(r => r.style.display = 'none');
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      page = Math.min(page, totalPages);
      const startIdx = (page - 1) * pageSize;
      const slice = filtered.slice(startIdx, startIdx + pageSize);
      tbody.append(...filtered); // keep DOM order = sorted order
      slice.forEach(r => r.style.display = '');
      if (info) {
        info.textContent = filtered.length
          ? `Showing ${startIdx + 1}–${startIdx + slice.length} of ${filtered.length}`
          : 'No matching records';
      }
      if (pager) {
        pager.innerHTML = '';
        const mk = (label, p, opts = {}) => {
          const b = document.createElement('button');
          b.innerHTML = label;
          if (opts.active) b.classList.add('active');
          if (opts.disabled) b.disabled = true;
          b.addEventListener('click', () => { page = p; render(); });
          pager.appendChild(b);
        };
        mk('<i class="bi bi-chevron-left"></i>', page - 1, { disabled: page <= 1 });
        for (let i = 1; i <= totalPages; i++) {
          if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) mk(i, i, { active: i === page });
          else if (Math.abs(i - page) === 2) { const s = document.createElement('span'); s.textContent = '…'; s.style.padding = '0 4px'; pager.appendChild(s); }
        }
        mk('<i class="bi bi-chevron-right"></i>', page + 1, { disabled: page >= totalPages });
      }
    }

    function applyFilter(q) {
      q = (q || '').toLowerCase().trim();
      filtered = !q ? allRows.slice() : allRows.filter(r => r.textContent.toLowerCase().includes(q));
      page = 1;
      render();
    }

    searchInput?.addEventListener('input', e => applyFilter(e.target.value));

    // Sortable headers
    table.querySelectorAll('thead th[data-sort]').forEach((th, idx) => {
      const colIndex = Array.from(th.parentNode.children).indexOf(th);
      th.innerHTML += ' <i class="bi bi-arrow-down-up sort-ic"></i>';
      th.addEventListener('click', () => {
        sortDir = sortCol === colIndex ? -sortDir : 1;
        sortCol = colIndex;
        filtered.sort((a, b) => {
          const av = cellVal(a, colIndex), bv = cellVal(b, colIndex);
          if (av < bv) return -1 * sortDir;
          if (av > bv) return 1 * sortDir;
          return 0;
        });
        table.querySelectorAll('thead th .sort-ic').forEach(ic => ic.className = 'bi bi-arrow-down-up sort-ic');
        th.querySelector('.sort-ic').className = `bi ${sortDir === 1 ? 'bi-sort-down-alt' : 'bi-sort-up-alt'} sort-ic`;
        render();
      });
    });

    function cellVal(row, i) {
      const txt = (row.children[i]?.textContent || '').trim();
      const num = parseFloat(txt.replace(/[^0-9.\-]/g, ''));
      return (/^[^0-9]*[\d,.]+[^0-9]*$/.test(txt) && !isNaN(num)) ? num : txt.toLowerCase();
    }

    // CSV export
    wrap.querySelector('[data-export-csv]')?.addEventListener('click', () => {
      const headers = Array.from(table.querySelectorAll('thead th')).map(th => `"${th.textContent.replace(/\s+/g, ' ').trim()}"`);
      const lines = [headers.join(',')];
      filtered.forEach(r => {
        const cells = Array.from(r.children).map(td => `"${td.textContent.replace(/\s+/g, ' ').trim()}"`);
        lines.push(cells.join(','));
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (wrap.dataset.exportName || 'export') + '.csv';
      a.click();
      if (window.toast) window.toast('success', 'Export ready', 'CSV file downloaded.');
    });

    wrap.querySelector('[data-export-pdf]')?.addEventListener('click', () => {
      if (window.toast) window.toast('info', 'Export PDF', 'Generating PDF… (demo)');
      setTimeout(() => window.print(), 400);
    });

    render();
  });
}
window.initTables = initTables;

/* Demo handlers for row action buttons & generic CTA buttons */
document.addEventListener('click', e => {
  const act = e.target.closest('[data-action]');
  if (act && window.toast) {
    const map = {
      edit: ['info', 'Edit', 'Opening editor…'],
      delete: ['warn', 'Delete', 'Record marked for deletion (demo).'],
      suspend: ['warn', 'Suspend', 'User access suspended (demo).'],
      extend: ['success', 'Extend', 'Package extended (demo).'],
      disconnect: ['warn', 'Disconnect', 'Session terminated (demo).'],
      add: ['success', 'Saved', 'Record added successfully (demo).'],
    };
    const m = map[act.dataset.action] || ['info', 'Action', 'Done (demo).'];
    window.toast(...m);
  }
});

window.HB = { initPage, animateCounters, NAV_CONFIG };
