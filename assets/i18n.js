(function () {
  "use strict";

  var STORAGE_KEY = "lang";

  var TRANSLATIONS = {
    en: {
      skipToContent: "Skip to content",
      navAria: "Primary navigation",
      navProjects: "Projects",
      navAbout: "About",
      navPrivacy: "Privacy",
      navSupport: "Support",
      langToggle: "Español",
      langToggleAria: "Switch language to Spanish",
      footerAria: "Footer links",
      footerNote: "© 2026 Rodolfo Morelos · No cookies or trackers.",
      backHome: "← Back to Home",
      qccPrivacyLink: "Privacy Policy",
      qccSupportLink: "Support",

      titleHome: "Rodolfo Morelos — Browser Extensions & Web Tools",
      homeIntro:
        "Hey, I'm Rodolfo. I build browser extensions and small web tools.",
      badgeFree: "Free",
      badgeOpenSource: "Open Source",
      badgeNoTrackers: "No trackers",
      homeProjectsHeading: "Featured Project",
      qccIconAlt: "Quick Currency Converter icon",
      qccBadgeChrome: "Chrome Extension",
      qccStatus: "In review on Chrome Web Store",
      qccDescription:
        "Highlight a currency amount on any webpage to convert it to your chosen currency.",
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
      upNextHeading: "Up next",
      upNextBody:
        "More browser extensions and small web tools are on the way — lightweight, open source, and free of trackers.",
      upNextCta: "Suggest an idea on GitHub",
      aboutHeading: "About",
      aboutBody:
        "I'm Rodolfo Morelos. I build focused browser extensions and small web tools meant to stay fast, open source, and respectful of your privacy — no accounts, cookies, or trackers.",
      kofiHeading: "Support my work",
      kofiBody:
        "Everything here is free and open source. If a tool is useful to you, you can support future releases on Ko-fi.",
      kofiCta: "Support on Ko-fi",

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
      navAbout: "Acerca de",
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
        "Rodolfo Morelos — Extensiones de navegador y herramientas web",
      homeIntro:
        "Hola, soy Rodolfo. Desarrollo extensiones de navegador y pequeñas herramientas web.",
      badgeFree: "Gratis",
      badgeOpenSource: "Código abierto",
      badgeNoTrackers: "Sin rastreadores",
      homeProjectsHeading: "Proyecto destacado",
      qccIconAlt: "Ícono de Quick Currency Converter",
      qccBadgeChrome: "Extensión de Chrome",
      qccStatus: "En revisión en Chrome Web Store",
      qccDescription:
        "Resalta un monto en cualquier página web para convertirlo a tu moneda elegida.",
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
      upNextHeading: "Próximamente",
      upNextBody:
        "Vienen más extensiones de navegador y pequeñas herramientas web: ligeras, de código abierto y sin rastreadores.",
      upNextCta: "Sugerir una idea en GitHub",
      aboutHeading: "Acerca de",
      aboutBody:
        "Soy Rodolfo Morelos. Desarrollo extensiones de navegador y pequeñas herramientas web pensadas para ser rápidas, de código abierto y respetuosas de tu privacidad: sin cuentas, cookies ni rastreadores.",
      kofiHeading: "Apoya mi trabajo",
      kofiBody:
        "Todo aquí es gratis y de código abierto. Si alguna herramienta te resulta útil, puedes apoyar futuros lanzamientos en Ko-fi.",
      kofiCta: "Apoyar en Ko-fi",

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
