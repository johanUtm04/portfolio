/* ============================================================
   Portafolio de Johan — JavaScript mínimo
   Solo hace tres cosas:
   1. Actualizar el año del pie de página.
   2. Abrir/cerrar el menú en móvil.
   3. Resaltar en el menú la sección que se está viendo.
   ============================================================ */
(function () {
  "use strict";

  /* 1. Año automático en el footer */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* 2. Menú móvil */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var label = toggle.querySelector(".nav-toggle-label");

    function labelFor(open) {
      // Sincronizado con el idioma activo mediante atributos que gestiona js/i18n.js
      if (open) {
        return toggle.getAttribute("data-label-open") || "Cerrar";
      }
      return toggle.getAttribute("data-label-closed") || "Menú";
    }

    function setMenu(open) {
      nav.setAttribute("data-open", String(open));
      toggle.setAttribute("aria-expanded", String(open));
      if (label) {
        label.textContent = labelFor(open);
      }
    }

    toggle.addEventListener("click", function () {
      var isOpen = nav.getAttribute("data-open") === "true";
      setMenu(!isOpen);
    });

    // Cierra el menú al hacer clic en un enlace
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    // Cierra con la tecla Escape y devuelve el foco al botón
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.getAttribute("data-open") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    // Si la ventana pasa a tamaño escritorio, limpia el estado del menú
    if (window.matchMedia) {
      window.matchMedia("(min-width: 821px)").addEventListener("change", function (event) {
        if (event.matches) {
          setMenu(false);
        }
      });
    }
  }

  /* 3. Scroll spy: marca la sección activa en la navegación */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-links a[href^='#']")
  );

  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var linkById = {};
    navLinks.forEach(function (link) {
      linkById[link.getAttribute("href").slice(1)] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          navLinks.forEach(function (link) {
            link.classList.remove("is-active");
            link.removeAttribute("aria-current");
          });

          var activeLink = linkById[entry.target.id];
          if (activeLink) {
            activeLink.classList.add("is-active");
            activeLink.setAttribute("aria-current", "location");
          }
        });
      },
      {
        // La sección se considera activa cuando cruza la franja central de la pantalla
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
