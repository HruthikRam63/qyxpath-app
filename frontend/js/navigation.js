/**
 * Centralized navigation between application view sections.
 * Add a new section by providing a matching id="view-<name>" element.
 */
(() => {
  const links = document.querySelectorAll("[data-view-link]");
  const views = document.querySelectorAll(".view");

  function showView(name) {
    views.forEach((view) => {
      view.classList.toggle("active", view.id === `view-${name}`);
    });

    document.querySelectorAll(".topnav .nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.viewLink === name);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (name === "settings") {
      document.dispatchEvent(new Event("qyxpath-settings-open"));
    }
  }

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showView(link.dataset.viewLink);
    });
  });

  window.QyxNavigation = { showView };
})();