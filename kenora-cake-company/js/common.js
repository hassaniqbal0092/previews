/*
 * Preview site — shared runtime
 * Reads SITE_CONFIG (js/config.js) and injects header, footer, sticky
 * mobile call bar, and applies brand colors/fonts as CSS custom
 * properties. Every page includes this after config.js.
 */

(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;

  // -------------------------------------------------------------------
  // Inline icon set (stroke-based, currentColor) — no external requests
  // -------------------------------------------------------------------
  const ICONS = {
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" stroke-linejoin="round"/>',
    drain: '<circle cx="12" cy="12" r="9"/><path d="M12 6v3M12 15v3M6 12h3M15 12h3M8.5 8.5l2 2M15.5 15.5l-2-2M15.5 8.5l-2 2M8.5 15.5l2-2"/>',
    flame: '<path d="M12 22c4.4 0 7-2.8 7-6.8 0-3.3-2-5.3-3.3-7.6C14.6 5.8 14 4 14 2c-2.5 1.6-5 4.6-5 8-1.6-.6-2-2.4-2-3.6C5.3 8 5 10.3 5 12c0 5.5 3 10 7 10Z"/>',
    pipe: '<rect x="3" y="9" width="18" height="6" rx="1"/><path d="M7 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M7 15v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3"/>',
    faucet: '<path d="M6 10V6a2 2 0 0 1 2-2h8"/><path d="M16 4v6M12 10h6a2 2 0 0 1 2 2v1"/><path d="M12 10v4"/><path d="M9 18a3 3 0 0 0 6 0v-4H9v4Z"/>',
    pump: '<rect x="6" y="4" width="12" height="14" rx="2"/><path d="M9 8h6M9 12h6M12 18v3M9 21h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.6-3h4.8L16 7"/><circle cx="12" cy="13.5" r="3.5"/>',
    shield: '<path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z"/>',
    gas: '<path d="M6 20h12M8 20V10a4 4 0 0 1 4-4 4 4 0 0 1 4 4v10"/><path d="M9 10h6"/>',
    phone: '<path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.9 21 3 13.1 3 3.5a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1c0 1.3.2 2.5.56 3.6a1 1 0 0 1-.25 1L6.6 10.8Z"/>',
    whatsapp: '<path d="M20.5 3.5a10 10 0 0 0-16.9 9.9L2 21l7.8-1.6A10 10 0 1 0 20.5 3.5Z"/><path d="M8.5 8.4c.2-.5.5-.5.7-.5h.5c.2 0 .4 0 .6.4.2.5.7 1.6.7 1.8s.1.3 0 .5c-.1.2-.2.3-.4.5-.2.2-.4.4-.2.7.2.4 1 1.5 2.1 2.4 1.4 1.2 1.9 1.2 2.2 1.1.3-.1.9-.7 1.1-1 .2-.3.4-.2.7-.1.3.1 1.7.8 2 1 .3.1.5.2.6.3.1.2.1 1-.3 1.5-.4.6-1.6 1.1-2.4 1.1-.7 0-2.3-.2-4.5-1.9-2.6-2-4.1-4.4-4.3-4.7-.2-.3-1.2-1.7-1.2-3.2 0-1.5.8-2.2 1.1-2.5Z" fill="currentColor" stroke="none"/>',
    text: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    circleCheck: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    alert: '<path d="M12 9v4M12 16.5h.01"/><path d="M10.3 3.9 2.5 17a1.5 1.5 0 0 0 1.3 2.3h16.4a1.5 1.5 0 0 0 1.3-2.3L13.7 3.9a1.5 1.5 0 0 0-2.6 0Z"/>',
    mapPin: '<path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    star: '<path d="m12 3 2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17.3 6.4 20.1l1.4-6.3L3 9.5l6.4-.6L12 3Z"/>',
    facebook: '<path d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2a1 1 0 0 1 1-1Z" fill="currentColor" stroke="none"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/>',
    google: '<path d="M21 12.2c0-.7-.06-1.4-.18-2H12v3.8h5a4.3 4.3 0 0 1-1.9 2.9v2.3h3A9 9 0 0 0 21 12.2Z" fill="currentColor" stroke="none"/><path d="M12 21a8.8 8.8 0 0 0 6.1-2.2l-3-2.3a5.5 5.5 0 0 1-8.1-2.9H3.9v2.4A9 9 0 0 0 12 21Z" fill="currentColor" stroke="none"/><path d="M6.9 13.6a5.4 5.4 0 0 1 0-3.4V7.8H3.9a9 9 0 0 0 0 8.2l3-2.4Z" fill="currentColor" stroke="none"/><path d="M12 6.6c1.3 0 2.5.45 3.4 1.3l2.6-2.6A9 9 0 0 0 3.9 7.8l3 2.4A5.4 5.4 0 0 1 12 6.6Z" fill="currentColor" stroke="none"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    cake: '<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M5 16c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0"/><path d="M12 12V9M12 6.5c.8-.6 1-1.4.6-2.5-.9.4-1.4 1.2-.6 2.5Z"/>',
    cupcake: '<path d="M6 13h12l-1.6 8H7.6L6 13Z"/><path d="M5 13a3 3 0 0 1 2-5.6A5 5 0 0 1 17 7.4 3 3 0 0 1 19 13"/><path d="M10 13l.6 8M14 13l-.6 8"/>',
    bread: '<path d="M5 11a4 4 0 0 1 2-7.5h10A4 4 0 0 1 19 11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8Z"/><path d="M5 13h14"/>',
    croissant: '<path d="M4 15c0-5 3.6-9 8-9s8 4 8 9c-1.5 1.2-3 1.5-4.5 1L12 12l-3.5 4c-1.5.5-3 .2-4.5-1Z"/><path d="M9 7.5 10.5 12M15 7.5 13.5 12"/>',
    cookie: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><circle cx="10" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/>',
    donut: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M7 8.5l1 .5M16 7.5l-.5 1M17 14l-1-.3M8.5 16.5l.6-.8"/>',
    coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6.8-.6 1.7 0 2.5M12 2.5c-.6.8-.6 1.7 0 2.5"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8C10 4 6.5 4.5 7.5 7c.4 1 2.5 1 4.5 1ZM12 8c2-4 5.5-3.5 4.5-1-.4 1-2.5 1-4.5 1Z"/>',
    tooth: '<path d="M7.5 3C5 3 3.5 5 3.5 7.5c0 2 .9 3.3 1.5 5 .7 2 .8 4 1.2 6 .3 1.5 1 2.5 2 2.5 1.3 0 1.6-1.6 1.9-3.2.3-1.4.6-2.8 1.9-2.8s1.6 1.4 1.9 2.8c.3 1.6.6 3.2 1.9 3.2 1 0 1.7-1 2-2.5.4-2 .5-4 1.2-6 .6-1.7 1.5-3 1.5-5C20.5 5 19 3 16.5 3c-1.8 0-2.8 1-4.5 1S9.3 3 7.5 3Z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2M9 9.5h.01M15 9.5h.01"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5 11v9h14v-9M10 20v-5h4v5"/>',
    badge: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    wrenchShield: '<path d="M12 2 4 5.5v6c0 5.2 3.4 9 8 10.5 4.6-1.5 8-5.3 8-10.5v-6L12 2Z" fill="var(--ink,#1B1D1F)"/><path d="M9.3 9.3a2.6 2.6 0 0 1 3.4-3.4l-1.6 1.6 1 1 1.6-1.6a2.6 2.6 0 0 1-3.4 3.4L7 13.6l1.4 1.4 3.3-3.3" stroke="var(--safety,#F2A71B)" stroke-width="1.4" fill="none"/>',
  };

  function icon(name, cls) {
    return `<svg class="${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${ICONS[name] || ""}</svg>`;
  }
  window.icon = icon;

  // -------------------------------------------------------------------
  // Apply brand colors/fonts from config as CSS custom properties
  // -------------------------------------------------------------------
  function applyBrand() {
    const root = document.documentElement.style;
    const c = CFG.brand.colors;
    root.setProperty("--ink", c.ink);
    root.setProperty("--ink-soft", c.inkSoft);
    root.setProperty("--surface", c.surface);
    root.setProperty("--surface-alt", c.surfaceAlt);
    root.setProperty("--card", c.card);
    root.setProperty("--accent", c.accent);
    root.setProperty("--accent-dark", c.accentDark);
    root.setProperty("--safety", c.safety);
    root.setProperty("--steel", c.steel);
    root.setProperty("--success", c.success);
    root.setProperty("--whatsapp", c.whatsapp);
    root.setProperty("--danger", c.danger);
    root.setProperty("--border", c.border);
    root.setProperty("--font-head", CFG.brand.fontHeading);
    root.setProperty("--font-body", CFG.brand.fontBody);
  }

  // -------------------------------------------------------------------
  // Header
  // -------------------------------------------------------------------
  const NAV_LINKS = [
    { href: "index.html", label: "Home" },
    { href: "services.html", label: "Cakes &amp; Treats" },
    { href: "service-area.html", label: "How to Order" },
    { href: "reviews.html", label: "Reviews" },
    { href: "contact.html", label: "Contact" },
  ];

  function currentPage() {
    const p = location.pathname.split("/").pop() || "index.html";
    return p;
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const cur = currentPage();
    const links = NAV_LINKS.map(
      (l) =>
        `<li><a class="nav-link${l.href === cur ? " current" : ""}" href="${l.href}">${l.label}</a></li>`
    ).join("");

    mount.innerHTML = `
      <div class="preview-banner" role="note">
        <div class="container">
          <strong>Preview only.</strong> This is a sample website made by Hassan Iqbal for ${CFG.business.name}. It is not their official website.
        </div>
      </div>
      <div class="emergency-topbar">
        <div class="container">
          <span class="badge-live"><span class="dot"></span> ${CFG.ui.topbar}</span>
          <a class="top-call" href="${CFG.contact.phoneHref}">${icon(CFG.ui.callIcon || "phone", "icon-inline")} ${CFG.contact.phoneDisplay}</a>
        </div>
      </div>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo">
            ${icon(CFG.ui.logoIcon || "wrenchShield")}
            <span class="logo-text">${CFG.business.shortName}<strong>${CFG.business.tagline}</strong></span>
          </a>
          <nav class="main-nav" id="main-nav" aria-label="Primary">
            <button class="nav-close" id="nav-close" aria-label="Close menu">${icon("close")}</button>
            <ul>${links}</ul>
            <div class="nav-cta">
              <a class="btn btn-emergency btn-block" href="${CFG.contact.phoneHref}">${icon(CFG.ui.callIcon || "phone")} ${CFG.ui.callWord || "Call"} ${CFG.contact.phoneDisplay}</a>
              <a class="btn ${CFG.ui.msgBtnClass} btn-block" href="${CFG.ui.msgHref}" target="_blank" rel="noopener">${icon(CFG.ui.msgIcon)} ${CFG.ui.msgLabel}</a>
            </div>
          </nav>
          <div class="header-actions">
            <a class="btn btn-call btn-sm" href="${CFG.contact.phoneHref}">${icon(CFG.ui.callIcon || "phone")} ${CFG.ui.callNow || "Call Now"}</a>
            <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">${icon("menu")}</button>
          </div>
        </div>
      </header>
      <div class="nav-scrim" id="nav-scrim"></div>
      <div class="hazard-stripe thin"></div>
    `;

    const nav = document.getElementById("main-nav");
    const toggle = document.getElementById("nav-toggle");
    const close = document.getElementById("nav-close");
    const scrim = document.getElementById("nav-scrim");
    function open() {
      nav.classList.add("open");
      scrim.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
    }
    function shut() {
      nav.classList.remove("open");
      scrim.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", open);
    close.addEventListener("click", shut);
    scrim.addEventListener("click", shut);
    nav.querySelectorAll("a.nav-link").forEach((a) => a.addEventListener("click", shut));
  }

  // -------------------------------------------------------------------
  // Sticky mobile bar
  // -------------------------------------------------------------------
  function renderStickyCta() {
    const mount = document.getElementById("sticky-cta");
    if (!mount) return;
    mount.innerHTML = `
      <div class="sticky-cta">
        <a class="sc-call" href="${CFG.contact.phoneHref}">${icon(CFG.ui.callIcon || "phone")} ${CFG.ui.callShort || "Call"}</a>
        <a class="sc-text" href="${CFG.ui.msgHref}" target="_blank" rel="noopener">${icon(CFG.ui.msgIcon)} ${CFG.ui.msgShort}</a>
        <a class="sc-book" href="contact.html">${icon("mapPin")} Contact</a>
      </div>
    `;
  }

  // -------------------------------------------------------------------
  // Footer
  // -------------------------------------------------------------------
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const areaList = CFG.serviceArea.towns
      .slice(0, 8)
      .map((t) => `<li>${t.name}</li>`)
      .join("");
    const hoursList = CFG.hours.regular
      .map((h) => `<li>${h.days}: ${h.time}</li>`)
      .join("");
    const quickLinks = NAV_LINKS.slice(1)
      .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
      .join("");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-col footer-brand">
            <div class="brand-logo">${icon(CFG.ui.logoIcon || "wrenchShield")} <span>${CFG.business.name}</span></div>
            <p>${CFG.business.description}</p>
            <p style="margin-top:10px;font-size:0.82rem;">${CFG.business.licenseNumber}<br>${CFG.business.insuranceNote}</p>
            <div class="footer-social">
              <a href="${CFG.social.google}" target="_blank" rel="noopener" aria-label="Google reviews">${icon("google")}</a>
              <a href="${CFG.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>${quickLinks}</ul>
          </div>
          <div class="footer-col">
            <h4>Hours</h4>
            <ul>${hoursList}</ul>
            <p style="margin-top:8px;">${CFG.hours.emergencyNote}</p>
          </div>
          <div class="footer-col">
            <h4>Contact &amp; Service Area</h4>
            <ul>
              <li><a href="${CFG.contact.phoneHref}">${CFG.contact.phoneDisplay}</a></li>
              <li><a href="${CFG.ui.msgHref}" target="_blank" rel="noopener">${CFG.ui.msgLabel}</a></li>
              <li>${CFG.ui.addressLine}</li>
            </ul>
            <p style="margin-top:8px;font-size:0.8rem;">Serving: ${CFG.serviceArea.towns.map((t) => t.name).join(", ")}</p>
          </div>
        </div>
        <div class="hazard-stripe thin"></div>
        <div class="container footer-bottom">
          <span>${CFG.business.name} · ${CFG.ui.addressLine}</span>
          <span>Preview website by Hassan Iqbal. Not the official site of ${CFG.business.name}.</span>
        </div>
      </footer>
    `;
  }

  // -------------------------------------------------------------------
  // FAQ accordion (used on faq.html, reusable anywhere .faq-item exists)
  // -------------------------------------------------------------------
  function wireAccordions() {
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".faq-item").classList.toggle("open");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBrand();
    renderHeader();
    renderFooter();
    renderStickyCta();
    wireAccordions();
  });

  window.IRONCLAD = { icon, wireAccordions };
})();
