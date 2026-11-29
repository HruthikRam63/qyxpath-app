/**
 * Settings tabs and persisted appearance/workspace preferences.
 * This module does not store HTML or XPath data.
 */
(() => {
  const tabs = document.querySelectorAll("[data-settings-tab]");
  const panes = document.querySelectorAll(".settings-pane");

  function showTab(name) {
    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.settingsTab === name);
    });
    panes.forEach((pane) => {
      pane.classList.toggle("active", pane.id === `settings-${name}`);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => showTab(tab.dataset.settingsTab));
  });
  document.addEventListener("qyxpath-settings-open", () => showTab("appearance"));

  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      QyxTheme.apply(button.dataset.themeChoice);
      window.QyxUI?.toast("Your colour theme has been updated.", "bath");
    });
  });

  const font = document.getElementById("font-size-setting");
  const density = document.getElementById("density-setting");
  const motion = document.getElementById("reduce-motion");
  const contrast = document.getElementById("high-contrast");

  font?.addEventListener("change", () => {
    document.documentElement.dataset.font = font.value;
    localStorage.setItem("qyxpath-font", font.value);
    window.QyxUI?.toast("Your text size preference is saved.", "growing");
  });
  density?.addEventListener("change", () => {
    document.documentElement.dataset.density = density.value;
    localStorage.setItem("qyxpath-density", density.value);
    window.QyxUI?.toast("Workspace spacing has been adjusted.", "cozy");
  });
  motion?.addEventListener("change", () => {
    document.documentElement.classList.toggle("reduce-motion", motion.checked);
    localStorage.setItem("qyxpath-motion", String(motion.checked));
  });
  contrast?.addEventListener("change", () => {
    document.documentElement.classList.toggle("high-contrast", contrast.checked);
    localStorage.setItem("qyxpath-contrast", String(contrast.checked));
  });

  const defaultLanguage = document.getElementById("default-language");
  const defaultFramework = document.getElementById("default-framework");
  const languageSelect = document.getElementById("language-select");
  const frameworkSelect = document.getElementById("framework-select");

  defaultLanguage?.addEventListener("change", () => {
    if (!languageSelect) return;
    languageSelect.value = defaultLanguage.value;
    languageSelect.dispatchEvent(new Event("change"));
  });
  defaultFramework?.addEventListener("change", () => {
    if (!frameworkSelect) return;
    frameworkSelect.value = defaultFramework.value;
    frameworkSelect.dispatchEvent(new Event("change"));
  });

  document.getElementById("clear-history")?.addEventListener("click", () => {
    window.QyxApp?.clearHistory();
    window.QyxUI?.toast("Your recent previews have been cleared.", "rainy");
  });

  if (font) {
    font.value = localStorage.getItem("qyxpath-font") || "normal";
    document.documentElement.dataset.font = font.value;
  }
  if (density) {
    density.value =
      localStorage.getItem("qyxpath-density") || "comfortable";
    document.documentElement.dataset.density = density.value;
  }
  if (motion) {
    motion.checked = localStorage.getItem("qyxpath-motion") === "true";
    document.documentElement.classList.toggle("reduce-motion", motion.checked);
  }
  if (contrast) {
    contrast.checked = localStorage.getItem("qyxpath-contrast") === "true";
    document.documentElement.classList.toggle("high-contrast", contrast.checked);
  }
})();