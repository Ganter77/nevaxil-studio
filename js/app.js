
(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const config = window.PIXELCRAFT_CONFIG || {};
  const translations = window.PIXELCRAFT_TRANSLATIONS || {};
  const drawer = $(".site-drawer");
  const backdrop = $(".drawer-backdrop");
  const trigger = $(".menu-trigger");
  const closeButton = $(".drawer-close");
  let currentLang = localStorage.getItem("pc-language") === "ar" ? "ar" : "en";
  let previousFocus = null;

  function applyTranslations(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => {
      const value = dict[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });
    $$("[data-i18n-html]").forEach(el => {
      const value = dict[el.dataset.i18nHtml];
      if (typeof value === "string") el.innerHTML = value;
    });
    $$(".language-button").forEach(button => {
      button.textContent = lang === "en" ? "عربي" : "English";
    });
    $$("[data-language-label]").forEach(el => {
      el.textContent = lang === "en" ? "English / العربية" : "العربية / English";
    });
    $$("[data-current-year]").forEach(el => el.textContent = new Date().getFullYear());
    const page = document.documentElement.dataset.page;
    const titles = {
      en: {home:"Nevaxil — Independent Digital Studio",services:"Services — Nevaxil Studio",process:"Our Process — Nevaxil Studio",about:"About — Nevaxil Studio"},
      ar: {home:"Nevaxil — استوديو رقمي مستقل",services:"الخدمات — Nevaxil",process:"منهجيتنا — Nevaxil",about:"من نحن — Nevaxil"}
    };
    document.title = (titles[lang] && titles[lang][page]) || titles.en.home;
    document.querySelectorAll("[data-nav]").forEach(link => {
      if (link.dataset.nav === page) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
    document.querySelectorAll("[data-email-link]").forEach(link => {
      const email = config.email || "feroun39@gmail.com";
      link.href = `mailto:${email}`;
      link.textContent = email + (link.closest(".contact-direct") ? " ↗" : "");
    });
    const whatsappNumber = String(config.whatsapp || "").replace(/[^0-9]/g, "");
    const whatsappLink = document.querySelector("[data-whatsapp-link]");
    if (whatsappLink && /^\d{8,15}$/.test(whatsappNumber)) {
      whatsappLink.href = `https://wa.me/${whatsappNumber}`;
      whatsappLink.hidden = false;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
    } else if (whatsappLink) {
      whatsappLink.hidden = true;
    }
    document.querySelectorAll("[data-social]").forEach(link => {
      const url = config.social && config.social[link.dataset.social];
      if (url && /^https:\/\//i.test(url)) { link.href = url; link.hidden = false; link.target="_blank"; link.rel="noopener noreferrer"; }
      else link.hidden = true;
    });
    currentLang = lang;
    localStorage.setItem("pc-language", lang);
  }

  function openDrawer() {
    if (!drawer) return;
    previousFocus = document.activeElement;
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden","false");
    trigger?.setAttribute("aria-expanded","true");
    document.body.style.overflow = "hidden";
    closeButton?.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden","true");
    trigger?.setAttribute("aria-expanded","false");
    document.body.style.overflow = "";
    previousFocus?.focus?.();
  }
  trigger?.addEventListener("click", openDrawer);
  closeButton?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  drawer?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.body.classList.contains("drawer-open")) closeDrawer();
    if (event.key === "Tab" && document.body.classList.contains("drawer-open")) {
      const focusable = $$('a[href],button:not([disabled])', drawer).filter(el => !el.hidden);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length-1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  $$("[data-language-toggle]").forEach(button => button.addEventListener("click", () => applyTranslations(currentLang === "en" ? "ar" : "en")));

  $$("[data-filter]").forEach(button => button.addEventListener("click", () => {
    $$("[data-filter]").forEach(item => item.classList.toggle("is-active", item === button));
    const selected = button.dataset.filter;
    $$("[data-category]").forEach(card => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  }));

  const form = $("#projectForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const brief = String(data.get("brief") || "").trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || !brief) return;
    const subject = encodeURIComponent(`Project enquiry — ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${brief}`);
    const status = $("#formStatus");
    status.textContent = (translations[currentLang] || translations.en)[ "formSuccess" ];
    window.location.href = `mailto:${config.email || "feroun39@gmail.com"}?subject=${subject}&body=${body}`;
  });

  const header = $(".site-header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  applyTranslations(currentLang);
})();
