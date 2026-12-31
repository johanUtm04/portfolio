/* Selector de idioma ES / EN — Portafolio de Johan Lopez.
 * Blindaje de seguridad:
 * - Solo usa textContent (nunca innerHTML): imposible inyectar HTML desde el diccionario.
 * - Sin peticiones externas; compatible con file:// y CSP estricta (script-src 'self').
 * - localStorage protegido con try/catch (puede fallar en modo privado o file://).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "jl-portfolio-lang-v1";
  var dict = window.JL_TRANSLATIONS || { es: {}, en: {} };
  var supported = ["es", "en"];

  function readStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && supported.indexOf(saved) !== -1) return saved;
    } catch (e) {
      // Storage unavailable (private mode or file://) — ignore safely.
    }
    return "es";
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors without breaking the UI.
    }
  }

  function translate(key, lang) {
    var activeDict = dict[lang] || dict.es;
    if (activeDict && Object.prototype.hasOwnProperty.call(activeDict, key)) {
      return activeDict[key];
    }
    if (dict.es && Object.prototype.hasOwnProperty.call(dict.es, key)) {
      return dict.es[key];
    }
    return null;
  }

  function applyLanguage(lang) {
    if (supported.indexOf(lang) === -1) lang = "es";

    document.documentElement.setAttribute("lang", lang);

    // Title and meta description
    var titleText = translate("meta.title", lang);
    if (titleText) document.title = titleText;

    var metaDesc = document.querySelector('meta[name="description"]');
    var descText = translate("meta.description", lang);
    if (metaDesc && descText) metaDesc.setAttribute("content", descText);

    // Text nodes via data-i18n (textContent ONLY — no HTML injection)
    var textEls = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textEls.length; i++) {
      var key = textEls[i].getAttribute("data-i18n");
      var value = translate(key, lang);
      if (value !== null) textEls[i].textContent = value;
    }

    // Aria labels via data-i18n-aria
    var ariaEls = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaEls.length; j++) {
      var aKey = ariaEls[j].getAttribute("data-i18n-aria");
      var aValue = translate(aKey, lang);
      if (aValue !== null) ariaEls[j].setAttribute("aria-label", aValue);
    }

    // Keep mobile menu labels in sync with js/main.js contract (data-label-open / data-label-closed)
    var toggle = document.querySelector(".nav-toggle");
    var toggleLabel = toggle && toggle.querySelector(".nav-toggle-label");
    var openText = translate("ui.menuOpen", lang) || "Menú";
    var closeText = translate("ui.menuClose", lang) || "Cerrar";

    if (toggle) {
      toggle.setAttribute("data-label-closed", openText);
      toggle.setAttribute("data-label-open", closeText);
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (toggleLabel) toggleLabel.textContent = isOpen ? closeText : openText;
    }

    // Update language switcher buttons state (aria-pressed + visual highlight)
    var langButtons = document.querySelectorAll(".lang-option[data-lang]");
    for (var k = 0; k < langButtons.length; k++) {
      var isCurrent = langButtons[k].getAttribute("data-lang") === lang;
      langButtons[k].classList.toggle("is-active", isCurrent);
      langButtons[k].setAttribute("aria-pressed", String(isCurrent));
    }

    writeStoredLang(lang);
  }

  function init() {
    var langButtons = document.querySelectorAll(".lang-option[data-lang]");
    for (var i = 0; i < langButtons.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var targetLang = btn.getAttribute("data-lang");
          applyLanguage(targetLang);
        });
      })(langButtons[i]);
    }

    applyLanguage(readStoredLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
