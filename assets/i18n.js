(function () {
  "use strict";

  var STORAGE_KEY = "lang";

  var TRANSLATIONS = {
    en: {
      skipToContent: "Skip to content",
      navAria: "Primary navigation",
      navProjects: "Projects",
      navProfile: "Profile",
      navPrivacy: "Privacy",
      navSupport: "Support",
      langToggle: "Español",
      langToggleAria: "Switch language to Spanish",
      footerAria: "Footer links",
      footerNote: "© 2026 Rodolfo Morelos · No cookies or trackers.",
      backHome: "← Back to Home",
      qccPrivacyLink: "Privacy Policy",
      qccSupportLink: "Support",

      titleHome: "Rodolfo Morelos — Software Engineer & Indie Web Tools",
      heroEyebrow: "Volume 01",
      heroRole:
        "Software Engineer · Tier 3 Technical Support & Indie Web Tools",
      heroIntro:
        "7 years building and supporting software with .NET, C#, and SQL Server. I create fast browser utilities and practical AI-assisted workflows. Bilingual in English and Spanish.",
      badgeBilingual: "Bilingual EN/ES",
      badgeRemote: "Remote",
      badgeOpenSource: "Open Source",

      ch01Label: "Ch. 01",
      qccIconAlt: "Quick Currency Converter icon",
      qccBadgeChrome: "Chrome Extension (Manifest V3)",
      qccStatus: "In review on Chrome Web Store",
      qccDescription:
        "Highlight or hover over a price on any webpage to convert it instantly to your chosen currency.",
      qccFeat1: "Chrome Manifest V3 extension",
      qccFeat2: "Instant conversion on hover or text selection",
      qccFeat3: "24-hour exchange-rate cache with offline fallback",
      qccFeat4: "English and Spanish support via chrome.i18n",
      qccFeat5: "748 unit tests and 35 end-to-end tests",
      qccHowHeading: "How it works",
      qccStep1: "Highlight a price or amount on any webpage.",
      qccStep2: "The extension detects the currency and converts it.",
      qccStep3: "See the result in your chosen currency.",
      qccGithubLink: "View on GitHub",
      qccScreenshotAlt:
        "Quick Currency Converter extension showing an inline price conversion popup on a webpage",
      demoTitle: "Interactive preview",
      demoPriceLabel: "Sample price",
      demoTargetLabel: "Convert to",
      demoResultLabel: "Result",
      demoNote: "Example rates for this demo, not live rates.",

      ch02Label: "Ch. 02",
      amceBadgeCaseStudy: "Case Study",
      amceIntro:
        "A self-managing cloud server architecture built to eliminate idle compute costs while supporting cross-platform play and automated operations.",
      amcePoint1:
        "Stateless cloud architecture on an Azure VM (Ubuntu) with Azure Files.",
      amcePoint2: "Java/Bedrock cross-play with GeyserMC and Floodgate.",
      amcePoint3:
        "Automatic shutdown and start with Python (mcstatus), Azure Logic Apps, and the Discord API.",
      amcePoint4:
        "Automation agent in Node.js/Python using GPT-4o and ChromaDB.",

      ch03Label: "Ch. 03",
      upNextHeading: "Up Next",
      upNextStatusDesign: "In design",
      upNextItem1Title: "Personal Finance Dashboard",
      upNextItem1Body:
        "A clean, local-first web tool for tracking budgets, expenses, and recurring bills.",
      upNextStatusQueued: "Queued",
      upNextItem2Title: "WhatsApp Seller Catalog",
      upNextItem2Body:
        "A lightweight storefront builder for small sellers sharing product lists over WhatsApp.",
      upNextCta: "Suggest an idea on GitHub",

      ch04Label: "Ch. 04",
      ch04Title: "Character Profile — Experience & Stack",
      expHeading: "Experience",
      exp1Role: "Technical Support Engineer, PaaS (Tier 3)",
      exp1Meta: "Global B2B SaaS Platform · 2022–Present",
      exp1Bullet1: "2,700+ support tickets resolved.",
      exp1Bullet2: "3.9/4 customer satisfaction (15 of 16 top scores).",
      exp1Bullet3:
        "463 Azure DevOps work items, including 148 defects and bugs documented for engineering.",
      exp1Bullet4:
        "AI-assisted troubleshooting guides and Claude Code workflows that reduced team resolution time by 15%.",
      exp2Role: "Backend Developer",
      exp2Meta: "Oil & Gas Financial Systems · 2019–2021",
      exp2Bullet1:
        "Optimized SQL Server queries and EPPlus Excel exports, cutting report generation from hours to seconds.",
      exp3Role: "Fullstack Developer",
      exp3Meta: "Real Estate Web Platform · 2018",
      exp3Bullet1:
        "Rental-request workflows and a landing page with .NET MVC, SQL Server, HTML, CSS, and JavaScript.",
      eduHeading: "Education",
      eduDegree: "B.S. in Software Engineering",
      stackHeading: "Stack & Stats",
      stackSupportHeading: "Support & APIs",
      stackSupportItems:
        "Tier 2/3 Support · Root Cause Analysis · REST APIs · Postman · Swagger · Azure DevOps",
      stackBackendHeading: "Backend & Data",
      stackWebHeading: "Web & Cloud",
      stackWebItems:
        "JavaScript · HTML · CSS · Chrome Extensions (Manifest V3) · Azure · Linux · Python · Node.js · Playwright · GitHub Actions",
      stackAiHeading: "AI Workflows",
      stackAiItems:
        "Cursor · Claude Code · Personal projects: custom agents and automations with Grok Bot",
      offClockHeading: "Off the Clock",
      offClockBody: "Anime & manga, Fatal Fury, and Riftbound.",
      kofiHeading: "Connect & Support",
      kofiBody:
        "All tools here are free and open source. If one saves you time, you can support future releases on Ko-fi.",

      titlePrivacy:
        "Privacy Policy — Quick Currency Converter | Rodolfo Morelos",
      privacyHeading: "Privacy Policy — Quick Currency Converter",
      privacyUpdated: "Last updated: December 25, 2026",
      privacyDataHeading: "Data Collection",
      privacyDataBody:
        "Quick Currency Converter does not collect, sell, or share personal data. There is no analytics, telemetry, advertising, or tracking.",
      privacyStorageHeading: "Stored Data",
      privacySettingsLabel: "Settings:",
      privacySettingsBefore:
        "Your source and target currency (two 3-letter currency codes) are stored in",
      privacyCacheLabel: "Exchange-rate cache:",
      privacyCacheBefore: "Cached exchange rates are stored locally in",
      privacyCacheAfter:
        "(not synced). They are refreshed when the rate provider says the next update is due (capped at 48 hours, 24-hour fallback).",
      privacyNetworkHeading: "External Network Requests",
      privacyNetworkBefore: "The only external network call is",
      privacyNetworkAfter:
        "from the background service worker, sending only the 3-letter base currency code. Selected text, page URL, cookies, and personal identifiers are not sent. The provider may still receive standard request metadata such as IP address and User-Agent.",
      privacyProviderTermsBefore: "The",
      privacyProviderTermsLink: "ExchangeRate-API terms",
      privacyProviderTermsAfter: "apply to that exchange-rate request.",
      privacyLocalHeading: "Local Processing & Scripts",
      privacyLocalItem1:
        "Selected page text is processed locally in the page and is not uploaded.",
      privacyLocalItem2: "No remote scripts are loaded or executed.",
      privacyContactHeading: "Contact",
      privacyContactBefore:
        "For questions about this privacy policy, open an issue on",
      privacyContactLink: "GitHub Issues",

      titleSupport: "Support — Quick Currency Converter | Rodolfo Morelos",
      supportHeading: "Support",
      supportIntro:
        "For bugs, questions, and feature requests for Quick Currency Converter, please use GitHub Issues.",
      supportIssuesHeading: "GitHub Issues",
      supportIssuesBody:
        "Report bugs, ask questions, or suggest new features on the Quick Currency Converter issues tracker.",
      supportIssuesCta: "Open GitHub Issues",
      supportBugHeading: "Bug-Report Guidance",
      supportBugIntro: "When reporting a bug, please include:",
      supportBugItem1: "Your browser and extension version.",
      supportBugItem2: "The steps to reproduce the issue.",
      supportBugItem3: "An example page or currency amount."
    },
    es: {
      skipToContent: "Ir al contenido",
      navAria: "Navegación principal",
      navProjects: "Proyectos",
      navProfile: "Perfil",
      navPrivacy: "Privacidad",
      navSupport: "Soporte",
      langToggle: "English",
      langToggleAria: "Cambiar el idioma a inglés",
      footerAria: "Enlaces del pie de página",
      footerNote: "© 2026 Rodolfo Morelos · Sin cookies ni rastreadores.",
      backHome: "← Volver al inicio",
      qccPrivacyLink: "Política de privacidad",
      qccSupportLink: "Soporte",

      titleHome:
        "Rodolfo Morelos — Ingeniero de Software y Herramientas Web",
      heroEyebrow: "Volumen 01",
      heroRole:
        "Ingeniero de Software · Soporte Técnico Tier 3 y herramientas web independientes",
      heroIntro:
        "7 años creando y dando soporte a software con .NET, C# y SQL Server. Desarrollo utilidades rápidas para el navegador y flujos prácticos asistidos por IA. Bilingüe en inglés y español.",
      badgeBilingual: "Bilingüe EN/ES",
      badgeRemote: "Remoto",
      badgeOpenSource: "Código abierto",

      ch01Label: "Cap. 01",
      qccIconAlt: "Ícono de Quick Currency Converter",
      qccBadgeChrome: "Extensión de Chrome (Manifest V3)",
      qccStatus: "En revisión en Chrome Web Store",
      qccDescription:
        "Resalta o pasa el cursor sobre un precio en cualquier página web para convertirlo al instante a tu moneda elegida.",
      qccFeat1: "Extensión de Chrome con Manifest V3",
      qccFeat2: "Conversión instantánea al pasar el cursor o seleccionar texto",
      qccFeat3: "Caché de tasas por 24 horas con respaldo sin conexión",
      qccFeat4: "Soporte en inglés y español mediante chrome.i18n",
      qccFeat5: "748 pruebas unitarias y 35 pruebas end-to-end",
      qccHowHeading: "Cómo funciona",
      qccStep1: "Resalta un precio o monto en cualquier página web.",
      qccStep2: "La extensión detecta la moneda y la convierte.",
      qccStep3: "Mira el resultado en tu moneda elegida.",
      qccGithubLink: "Ver en GitHub",
      qccScreenshotAlt:
        "Extensión Quick Currency Converter mostrando un recuadro emergente con la conversión de precio en una página web",
      demoTitle: "Vista previa interactiva",
      demoPriceLabel: "Precio de ejemplo",
      demoTargetLabel: "Convertir a",
      demoResultLabel: "Resultado",
      demoNote: "Tasas de ejemplo para esta demo, no son tasas en vivo.",

      ch02Label: "Cap. 02",
      amceBadgeCaseStudy: "Caso de estudio",
      amceIntro:
        "Arquitectura de servidor en la nube con gestión automática, diseñada para eliminar costos de cómputo inactivo y ofrecer juego multiplataforma y operaciones automatizadas.",
      amcePoint1:
        "Arquitectura en la nube sin estado en una máquina virtual de Azure (Ubuntu) con Azure Files.",
      amcePoint2:
        "Juego cruzado entre Java y Bedrock con GeyserMC y Floodgate.",
      amcePoint3:
        "Apagado y encendido automático con Python (mcstatus), Azure Logic Apps y la API de Discord.",
      amcePoint4:
        "Agente de automatización en Node.js/Python usando GPT-4o y ChromaDB.",

      ch03Label: "Cap. 03",
      upNextHeading: "Próximamente",
      upNextStatusDesign: "En diseño",
      upNextItem1Title: "Panel de finanzas personales",
      upNextItem1Body:
        "Una herramienta web limpia y local para llevar el control de presupuestos, gastos y pagos recurrentes.",
      upNextStatusQueued: "En cola",
      upNextItem2Title: "Catálogo para vendedores de WhatsApp",
      upNextItem2Body:
        "Un generador ligero de catálogos para pequeños vendedores que comparten listas de productos por WhatsApp.",
      upNextCta: "Sugerir una idea en GitHub",

      ch04Label: "Cap. 04",
      ch04Title: "Ficha de personaje — Experiencia y stack",
      expHeading: "Experiencia",
      exp1Role: "Ingeniero de Soporte Técnico, PaaS (Tier 3)",
      exp1Meta: "Plataforma SaaS B2B global · 2022–Presente",
      exp1Bullet1: "Más de 2,700 tickets de soporte resueltos.",
      exp1Bullet2:
        "3.9/4 en satisfacción del cliente (15 de 16 calificaciones máximas).",
      exp1Bullet3:
        "463 elementos de trabajo en Azure DevOps, incluidos 148 defectos y errores documentados para ingeniería.",
      exp1Bullet4:
        "Guías de diagnóstico asistidas por IA y flujos con Claude Code que redujeron en 15% el tiempo de resolución del equipo.",
      exp2Role: "Desarrollador Backend",
      exp2Meta: "Sistemas financieros de petróleo y gas · 2019–2021",
      exp2Bullet1:
        "Optimización de consultas en SQL Server y exportaciones de Excel con EPPlus, reduciendo la generación de reportes de horas a segundos.",
      exp3Role: "Desarrollador Fullstack",
      exp3Meta: "Plataforma web inmobiliaria · 2018",
      exp3Bullet1:
        "Flujos de solicitudes de renta y landing page con .NET MVC, SQL Server, HTML, CSS y JavaScript.",
      eduHeading: "Educación",
      eduDegree: "Ingeniería en Software",
      stackHeading: "Stack y habilidades",
      stackSupportHeading: "Soporte y APIs",
      stackSupportItems:
        "Soporte Tier 2/3 · Análisis de causa raíz · APIs REST · Postman · Swagger · Azure DevOps",
      stackBackendHeading: "Backend y datos",
      stackWebHeading: "Web y nube",
      stackWebItems:
        "JavaScript · HTML · CSS · Extensiones de Chrome (Manifest V3) · Azure · Linux · Python · Node.js · Playwright · GitHub Actions",
      stackAiHeading: "Flujos con IA",
      stackAiItems:
        "Cursor · Claude Code · Proyectos personales: agentes propios y automatizaciones con Grok Bot",
      offClockHeading: "Fuera de horario",
      offClockBody: "Anime y manga, Fatal Fury y Riftbound.",
      kofiHeading: "Enlaces y apoyo",
      kofiBody:
        "Todas las herramientas aquí son gratuitas y de código abierto. Si alguna te ahorra tiempo, puedes apoyar futuros lanzamientos en Ko-fi.",

      titlePrivacy:
        "Política de privacidad — Quick Currency Converter | Rodolfo Morelos",
      privacyHeading: "Política de privacidad — Quick Currency Converter",
      privacyUpdated: "Última actualización: 25 de diciembre de 2026",
      privacyDataHeading: "Recopilación de datos",
      privacyDataBody:
        "Quick Currency Converter no recopila, vende ni comparte datos personales. No incluye analítica, telemetría, publicidad ni rastreo.",
      privacyStorageHeading: "Datos almacenados",
      privacySettingsLabel: "Configuración:",
      privacySettingsBefore:
        "Tu moneda de origen y tu moneda de destino (dos códigos de moneda de 3 letras) se guardan en",
      privacyCacheLabel: "Caché de tasas de cambio:",
      privacyCacheBefore:
        "Las tasas de cambio en caché se guardan localmente en",
      privacyCacheAfter:
        "(no se sincronizan). Se actualizan cuando el proveedor de tasas indica que corresponde la siguiente actualización (con un límite máximo de 48 horas y respaldo de 24 horas).",
      privacyNetworkHeading: "Solicitudes de red externas",
      privacyNetworkBefore: "La única llamada de red externa es",
      privacyNetworkAfter:
        "desde el service worker en segundo plano, enviando únicamente el código de 3 letras de la moneda base. No se envían el texto seleccionado, la URL de la página, las cookies ni identificadores personales. El proveedor aún puede recibir metadatos estándar de la solicitud, como la dirección IP y el User-Agent.",
      privacyProviderTermsBefore: "Los",
      privacyProviderTermsLink: "términos de ExchangeRate-API",
      privacyProviderTermsAfter:
        "se aplican a esa solicitud de tasas de cambio.",
      privacyLocalHeading: "Procesamiento local y scripts",
      privacyLocalItem1:
        "El texto seleccionado en la página se procesa localmente en la página y no se sube a ningún servidor.",
      privacyLocalItem2: "No se cargan ni ejecutan scripts remotos.",
      privacyContactHeading: "Contacto",
      privacyContactBefore:
        "Para preguntas sobre esta política de privacidad, abre un issue en",
      privacyContactLink: "GitHub Issues",

      titleSupport: "Soporte — Quick Currency Converter | Rodolfo Morelos",
      supportHeading: "Soporte",
      supportIntro:
        "Para reportes de errores, preguntas y solicitudes de funciones de Quick Currency Converter, utiliza GitHub Issues.",
      supportIssuesHeading: "GitHub Issues",
      supportIssuesBody:
        "Reporta errores, haz preguntas o sugiere nuevas funciones en la sección de issues de Quick Currency Converter.",
      supportIssuesCta: "Abrir GitHub Issues",
      supportBugHeading: "Guía para reportar errores",
      supportBugIntro: "Al reportar un error, por favor incluye:",
      supportBugItem1: "Tu navegador y la versión de la extensión.",
      supportBugItem2: "Los pasos para reproducir el problema.",
      supportBugItem3: "Una página de ejemplo o el monto de moneda."
    }
  };

  function isValidLang(value) {
    return value === "en" || value === "es";
  }

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return isValidLang(saved) ? saved : "en";
    } catch (_) {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors (e.g., restricted environments)
    }
  }

  function applyLanguage(lang) {
    var safeLang = isValidLang(lang) ? lang : "en";
    var dict = TRANSLATIONS[safeLang];

    document.documentElement.lang = safeLang;

    var titleEl = document.querySelector("[data-i18n-title]");
    if (titleEl) {
      var titleKey = titleEl.getAttribute("data-i18n-title");
      if (Object.prototype.hasOwnProperty.call(dict, titleKey)) {
        document.title = dict[titleKey];
      }
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < altNodes.length; j++) {
      var altEl = altNodes[j];
      var altKey = altEl.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, altKey)) {
        altEl.setAttribute("alt", dict[altKey]);
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var ariaEl = ariaNodes[k];
      var ariaKey = ariaEl.getAttribute("data-i18n-aria-label");
      if (Object.prototype.hasOwnProperty.call(dict, ariaKey)) {
        ariaEl.setAttribute("aria-label", dict[ariaKey]);
      }
    }

    try {
      document.dispatchEvent(
        new CustomEvent("site:langchange", { detail: { lang: safeLang } })
      );
    } catch (_) {
      // Ignore if CustomEvent is unavailable
    }

    return safeLang;
  }

  function init() {
    var currentLang = applyLanguage(getSavedLang());

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener("click", function () {
        currentLang = currentLang === "en" ? "es" : "en";
        saveLang(currentLang);
        applyLanguage(currentLang);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
