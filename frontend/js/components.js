/**
 * Shared UI components: illustrated notifications and the capybara loader.
 * This module intentionally contains no locator or backend business logic.
 */
window.QyxUI = (() => {
  const toastEl = document.getElementById("toast");
  const toastImage = document.getElementById("toast-image");
  const toastTitle = document.getElementById("toast-title");
  const toastMessage = document.getElementById("toast-message");
  const toastDismiss = document.getElementById("toast-dismiss");
  let toastTimer;

  const capybaraMoods = Object.freeze({
    detective: {
      src: "/static/assets/01_detective.png",
      alt: "Capybara investigating with a magnifying glass",
      title: "On the case",
    },
    cozy: {
      src: "/static/assets/02_cozy.png",
      alt: "Cozy capybara",
      title: "A cozy note",
    },
    coding: {
      src: "/static/assets/03_coding.png",
      alt: "Capybara coding at a laptop",
      title: "Making progress",
    },
    cheerful: {
      src: "/static/assets/04_cheerful.png",
      alt: "Cheerful capybara",
      title: "Good news",
    },
    sleepy: {
      src: "/static/assets/05_sleepy.png",
      alt: "Sleepy capybara",
      title: "A gentle pause",
    },
    crying: {
      src: "/static/assets/06_crying.png",
      alt: "Crying capybara",
      title: "A little sad",
    },
    frustrated: {
      src: "/static/assets/07_frustrated.png",
      alt: "Frustrated capybara",
      title: "A tiny hiccup",
    },
    thinking: {
      src: "/static/assets/08_thinking.png",
      alt: "Thinking capybara",
      title: "Thinking it through",
    },
    idea: {
      src: "/static/assets/09_idea.png",
      alt: "Capybara with a bright idea",
      title: "A bright idea",
    },
    bath: {
      src: "/static/assets/10_bath_time.png",
      alt: "Capybara enjoying a bath",
      title: "A fresh reset",
    },
    loving: {
      src: "/static/assets/11_loving.png",
      alt: "Capybara holding a heart",
      title: "A little love",
    },
    cookie: {
      src: "/static/assets/12_cookie.png",
      alt: "Capybara enjoying a cookie",
      title: "Sweet success",
    },
    celebrating: {
      src: "/static/assets/13_celebrating.png",
      alt: "Capybara celebrating",
      title: "Ready to celebrate",
    },
    confident: {
      src: "/static/assets/14_confident.png",
      alt: "Confident capybara",
      title: "You have got this",
    },
    sick: {
      src: "/static/assets/15_sick.png",
      alt: "Under-the-weather capybara",
      title: "A small snag",
    },
    rainy: {
      src: "/static/assets/16_rainy.png",
      alt: "Capybara sheltering from the rain",
      title: "A fresh start",
    },
    reading: {
      src: "/static/assets/17_reading-isolated.png",
      alt: "Capybara reading a book",
      title: "Reading along",
    },
    excited: {
      src: "/static/assets/18_excited-isolated.png",
      alt: "Excited capybara",
      title: "Here we go",
    },
    meditating: {
      src: "/static/assets/19_meditating-isolated.png",
      alt: "Capybara meditating",
      title: "Taking a slow breath",
    },
    growing: {
      src: "/static/assets/20_growing-isolated.png",
      alt: "Capybara caring for a growing plant",
      title: "Growing steadily",
    },
  });

  function hideToast() {
    window.clearTimeout(toastTimer);
    toastEl.classList.remove("show");
    toastEl.setAttribute("aria-hidden", "true");
  }

  function toast(message, mood = "cozy") {
    if (!toastEl || !toastImage || !toastTitle || !toastMessage) {
      throw new Error("Capybara notification markup is incomplete.");
    }
    if (typeof message !== "string" || !message.trim()) {
      throw new TypeError("Capybara notification text must not be empty.");
    }

    const illustration = capybaraMoods[mood];
    if (!illustration) {
      throw new RangeError(`Unknown capybara mood: ${mood}`);
    }

    toastImage.src = illustration.src;
    toastImage.alt = illustration.alt;
    toastTitle.textContent = illustration.title;
    toastMessage.textContent = message;
    toastEl.setAttribute("aria-hidden", "false");
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 4200);
  }

  toastDismiss?.addEventListener("click", hideToast);

  function showLoader(done) {
    const overlay = document.getElementById("loader-overlay");
    const progress = document.getElementById("loader-progress");
    const percent = document.getElementById("loader-percent");
    const title = document.getElementById("loader-title");
    const message = document.getElementById("loader-message");
    const mood = document.getElementById("loader-mood");
    const react = document.getElementById("loader-react");
    const image = document.getElementById("loader-capybara");

    if (!overlay || !progress || !percent) {
      if (typeof done === "function") done();
      return;
    }

    const stages = [
      {
        mood: "deep breath in…",
        title: "Getting settled.",
        message: "Taking a slow breath before we begin.",
        asset: "meditating",
      },
      {
        mood: "curious little look…",
        title: "Checking the details.",
        message: "Looking closely at the HTML you shared.",
        asset: "detective",
      },
      {
        mood: "typing away…",
        title: "Putting the pieces together.",
        message: "The capybara is working through your example.",
        asset: "coding",
      },
      {
        mood: "thinking it through…",
        title: "Reviewing your XPath.",
        message: "Giving the original locator a careful look.",
        asset: "thinking",
      },
      {
        mood: "little lightbulb…",
        title: "Exploring an idea.",
        message: "Finding a clear way to show the preview.",
        asset: "idea",
      },
      {
        mood: "feeling confident…",
        title: "Almost ready.",
        message: "Making the finishing touches.",
        asset: "confident",
      },
      {
        mood: "getting excited…",
        title: "Just a moment more.",
        message: "Your locator preview is nearly here.",
        asset: "excited",
      },
      {
        mood: "happy little wiggle",
        title: "Nearly ready!",
        message: "Your preview is almost here.",
        asset: "celebrating",
      },
    ];

    const minimumDuration = 8500;
    const startedAt = Date.now();
    let value = 0;
    let stage = 0;
    let reaction = null;
    let timer;

    function applyStage(index) {
      const stageData = stages[index];
      const illustration = capybaraMoods[stageData.asset];
      if (title) title.textContent = stageData.title;
      if (message) message.textContent = stageData.message;
      if (mood) mood.textContent = stageData.mood;
      if (image) {
        image.src = illustration.src;
        image.alt = illustration.alt;
      }
    }

    function finish() {
      window.clearInterval(timer);
      overlay.classList.add("hidden");
      if (typeof done === "function") done();
    }

    hideToast();
    overlay.classList.remove("hidden");
    progress.style.width = "0%";
    percent.textContent = "0%";
    applyStage(stage);
    if (react) react.textContent = "Send a little encouragement ♡";
    react?.setAttribute("aria-pressed", "false");
    overlay.classList.remove("is-encouraged", "is-discouraged");
    image?.classList.remove("celebrating", "feeling-sad");

    if (react && image && mood && title && message) {
      react.onclick = () => {
        reaction = reaction === "happy" ? "sad" : "happy";
        const isHappy = reaction === "happy";
        const illustration = capybaraMoods[isHappy ? "loving" : "crying"];

        overlay.classList.toggle("is-encouraged", isHappy);
        overlay.classList.toggle("is-discouraged", !isHappy);
        image.src = illustration.src;
        image.alt = illustration.alt;
        image.classList.toggle("celebrating", isHappy);
        image.classList.toggle("feeling-sad", !isHappy);
        mood.textContent = isHappy ? "happy little wiggle" : "a little blue";
        title.textContent = isHappy
          ? "The capybara feels loved."
          : "Aw, the capybara feels a little sad.";
        message.textContent = isHappy
          ? "That little heart made its day!"
          : "A little encouragement would cheer it up.";
        react.textContent = isHappy
          ? "Take back encouragement ↶"
          : "Send a little encouragement ♡";
        react.setAttribute("aria-pressed", String(isHappy));
        toast(
          isHappy
            ? "The capybara got some encouragement."
            : "The capybara would love a little heart again.",
          isHappy ? "loving" : "crying"
        );
      };
    }

    timer = window.setInterval(() => {
      value = Math.min(100, value + 1.1 + Math.random() * 1.1);
      progress.style.width = value + "%";
      percent.textContent = `${Math.round(value)}%`;

      const nextStage = Math.min(
        stages.length - 1,
        Math.floor(value / (100 / stages.length))
      );
      if (nextStage !== stage && reaction === null) {
        stage = nextStage;
        applyStage(stage);
      }

      if (value >= 100) {
        const elapsed = Date.now() - startedAt;
        window.clearInterval(timer);
        window.setTimeout(finish, Math.max(400, minimumDuration - elapsed));
      }
    }, 140);
  }

  return { toast, showLoader };
})();
