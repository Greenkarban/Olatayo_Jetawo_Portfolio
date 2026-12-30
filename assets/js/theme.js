
(function () {
  const STORAGE_KEY = "olatayo-portfolio-theme";

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch (error) {
      return "light";
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const button = document.querySelector(".theme-toggle");

    if (button) {
      const isDark = theme === "dark";

     button.textContent = isDark ? "☀️ Light" : "🌙 Dark";
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      button.setAttribute("aria-pressed", String(isDark));
    }
  }

  function initialiseTheme() {
    applyTheme(getSavedTheme());

    const button = document.querySelector(".theme-toggle");

    if (!button) return;

    button.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";

      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        // Theme still works for the current page if storage is unavailable.
      }

      applyTheme(next);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseTheme);
  } else {
    initialiseTheme();
  }
})();
