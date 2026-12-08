(function () {
  var root = document.documentElement;
  var storageKey = "explicai-theme";
  var manualTheme = null;
  try { manualTheme = window.sessionStorage.getItem(storageKey); } catch (error) { manualTheme = null; }
  if (manualTheme !== "day" && manualTheme !== "night") manualTheme = null;

  function themeByLocalTime() {
    var hour = new Date().getHours();
    return hour >= 6 && hour < 18 ? "day" : "night";
  }
  function swapImages(theme) {
    document.querySelectorAll("img[data-day-src][data-night-src]").forEach(function (image) {
      var nextSource = theme === "night" ? image.dataset.nightSrc : image.dataset.daySrc;
      if (image.getAttribute("src") !== nextSource) image.setAttribute("src", nextSource);
    });
  }
  function applyTheme(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme === "night" ? "dark" : "light";
    swapImages(theme);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (toggle) {
      var isNight = theme === "night";
      toggle.setAttribute("aria-pressed", String(isNight));
      var label = toggle.querySelector("[data-theme-label]");
      var icon = toggle.querySelector("[data-theme-icon]");
      if (label) label.textContent = isNight ? "Cafeteria de dia" : "Cafeteria à noite";
      if (icon) icon.textContent = isNight ? "☀" : "☾";
    });
  }
  applyTheme(manualTheme || themeByLocalTime());
  window.setInterval(function () { if (!manualTheme) applyTheme(themeByLocalTime()); }, 60000);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(manualTheme || themeByLocalTime());
    document.querySelectorAll("[data-theme-toggle]").forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        manualTheme = root.dataset.theme === "night" ? "day" : "night";
        try { window.sessionStorage.setItem(storageKey, manualTheme); } catch (error) {}
        applyTheme(manualTheme);
      });
    });

    document.querySelectorAll("[data-logo]").forEach(function (logo) {
      var source = logo.getAttribute("src");
      if (!source || !window.fetch) return;
      fetch(source).then(function (response) {
        if (!response.ok) throw new Error("Logo não carregou");
        return response.text();
      }).then(function (svg) {
        var wrapper = document.createElement("span");
        wrapper.className = "brand-logo";
        wrapper.setAttribute("aria-hidden", "true");
        wrapper.innerHTML = svg;
        logo.replaceWith(wrapper);
      }).catch(function () {});
    });

    document.querySelectorAll(".filters").forEach(function (group) {
      var section = group.parentElement;
      var items = section.querySelectorAll("[data-category]");
      var empty = section.querySelector("[data-empty-filter]");
      group.querySelectorAll("[data-filter]").forEach(function (button) {
        button.addEventListener("click", function () {
          var filter = button.dataset.filter;
          var visible = 0;
          group.querySelectorAll("[data-filter]").forEach(function (other) {
            var active = other === button;
            other.classList.toggle("is-active", active);
            other.setAttribute("aria-pressed", String(active));
          });
          items.forEach(function (item) {
            var show = filter === "tudo" || item.dataset.category === filter;
            item.hidden = !show;
            if (show) visible += 1;
          });
          if (empty) empty.hidden = visible !== 0;
        });
      });
    });
  });
})();
