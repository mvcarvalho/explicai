(function () {
  var root = document.documentElement;
  var storageKey = "explicai-theme";
  var manualTheme = null;

  try {
    manualTheme = window.sessionStorage.getItem(storageKey);
  } catch (error) {
    manualTheme = null;
  }

  function themeByLocalTime() {
    var hour = new Date().getHours();
    return hour >= 6 && hour < 18 ? "day" : "night";
  }

  function swapImages(theme) {
    document.querySelectorAll("img[data-day-src][data-night-src]").forEach(function (image) {
      var nextSource = theme === "night" ? image.dataset.nightSrc : image.dataset.daySrc;
      if (image.getAttribute("src") !== nextSource) {
        image.setAttribute("src", nextSource);
      }
    });
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme === "night" ? "dark" : "light";
    swapImages(theme);

    var toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      var isNight = theme === "night";
      toggle.setAttribute("aria-pressed", String(isNight));
      toggle.querySelector("[data-theme-label]").textContent = isNight
        ? "Cafeteria de dia"
        : "Cafeteria à noite";
    }
  }

  applyTheme(manualTheme || themeByLocalTime());

  window.setInterval(function () {
    if (!manualTheme) {
      applyTheme(themeByLocalTime());
    }
  }, 60000);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(manualTheme || themeByLocalTime());

    var toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      toggle.addEventListener("click", function () {
        manualTheme = root.dataset.theme === "night" ? "day" : "night";
        try {
          window.sessionStorage.setItem(storageKey, manualTheme);
        } catch (error) {
          // A troca continua valendo durante esta visita.
        }
        applyTheme(manualTheme);
      });
    }

    document.querySelectorAll("[data-logo]").forEach(function (logo) {
      var source = logo.getAttribute("src");
      if (!source || !window.fetch) return;

      fetch(source)
        .then(function (response) {
          if (!response.ok) throw new Error("Logo não carregou");
          return response.text();
        })
        .then(function (svg) {
          var wrapper = document.createElement("span");
          wrapper.className = "brand-logo";
          wrapper.setAttribute("aria-hidden", "true");
          wrapper.innerHTML = svg;
          logo.replaceWith(wrapper);
        })
        .catch(function () {
          // Mantém a imagem SVG como alternativa.
        });
    });
  });
})();
