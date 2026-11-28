/**
 * Controls the introduction reveal and the transition into the application.
 * Reduced-motion users receive the settled state immediately.
 */
(() => {
  const intro = document.getElementById("intro-screen");
  const brand = document.getElementById("intro-brand");
  const mark = brand?.querySelector(".qp-mark");
  const content = document.getElementById("intro-content");
  const art = document.querySelector(".intro-art");
  const begin = document.getElementById("begin-button");
  const appFrame = document.getElementById("app-frame");

  if (!intro || !brand || !mark || !content || !art || !begin) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function reveal() {
    mark.classList.add("animate");
    window.setTimeout(() => brand.classList.add("wordmark-visible"), 750);
    window.setTimeout(() => {
      brand.classList.add("brand-settled");
      content.classList.add("revealed");
      art.classList.add("image-revealed");
    }, 1650);
  }

  if (reduceMotion) {
    mark.classList.add("animate");
    brand.classList.add("wordmark-visible", "brand-settled");
    content.classList.add("revealed");
    art.classList.add("image-revealed");
  } else {
    window.setTimeout(reveal, 250);
  }

  begin.addEventListener("click", () => {
    begin.disabled = true;
    intro.classList.add("intro-leaving");
    window.setTimeout(() => {
      intro.classList.add("hidden");
      appFrame?.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, reduceMotion ? 0 : 600);
  });
})();