# QyxPath Frontend — Project Overview

## 1. What this frontend is

QyxPath is a browser interface for a locator-assistance workflow. A user provides an HTML context block and the original XPath for a target element. The interface then presents a locator-result screen and a code-snippet preview.

**Current implementation status:** this is a frontend preview, not a working locator engine. The JavaScript explicitly labels the result and generated code as preview-only. It does not parse the supplied HTML, validate XPath, count matches, test uniqueness, or call a backend.

The current flow is:

1. Intro screen
2. Workspace: enter HTML and original XPath
3. Loading animation
4. Results preview
5. History, Guide, or Settings as needed

## 2. Main screens

| Screen | Main purpose | Current behavior |
|---|---|---|
| Intro | Introduce QyxPath | Animated brand/scene reveal; theme toggle; “Let's begin” opens the app |
| Workspace | Collect HTML and original XPath | Text areas, line numbers, character count, sample input, clear input, preview generation |
| Results | Show a locator and code example | Displays the entered XPath, derives a simple `#id` CSS example only when the XPath contains an `@id` predicate, and shows language/framework-specific sample code |
| History | Reopen recent previews | In-memory list for the current page session, limited to 15 entries |
| Guide | Explain the intended workflow | Static instructions and an explicit note that validation is not yet connected |
| Settings | Change appearance/accessibility/workspace preferences | Theme, font size, density, motion, contrast, default code language/framework, and clear-session-history control |

The Results screen is a separate `.view` section in the main document. It is not a top-navigation item; users reach it from the Workspace action.

## 3. Current limitations

- No XPath or CSS parser/engine is present in the supplied frontend JavaScript.
- No HTML DOM parsing or matching is performed on the pasted HTML.
- No server request, Flask API call, authentication, or account system is implemented in the supplied frontend code.
- The CSS result is only a simple ID-based example; otherwise a placeholder is shown.
- Code snippets are illustrative text, not guaranteed executable output.
- History is held in a JavaScript array and is not persisted to localStorage.
- The frontend does not inspect a live website or browser DOM.

## 4. Technology and structure

The supplied `index.html` is a Flask/Jinja-style template: it uses `{% include %}` statements and `/static/...` asset paths. It expects the page fragments under `templates/views/`, stylesheets under `static/css/`, page styles under `static/css/pages/`, JavaScript under `static/js/`, and images under `static/assets/`.

The frontend uses:
- HTML sections and controls for the views.
- CSS files for theme tokens, shared layout/components, final visual styling, and page-specific rules.
- Vanilla JavaScript modules for navigation, intro transitions, settings, theme, UI components, and preview interactions.
- Google Fonts loaded from Google Fonts in the document head.
- `localStorage` for selected appearance/accessibility preferences only.

## 5. Running the frontend

The supplied files do not include a Flask application entry point, dependency file, or run script. Therefore, they do not establish a complete standalone run command.

The template must be served by a Flask/Jinja application (or another compatible template host) because the HTML contains Jinja `{% include %}` directives and root-relative `/static/...` paths. A plain double-click of `index.html` is not a verified run method.

Expected project placement based on the template references:

```text
project/
├── templates/
│   ├── index.html
│   └── views/
│       ├── home.html
│       ├── workspace.html
│       ├── results.html
│       ├── history.html
│       ├── guide.html
│       └── settings.html
└── static/
    ├── css/
    │   ├── theme.css
    │   ├── layout.css
    │   ├── components.css
    │   ├── style.css
    │   └── pages/
    │       ├── home.css
    │       ├── workspace.css
    │       ├── results.css
    │       ├── history.css
    │       ├── guide.css
    │       └── settings.css
    ├── js/
    │   ├── theme.js
    │   ├── components.js
    │   ├── navigation.js
    │   ├── app.js
    │   ├── settings.js
    │   └── intro.js
    └── assets/
        └── image files referenced by the HTML and JavaScript
```

This is the expected structure inferred from the template URLs and includes; the supplied files do not include the Flask route or configuration that renders it.

## 6. Verification status

The supplied source files were reviewed for their selectors, event handlers, state, storage calls, and asset references. They do not include automated tests, browser-test scripts, screenshots, or a test report. A user-reported Chrome check of the refined Settings layout is noted separately in `FRONTEND_ARCHITECTURE.md`; it is not independently evidenced by the code files.

## 7. Source-of-truth rule

This document describes only behavior visible in the supplied HTML, CSS, and JavaScript. Planned backend behavior is not described as implemented functionality.
