/**
 * Theme state for light, dark, and system appearance preferences.
 * Local storage stores the user's choice; the root attribute exposes the
 * resolved theme to CSS.
 */
(() => {
  const root = document.documentElement;
  const buttons = [
    document.getElementById("theme-toggle"),
    document.getElementById("intro-theme-toggle"),
  ].filter(Boolean);
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
  let selectedTheme = localStorage.getItem("qyxpath-theme") || "light";

  function apply(theme, save = true) {
    if (!["light", "dark", "system"].includes(theme)) return;
    selectedTheme = theme;
    const resolved =
      theme === "system"
        ? systemPreference.matches
          ? "dark"
          : "light"
        : theme;

    root.dataset.theme = resolved;
    buttons.forEach((button) => {
      button.textContent = resolved === "dark" ? "☀" : "☾";
    });
    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.classList.toggle(
        "active",
        button.dataset.themeChoice === selectedTheme
      );
    });
    if (save) localStorage.setItem("qyxpath-theme", selectedTheme);
  }

  apply(selectedTheme, false);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      apply(root.dataset.theme === "dark" ? "light" : "dark");
      window.QyxUI?.toast(
        `Switched to ${root.dataset.theme} mode.`,
        root.dataset.theme === "dark" ? "cozy" : "bath"
      );
    });
  });
  systemPreference.addEventListener("change", () => {
    if (selectedTheme === "system") apply("system", false);
  });

  window.QyxTheme = { apply };
})();