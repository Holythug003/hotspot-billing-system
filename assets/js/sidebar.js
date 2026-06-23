/* ============================================================
   Sidebar behaviour — drawer close, resize handling
   (sidebar markup is rendered by app.js buildSidebar)
   ============================================================ */

(function () {
  // Close mobile drawer when a nav link is tapped
  document.addEventListener('click', e => {
    const link = e.target.closest('.nav-link-item');
    if (link && window.innerWidth <= 991) {
      document.body.classList.remove('sidebar-open');
      document.querySelector('.sidebar-backdrop')?.classList.remove('show');
    }
  });

  // Reset drawer state on resize to desktop
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 991) {
        document.body.classList.remove('sidebar-open');
        document.querySelector('.sidebar-backdrop')?.classList.remove('show');
      }
    }, 120);
  });
})();
