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
  const homeLink = document.querySelector("[data-home-link]");

  if (!intro || !brand || !mark || !content || !art || !begin) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  intro.classList.add("is-entering");
  window.setTimeout(() => intro.classList.remove("is-entering"), 800);

  function reveal() {
    mark.classList.add("is-colliding");
    window.setTimeout(() => mark.classList.add("is-logo-revealed"), 850);
    window.setTimeout(() => brand.classList.add("wordmark-visible"), 1080);
    window.setTimeout(() => {
      brand.classList.add("brand-settled");
      content.classList.add("revealed");
      art.classList.add("image-revealed");
    }, 1900);
  }

  if (reduceMotion) {
    mark.classList.add("is-colliding", "is-logo-revealed");
    brand.classList.add("wordmark-visible", "brand-settled");
    content.classList.add("revealed");
    art.classList.add("image-revealed");
  } else {
    window.setTimeout(reveal, 250);
  }

  homeLink?.addEventListener("click", (event) => {
    event.preventDefault();
    if (!appFrame || appFrame.classList.contains("hidden")) return;
    if (appFrame.classList.contains("is-leaving")) return;

    appFrame.classList.add("is-leaving");
    window.setTimeout(
      () => {
        appFrame.classList.remove("is-leaving");
        appFrame.classList.add("hidden");
        intro.classList.remove("intro-leaving", "hidden");
        begin.disabled = false;
        intro.classList.add("is-entering");
        window.scrollTo(0, 0);
        window.setTimeout(
          () => intro.classList.remove("is-entering"),
          reduceMotion ? 0 : 800
        );
      },
      reduceMotion ? 0 : 440
    );
  });

  begin.addEventListener("click", () => {
    begin.disabled = true;
    intro.classList.add("intro-leaving");
    window.setTimeout(
      () => {
        intro.classList.add("hidden");
        appFrame?.classList.remove("hidden");
        appFrame?.classList.add("is-entering");
        window.scrollTo(0, 0);
        window.setTimeout(
          () => appFrame?.classList.remove("is-entering"),
          reduceMotion ? 0 : 800
        );
      },
      reduceMotion ? 0 : 440
    );
  });
})();