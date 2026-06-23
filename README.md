# 📶 Hotspot Billing System — Frontend

A production-ready frontend for a **Hotspot Billing & ISP Management System** — an enterprise-grade admin panel inspired by MikroTik Hotspot Manager, Radius Manager, and UniFi Controller. Built for ISPs, cyber cafés, hotels, campuses, and public WiFi providers.

No backend required — ready for integration with **PHP/MySQL** and the **MikroTik API**.

## ✨ Features

- **13 pages** — Dashboard, Online Users, Active Sessions, Packages, Users, Devices, Vouchers, Transactions, M-Pesa Integration, Routers, Reports, Admins, Settings
- **Dark mode** with persistence (localStorage)
- **Reusable components** — sidebar, navbar, and footer rendered from a single `NAV_CONFIG`
- **Charts** — area, bar, doughnut, and sparklines via Chart.js
- **Interactive data tables** — search, sort, pagination, CSV/PDF export
- **UX** — toast notifications, loading skeletons, glassmorphism, tooltips, dropdowns, custom scrollbars, collapsible sidebar, mobile drawer, fully responsive
- **Sample data** throughout

## 🧱 Tech Stack

HTML5 · CSS3 · Bootstrap 5 · JavaScript (ES6) · Chart.js · Bootstrap Icons

## 📁 Structure

```
hotspot-billing/
├── index.html              # Dashboard
├── pages/                  # 12 sub-pages
├── assets/
│   ├── css/                # style.css, dark-mode.css, responsive.css
│   ├── js/                 # app.js, charts.js, sidebar.js, notifications.js
│   └── images/
└── components/             # sidebar.html, navbar.html, footer.html
```

## 🚀 Getting Started

The app is fully static. Serve it over HTTP (component loading and assets work best over a server):

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Then open <http://localhost:8080/index.html>.

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--primary` | `#10B981` |
| `--secondary` | `#3B82F6` |
| `--purple` | `#8B5CF6` |
| `--orange` | `#F59E0B` |
| `--pink` | `#EC4899` |
| `--dark` | `#0F172A` |
| `--light` | `#F8FAFC` |
| `--border` | `#E5E7EB` |

## 🔌 Integration Notes

- The reusable `components/*.html` map cleanly to PHP `include` directives.
- Replace the client-side sample data with API calls to your PHP/MySQL backend.
- Wire the M-Pesa card and Settings → M-Pesa API tab to the Safaricom Daraja API.
- Connect Routers, Online Users, and Active Sessions to the MikroTik API for live data.

## 📦 Dependencies

Loaded via CDN (Bootstrap 5.3, Chart.js 4.4, Bootstrap Icons 1.11, Inter font). Vendor them locally for offline/air-gapped deployments.
