(function () {
  "use strict";

  var RATES = {
    USD: 1,
    MXN: 17.85,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 154.2
  };

  var SYMBOLS = {
    USD: "$",
    MXN: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥"
  };

  var ZERO_DECIMAL = {
    JPY: true
  };

  function hasCurrency(code) {
    return (
      typeof code === "string" &&
      Object.prototype.hasOwnProperty.call(RATES, code) &&
      Object.prototype.hasOwnProperty.call(SYMBOLS, code)
    );
  }

  function isValidAmount(value) {
    return typeof value === "number" && isFinite(value) && value > 0;
  }

  function parseAmount(raw) {
    if (typeof raw !== "string" || raw.trim() === "") {
      return NaN;
    }
    return Number(raw);
  }

  function getActiveLocale() {
    var lang = document.documentElement.lang;
    return lang === "es" ? "es-MX" : "en-US";
  }

  function formatNumber(amount, currency) {
    var decimals = ZERO_DECIMAL[currency] ? 0 : 2;
    try {
      if (typeof Intl === "object" && typeof Intl.NumberFormat === "function") {
        return new Intl.NumberFormat(getActiveLocale(), {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        }).format(amount);
      }
    } catch (_) {
      // Fall back to fixed decimal string below
    }
    return amount.toFixed(decimals);
  }

  function formatConversion(amount, from, to) {
    if (!isValidAmount(amount) || !hasCurrency(from) || !hasCurrency(to)) {
      return null;
    }

    var converted =
      from === to ? amount : (amount / RATES[from]) * RATES[to];

    if (!isValidAmount(converted)) {
      return null;
    }

    var sourceText = SYMBOLS[from] + formatNumber(amount, from) + " " + from;
    var targetText = SYMBOLS[to] + formatNumber(converted, to) + " " + to;
    var result = sourceText + " ≈ " + targetText;

    if (
      !result ||
      result.indexOf("NaN") !== -1 ||
      result.indexOf("undefined") !== -1 ||
      result.indexOf("null") !== -1
    ) {
      return null;
    }

    return result;
  }

  function init() {
    var container = document.getElementById("qcc-demo");
    var output = document.getElementById("demo-output");
    if (!container || !output) {
      return;
    }

    var priceButtons = container.querySelectorAll("[data-demo-price]");
    var targetButtons = container.querySelectorAll("[data-demo-target]");

    var state = {
      amount: 49.99,
      from: "USD",
      to: "MXN"
    };

    function syncPressed(buttons, activeButton) {
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute(
          "aria-pressed",
          buttons[i] === activeButton ? "true" : "false"
        );
      }
    }

    function render() {
      var formatted = formatConversion(state.amount, state.from, state.to);
      if (formatted) {
        output.textContent = formatted;
      }
    }

    for (var i = 0; i < priceButtons.length; i++) {
      priceButtons[i].addEventListener("click", function (event) {
        var btn = event.currentTarget;
        var rawAmount = btn.getAttribute("data-amount");
        var currency = btn.getAttribute("data-currency");
        var parsed = parseAmount(rawAmount);

        if (!isValidAmount(parsed) || !hasCurrency(currency)) {
          return;
        }

        state.amount = parsed;
        state.from = currency;
        syncPressed(priceButtons, btn);
        render();
      });
    }

    for (var j = 0; j < targetButtons.length; j++) {
      targetButtons[j].addEventListener("click", function (event) {
        var btn = event.currentTarget;
        var target = btn.getAttribute("data-demo-target");

        if (!hasCurrency(target)) {
          return;
        }

        state.to = target;
        syncPressed(targetButtons, btn);
        render();
      });
    }

    document.addEventListener("site:langchange", render);

    if (typeof MutationObserver === "function") {
      var observer = new MutationObserver(function (mutations) {
        for (var m = 0; m < mutations.length; m++) {
          if (mutations[m].attributeName === "lang") {
            render();
            break;
          }
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
