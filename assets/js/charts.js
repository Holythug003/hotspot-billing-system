/* ============================================================
   Charts — Chart.js configuration & theme-aware rendering
   Declarative: <canvas data-chart="line" data-points="..."></canvas>
   ============================================================ */

(function () {
  const registry = []; // {canvas, build}

  const PALETTE = {
    primary: '#10B981', secondary: '#3B82F6', purple: '#8B5CF6',
    orange: '#F59E0B', pink: '#EC4899', red: '#EF4444', cyan: '#06B6D4',
  };

  function gridColor() {
    return document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'rgba(148,163,184,0.12)' : 'rgba(100,116,139,0.12)';
  }
  function tickColor() {
    return document.documentElement.getAttribute('data-theme') === 'dark'
      ? '#8A9BB5' : '#64748B';
  }

  function gradient(ctx, color) {
    const g = ctx.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, hexA(color, 0.35));
    g.addColorStop(1, hexA(color, 0.0));
    return g;
  }
  function hexA(hex, a) {
    const c = hex.replace('#', '');
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  const baseOpts = () => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0F172A', padding: 12, cornerRadius: 10,
        titleColor: '#fff', bodyColor: '#cbd5e1', displayColors: true,
        usePointStyle: true,
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: tickColor(), font: { size: 11 } } },
      y: { grid: { color: gridColor(), drawBorder: false }, ticks: { color: tickColor(), font: { size: 11 } }, beginAtZero: true },
    },
  });

  /* ---------- Builders ---------- */
  function buildSpark(canvas) {
    const ctx = canvas.getContext('2d');
    const pts = JSON.parse(canvas.dataset.points);
    const color = PALETTE[canvas.dataset.color] || '#fff';
    const onColor = canvas.dataset.oncard === 'true';
    return new Chart(ctx, {
      type: 'line',
      data: {
        labels: pts.map((_, i) => i),
        datasets: [{
          data: pts,
          borderColor: onColor ? 'rgba(255,255,255,0.9)' : color,
          backgroundColor: onColor ? 'rgba(255,255,255,0.18)' : hexA(color, 0.15),
          borderWidth: 2, fill: true, tension: 0.45,
          pointRadius: 0, pointHoverRadius: 0,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
        elements: { line: { borderCapStyle: 'round' } },
      },
    });
  }

  function buildLine(canvas) {
    const ctx = canvas.getContext('2d');
    const cfg = JSON.parse(canvas.dataset.config);
    const datasets = cfg.datasets.map(d => {
      const color = PALETTE[d.color] || d.color || PALETTE.primary;
      return {
        label: d.label, data: d.data,
        borderColor: color, backgroundColor: cfg.fill ? gradient(ctx, color) : hexA(color, 0.1),
        borderWidth: 2.5, fill: !!cfg.fill, tension: 0.4,
        pointRadius: 0, pointHoverRadius: 6, pointBackgroundColor: color,
        pointBorderColor: '#fff', pointBorderWidth: 2,
      };
    });
    const opts = baseOpts();
    if (cfg.datasets.length > 1) opts.plugins.legend = { display: true, position: 'top', labels: { usePointStyle: true, boxWidth: 8, color: tickColor() } };
    if (cfg.currency) opts.scales.y.ticks.callback = v => 'KES ' + v.toLocaleString();
    return new Chart(ctx, { type: 'line', data: { labels: cfg.labels, datasets }, options: opts });
  }

  function buildBar(canvas) {
    const ctx = canvas.getContext('2d');
    const cfg = JSON.parse(canvas.dataset.config);
    const datasets = cfg.datasets.map(d => ({
      label: d.label, data: d.data,
      backgroundColor: PALETTE[d.color] || d.color || PALETTE.secondary,
      borderRadius: 8, borderSkipped: false, maxBarThickness: 38,
    }));
    const opts = baseOpts();
    if (cfg.datasets.length > 1) opts.plugins.legend = { display: true, position: 'top', labels: { usePointStyle: true, boxWidth: 8, color: tickColor() } };
    return new Chart(ctx, { type: 'bar', data: { labels: cfg.labels, datasets }, options: opts });
  }

  function buildDoughnut(canvas) {
    const ctx = canvas.getContext('2d');
    const cfg = JSON.parse(canvas.dataset.config);
    const colors = cfg.colors.map(c => PALETTE[c] || c);
    return new Chart(ctx, {
      type: 'doughnut',
      data: { labels: cfg.labels, datasets: [{ data: cfg.data, backgroundColor: colors, borderWidth: 0, hoverOffset: 8 }] },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: {
          legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 16, color: tickColor() } },
          tooltip: { backgroundColor: '#0F172A', padding: 12, cornerRadius: 10 },
        },
      },
    });
  }

  const BUILDERS = { spark: buildSpark, line: buildLine, area: buildLine, bar: buildBar, doughnut: buildDoughnut };

  function destroyAll() {
    registry.forEach(r => { try { r.chart.destroy(); } catch (e) {} });
    registry.length = 0;
  }

  window.initCharts = function () {
    if (!window.Chart) return;
    destroyAll();
    document.querySelectorAll('canvas[data-chart]').forEach(canvas => {
      const type = canvas.dataset.chart;
      const builder = BUILDERS[type];
      if (builder) registry.push({ canvas, chart: builder(canvas) });
    });
  };

  window.refreshCharts = function () {
    // Re-render to pick up theme colors
    window.initCharts();
  };
})();
