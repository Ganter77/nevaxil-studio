(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const config = window.PIXELCRAFT_CONFIG || {};
  const translations = window.PIXELCRAFT_TRANSLATIONS || {};
  const drawer = $(".site-drawer");
  const backdrop = $(".drawer-backdrop");
  const trigger = $(".menu-trigger");
  const closeButton = $(".drawer-close");
  let currentLang = localStorage.getItem("pc-language") === "ar" ? "ar" : "en";
  let previousFocus = null;

  const pageMeta = {
    en: {
      home: { title: "Nevaxil — Independent Digital Studio", description: "Nevaxil is an independent digital studio creating responsive websites and digital experiences through clear design, development and practical support." },
      services: { title: "Services — Nevaxil Studio", description: "Explore Nevaxil's website design, web development, e-commerce and website care services, shaped around clear goals and practical digital experiences." },
      process: { title: "Our Process — Nevaxil Studio", description: "See how Nevaxil guides digital projects from the first conversation through planning, design, development, testing and a clear final handover." },
      about: { title: "About — Nevaxil Studio", description: "Learn about Nevaxil, an independent digital studio shaped by clear thinking, honest collaboration and practical, purposeful digital work for businesses." }
    },
    ar: {
      home: { title: "Nevaxil — استوديو رقمي مستقل", description: "نيفكسيل استوديو رقمي مستقل يصمم ويطوّر مواقع وتجارب رقمية واضحة ومتجاوبة، ويجمع بين التصميم والتطوير العملي وتجربة استخدام سهلة للشركات والأعمال." },
      services: { title: "الخدمات — Nevaxil", description: "اكتشف خدمات نيفكسيل في تصميم المواقع وتطويرها والتجارة الإلكترونية والعناية بالمواقع، مع توضيح ما تتضمنه كل خدمة وكيف تبدأ من أهداف المشروع." },
      process: { title: "منهجيتنا — Nevaxil", description: "تعرّف على مراحل العمل في نيفكسيل، من المحادثة الأولى وفهم الأهداف إلى تخطيط الصفحات والتصميم والتطوير والاختبار وتسليم الموقع، مع توضيح مخرجات كل مرحلة." },
      about: { title: "من نحن — Nevaxil", description: "تعرّف على نيفكسيل، استوديو رقمي مستقل يقوم على التفكير الواضح والتعاون الصادق والتنفيذ العملي، مع نبذة عن مبادئ الاستوديو وطريقة العمل في المشاريع." }
    }
  };

  function applyTranslations(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";

    $$('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });
    $$('[data-i18n-html]').forEach(el => {
      const value = dict[el.dataset.i18nHtml];
      if (typeof value === "string") el.innerHTML = value;
    });
    $$('[data-i18n-placeholder]').forEach(el => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (typeof value === "string") el.placeholder = value;
    });
    if (trigger) trigger.setAttribute("aria-label", lang === "en" ? "Open navigation menu" : "فتح قائمة التنقل");
    if (closeButton) closeButton.setAttribute("aria-label", lang === "en" ? "Close navigation" : "إغلاق القائمة");
    if (drawer) drawer.setAttribute("aria-label", lang === "en" ? "Site navigation" : "قائمة الموقع");
    const drawerNav = $('.drawer-nav');
    if (drawerNav) drawerNav.setAttribute("aria-label", lang === "en" ? "Mobile navigation" : "التنقل في الموقع");
    $$('.language-button').forEach(button => {
      button.textContent = lang === "en" ? "عربي" : "English";
      button.setAttribute("aria-label", lang === "en" ? "Switch to Arabic" : "Switch to English");
    });
    $$('[data-current-year]').forEach(el => el.textContent = new Date().getFullYear());

    const page = document.documentElement.dataset.page || "home";
    const meta = (pageMeta[lang] || pageMeta.en)[page] || pageMeta.en.home;
    document.title = meta.title;
    const description = $('meta[name="description"]');
    const ogTitle = $('meta[property="og:title"]');
    const ogDescription = $('meta[property="og:description"]');
    if (description) description.content = meta.description;
    if (ogTitle) ogTitle.content = meta.title;
    if (ogDescription) ogDescription.content = meta.description;

    $$('[data-nav]').forEach(link => {
      if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    $$('[data-email-link]').forEach(link => {
      const email = config.email || "feroun39@gmail.com";
      link.href = `mailto:${email}`;
      link.textContent = email + (link.closest(".contact-direct") ? " ↗" : "");
    });

    const whatsappNumber = String(config.whatsapp || "").replace(/[^0-9]/g, "");
    const whatsappLink = $('[data-whatsapp-link]');
    if (whatsappLink && /^\d{8,15}$/.test(whatsappNumber)) {
      whatsappLink.href = `https://wa.me/${whatsappNumber}`;
      whatsappLink.hidden = false;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
    } else if (whatsappLink) whatsappLink.hidden = true;

    $$('[data-social]').forEach(link => {
      const url = config.social && config.social[link.dataset.social];
      if (url && /^https:\/\//i.test(url)) {
        link.href = url;
        link.hidden = false;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else link.hidden = true;
    });
    currentLang = lang;
    localStorage.setItem("pc-language", lang);
  }

  function openDrawer() {
    if (!drawer) return;
    previousFocus = document.activeElement;
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    trigger?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeButton?.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
    trigger?.setAttribute("aria-expanded", "false");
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
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  $$('[data-language-toggle]').forEach(button => button.addEventListener("click", () => {
    applyTranslations(currentLang === "en" ? "ar" : "en");
  }));

  const form = $("#projectForm");
  const status = $("#formStatus");

  const clearFormStatus = () => {
    if (!status) return;
    status.textContent = "";
    status.classList.remove("is-success", "is-error");
  };

  form?.addEventListener("input", clearFormStatus);
  form?.addEventListener("change", clearFormStatus);

  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const honeypot = data.get("bot-field");
    if (String(honeypot || "").trim()) return;

    const dict = translations[currentLang] || translations.en;
    const email = config.email || "feroun39@gmail.com";
    const studioName = config.studioName || "Nevaxil";
    const isArabic = currentLang === "ar";

    const subject = isArabic
      ? `استفسار مشروع - ${studioName}`
      : `Project enquiry - ${studioName}`;

    const body = isArabic
      ? [
          `الاسم: ${data.get("name") || ""}`,
          `البريد الإلكتروني: ${data.get("email") || ""}`,
          `الخدمة المطلوبة: ${data.get("service") || ""}`,
          "",
          "تفاصيل المشروع:",
          data.get("brief") || ""
        ].join("\n")
      : [
          `Name: ${data.get("name") || ""}`,
          `Email: ${data.get("email") || ""}`,
          `Service: ${data.get("service") || ""}`,
          "",
          "Project details:",
          data.get("brief") || ""
        ].join("\n");

    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    form.reset();

    if (status) {
      status.textContent = dict.formSuccess || "Your email app should open now. Send the message to complete your enquiry.";
      status.classList.remove("is-error");
      status.classList.add("is-success");
    }
  });


  const header = $(".site-header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  applyTranslations(currentLang);
})();
