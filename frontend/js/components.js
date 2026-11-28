/**
 * Shared UI components: toast notifications and the single capybara loader.
 * This module intentionally contains no locator or backend business logic.
 */
window.QyxUI = (() => {
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      () => toastEl.classList.remove("show"),
      2400
    );
  }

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
        title: "The capybara is on it.",
        message: "Getting your locator ideas ready.",
        image: "/static/assets/capybara-mascot.webp",
      },
      {
        mood: "tiny sniff…",
        title: "Checking the little details.",
        message: "A curious nose never misses much.",
        image: "/static/assets/capybara-curious.svg",
      },
      {
        mood: "almost there…",
        title: "One last gentle check.",
        message: "Taking a tiny stretch break.",
        image: "/static/assets/capybara-sleepy.svg",
      },
      {
        mood: "happy little wiggle",
        title: "Nearly ready!",
        message: "Your preview is almost here.",
        image: "/static/assets/capybara-happy.svg",
      },
    ];

    let value = 0;
    let stage = -1;
    let reactionIndex = 0;
    let timer;
    const startedAt = Date.now();
    const minimumDuration = 900;

    const reactions = [
      {
        image: "/static/assets/capybara-curious.svg",
        mood: "curious little helper",
        message: "Hmm... let's find that perfect locator!",
      },
      {
        image: "/static/assets/capybara-happy.svg",
        mood: "feeling encouraged",
        message: "Yay! Your capybara believes in you!",
      },
      {
        image: "/static/assets/capybara-sleepy.svg",
        mood: "taking a tiny break",
        message: "Slow and steady. We'll get there!",
      },
    ];

    function finish() {
      window.clearInterval(timer);
      overlay.classList.add("hidden");
      if (typeof done === "function") done();
    }

    overlay.classList.remove("hidden");
    progress.style.width = "0%";
    percent.textContent = "0%";

    if (title) title.textContent = stages[0].title;
    if (message) message.textContent = stages[0].message;
    if (mood) mood.textContent = stages[0].mood;
    if (image) image.src = stages[0].image;
    if (react) react.textContent = "Send a little encouragement ♡";

    if (react && image && mood && message) {
      react.onclick = () => {
        reactionIndex = (reactionIndex + 1) % reactions.length;
        const reaction = reactions[reactionIndex];
        image.classList.add("reacting");
        window.setTimeout(() => {
          image.src = reaction.image;
          mood.textContent = reaction.mood;
          message.textContent = reaction.message;
          image.classList.remove("reacting");
        }, 180);
        toast("Capybara received your encouragement 💗");
      };
    }

    timer = window.setInterval(() => {
      value = Math.min(100, value + 3 + Math.random() * 7);
      progress.style.width = value + "%";
      percent.textContent = `${Math.round(value)}%`;

      const nextStage = Math.min(3, Math.floor(value / 26));
      if (nextStage !== stage) {
        stage = nextStage;
        const stageData = stages[stage];
        if (mood) mood.textContent = stageData.mood;
        if (title) title.textContent = stageData.title;
        if (message) message.textContent = stageData.message;
        if (image) image.src = stageData.image;
      }

      if (value >= 100) {
        const elapsed = Date.now() - startedAt;
        window.clearInterval(timer);
        window.setTimeout(finish, Math.max(400, minimumDuration - elapsed));
      }
    }, 110);
  }

  return { toast, showLoader };
})();
