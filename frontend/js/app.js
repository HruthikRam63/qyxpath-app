/**
 * Main application state and workspace interactions.
 * Current XPath/CSS/snippet output is explicitly preview-only UI behavior.
 * Backend integration should replace displaySavedResult(), result(), and
 * updateCode() while preserving these DOM-facing functions.
 */
(() => {
  const html = document.getElementById("html-input");
  const xpath = document.getElementById("xpath-input");
  const lines = document.getElementById("line-numbers");
  const count = document.getElementById("html-count");
  const hist = document.getElementById("history-list");
  const histCount = document.getElementById("history-count");
  const returnBtn = document.getElementById("return-to-results");

  if (!html || !xpath || !lines || !count || !hist || !histCount) return;

  const sample =
    '<div class="login-form">\n  <label for="email">Email</label>\n  <input id="email" type="text" name="email" placeholder="Enter email">\n  <button type="submit">Continue</button>\n</div>';
  const sampleXPath = "//input[@id='email']";
  let history = [];
  let lastGenerated = null;

  function updateLineNumbersAndCount() {
    const lineCount = Math.max(1, html.value.split("\n").length);
    lines.textContent = Array.from(
      { length: lineCount },
      (_, index) => index + 1
    ).join("\n");
    count.textContent = `${html.value.length.toLocaleString()} characters`;
    syncReturnButton();
  }

  function escapeHtml(value) {
    return String(value).replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character]
    );
  }

  function syncReturnButton() {
    if (!returnBtn) return;
    const unchanged =
      lastGenerated !== null &&
      html.value === lastGenerated.html &&
      xpath.value === lastGenerated.xpath;
    returnBtn.classList.toggle("hidden", !unchanged);
  }

  function renderHistory() {
    histCount.textContent = String(history.length);
    if (history.length === 0) {
      hist.innerHTML =
        '<div class="empty-state"><img class="empty-state-mascot" src="/static/assets/05_sleepy.png" alt=""><h2>No locators yet</h2><p>Your generated previews will appear here.</p></div>';
      return;
    }

    hist.innerHTML = history
      .map(
        (item, index) =>
          `<div class="history-entry"><div><code>${escapeHtml(item.xpath)}</code><small>Preview ${index + 1} · ${item.time}</small></div><button class="text-button" data-open="${index}" type="button">Open preview ↗</button></div>`
      )
      .join("");

    hist.querySelectorAll("[data-open]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = history[Number(button.dataset.open)];
        if (!item) return;
        html.value = item.html;
        xpath.value = item.xpath;
        updateLineNumbersAndCount();
        lastGenerated = { html: item.html, xpath: item.xpath };
        displaySavedResult(item.xpath);
        QyxNavigation.showView("workspace");
        syncReturnButton();
        QyxUI.toast("Your saved preview is ready to continue.", "growing");
      });
    });
  }

  function updateCodePreview() {
    const resultXPath = document.getElementById("result-xpath");
    const language = document.getElementById("language-select");
    const framework = document.getElementById("framework-select");
    const output = document.getElementById("generated-code");
    if (!resultXPath || !language || !framework || !output) return;

    const locator = resultXPath.textContent;
    let code = "";
    if (language.value === "python" && framework.value === "selenium") {
      code = `# Preview only — code generation is not connected yet.\nelement = driver.find_element(By.XPATH, "${locator}")`;
    } else if (language.value === "python" && framework.value === "playwright") {
      code = `# Preview only — code generation is not connected yet.\npage.locator("xpath=${locator}")`;
    } else if (language.value === "java" && framework.value === "selenium") {
      code = `// Preview only\nWebElement element = driver.findElement(By.xpath("${locator}"));`;
    } else if (language.value === "java" && framework.value === "playwright") {
      code = `// Preview only\nLocator element = page.locator("xpath=${locator}");`;
    } else if (language.value === "csharp" && framework.value === "selenium") {
      code = `// Preview only\nvar element = driver.FindElement(By.XPath("${locator}"));`;
    } else if (language.value === "csharp" && framework.value === "playwright") {
      code = `// Preview only\nvar element = page.Locator("xpath=${locator}");`;
    }
    output.textContent = code;
  }

  function displaySavedResult(locator) {
    const resultXPath = document.getElementById("result-xpath");
    const resultCss = document.getElementById("result-css");
    if (!resultXPath || !resultCss) return;

    const idMatch = locator.match(/@id\s*=\s*['"]([^'"]+)['"]/);
    resultXPath.textContent = locator;
    resultCss.textContent = idMatch
      ? `#${idMatch[1]}`
      : "/* CSS suggestion will be generated by the engine */";
    updateCodePreview();
  }

  function showResults() {
    if (window.QyxNavigation) {
      QyxNavigation.showView("results");
    }
  }

  function generatePreview() {
    const locator = xpath.value.trim();
    lastGenerated = { html: html.value, xpath: locator };
    displaySavedResult(locator);
    history.unshift({
      html: html.value,
      xpath: locator,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    history = history.slice(0, 15);
    renderHistory();
    syncReturnButton();
    showResults();
    QyxUI.toast("Your locator preview is ready.", "celebrating");
  }

  let warnedUrl = "";

  function warnIfUrlOnly() {
    const value = html.value.trim();
    const containsUrlOnly = /^(?:https?:\/\/|www\.)\S+$/i.test(value);
    if (!containsUrlOnly) {
      warnedUrl = "";
      return false;
    }

    if (warnedUrl !== value) {
      QyxUI.toast(
        "Paste the page's HTML here; a URL by itself is not enough for this preview.",
        "thinking"
      );
      warnedUrl = value;
    }
    return true;
  }

  html.addEventListener("input", updateLineNumbersAndCount);
  html.addEventListener("change", () => {
    if (!warnIfUrlOnly() && html.value.trim()) {
      QyxUI.toast("HTML context received. The capybara is taking a closer look.", "cheerful");
    }
  });
  xpath.addEventListener("input", syncReturnButton);
  xpath.addEventListener("change", () => {
    if (xpath.value.trim()) {
      QyxUI.toast("Your original XPath is ready to review.", "confident");
    }
  });

  document.getElementById("load-sample")?.addEventListener("click", () => {
    html.value = sample;
    xpath.value = sampleXPath;
    updateLineNumbersAndCount();
    QyxUI.toast("Sample HTML and XPath are in place.", "excited");
  });

  document.getElementById("clear-input")?.addEventListener("click", () => {
    html.value = "";
    xpath.value = "";
    updateLineNumbersAndCount();
    warnedUrl = "";
    QyxUI.toast("Your workspace inputs have been cleared.", "bath");
  });

  document.getElementById("generate-button")?.addEventListener("click", () => {
    if (warnIfUrlOnly()) return;
    if (!html.value.trim() || !xpath.value.trim()) {
      QyxUI.toast("Add HTML context and an original XPath first.", "thinking");
      return;
    }
    QyxUI.showLoader(generatePreview);
  });

  document.getElementById("back-to-input")?.addEventListener("click", () => {
    QyxNavigation.showView("workspace");
  });

  returnBtn?.addEventListener("click", () => {
    const unchanged =
      lastGenerated !== null &&
      html.value === lastGenerated.html &&
      xpath.value === lastGenerated.xpath;
    if (unchanged) {
      showResults();
    } else {
      syncReturnButton();
      QyxUI.toast(
        "Your input changed. Generate a fresh preview before returning to results.",
        "frustrated"
      );
    }
  });

  document.querySelectorAll(".copy-locator").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent);
        const mood =
          button.dataset.copyTarget === "result-css" ? "confident" : "cookie";
        const label =
          button.dataset.copyTarget === "result-css" ? "CSS selector" : "XPath";
        QyxUI.toast(`${label} copied to your clipboard.`, mood);
      } catch (error) {
        QyxUI.toast(
          "Clipboard access is unavailable. Select and copy the text instead.",
          "sick"
        );
      }
    });
  });

  ["language-select", "framework-select"].forEach((id) => {
    document
      .getElementById(id)
      ?.addEventListener("change", updateCodePreview);
  });

  document.getElementById("copy-code")?.addEventListener("click", async () => {
    const output = document.getElementById("generated-code");
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output.textContent);
      QyxUI.toast("Code example copied to your clipboard.", "coding");
    } catch (error) {
      QyxUI.toast(
        "Clipboard access is unavailable. Select and copy the code instead.",
        "sick"
      );
    }
  });

  window.QyxApp = {
    clearHistory: () => {
      history = [];
      renderHistory();
    },
  };

  updateLineNumbersAndCount();
  renderHistory();
})();