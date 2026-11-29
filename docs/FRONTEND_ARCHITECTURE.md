# QyxPath Frontend — File Map and Developer Notes

## 1. Expected frontend file tree

The template and static URLs in the supplied source imply this structure:

```text
templates/
├── index.html
└── views/
    ├── home.html
    ├── workspace.html
    ├── results.html
    ├── history.html
    ├── guide.html
    └── settings.html

static/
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
    └── referenced capybara images
```

The uploaded files were named `index(1).html`, `components(1).css`, and similar by the upload process. Those upload names are not the runtime paths. The template's `href` and `src` values are the source of truth for expected paths.

## 2. HTML ownership

| Template | Main element IDs/selectors | Responsibility |
|---|---|---|
| `views/home.html` | `#intro-screen`, `#intro-brand`, `#intro-content`, `#begin-button`, `.intro-art` | Intro and animated brand |
| `views/workspace.html` | `#view-workspace`, `#html-input`, `#xpath-input`, `#line-numbers`, `#html-count`, `#load-sample`, `#clear-input`, `#generate-button` | Input form and preview action |
| `views/results.html` | `#view-results`, `#result-xpath`, `#result-css`, `#language-select`, `#framework-select`, `#generated-code`, `#copy-code` | Locator and code preview |
| `views/history.html` | `#view-history`, `#history-list` | In-memory history rendering target |
| `views/guide.html` | `#view-guide` | Static usage guide |
| `views/settings.html` | `#view-settings`, `[data-settings-tab]`, `.settings-pane`, preference IDs | Settings interface |

`index.html` owns the shared top bar, navigation, app shell, footer, loader overlay, toast, stylesheet links, and script tags.

## 3. CSS file map

- `theme.css`: root variables, theme palettes, font variables, reduce-motion rules, high-contrast variables.
- `layout.css`: base document rules and primary structural layout.
- `components.css`: shared controls, panels, toast, loader, focus treatments and reusable component styling.
- `style.css`: finishing layer, glass frame, additional responsive and preference overrides.
- `pages/home.css`: intro and app-frame dimensions/scrolling/transitions.
- `pages/workspace.css`: Workspace panel/grid behavior.
- `pages/results.css`: Results view overflow behavior and code panel.
- `pages/history.css`: History panel flex/scroll behavior.
- `pages/guide.css`: Guide card and validation layout.
- `pages/settings.css`: Settings navigation, tabs, rows and responsive behavior.

Load order matters: `theme.css`, `layout.css`, `components.css`, `style.css`, then page CSS files. Later rules can override earlier rules.

## 4. JavaScript responsibilities and public globals

| Script | Public interface | Key behavior |
|---|---|---|
| `theme.js` | `window.QyxTheme.apply(theme)` | Applies and stores light/dark/system theme |
| `components.js` | `window.QyxUI.toast(message, mood)`, `window.QyxUI.showLoader(done)` | Toasts and staged loader |
| `navigation.js` | `window.QyxNavigation.showView(name)` | Switches active `.view` |
| `app.js` | `window.QyxApp.clearHistory()` | Workspace input, preview, result, history and clipboard logic |
| `settings.js` | No exported global | Settings tabs and persisted preferences |
| `intro.js` | No exported global | Intro animation and screen transitions |

Scripts are loaded in the order listed above in `index.html`. This order allows later modules to use globals established by earlier scripts.

## 5. Important selectors and state hooks

- View navigation: `[data-view-link]`, `.view`, `.view.active`.
- Settings tabs: `[data-settings-tab]`, `.settings-pane`, `.settings-pane.active`.
- Theme choice: `[data-theme-choice]`, `html[data-theme]`.
- Font size: `html[data-font]`.
- Density: `html[data-density]`.
- Reduced motion: `html.reduce-motion`.
- High contrast: `html.high-contrast`.
- History open buttons: `[data-open]`.
- Copy buttons: `.copy-locator[data-copy-target]`.

## 6. Preview implementation details

`app.js` stores a built-in sample:
- HTML containing a login form and email input.
- XPath `//input[@id='email']`.

When Generate is clicked:
1. It checks for URL-only input and empty required fields.
2. It calls `QyxUI.showLoader(generatePreview)`.
3. The loader runs a timed progress animation.
4. `generatePreview()` copies the original XPath string into the result field.
5. A regular expression looks for an `@id` predicate to create a simple CSS `#id` example.
6. A code string is built from the selected language/framework.
7. The preview is added to the in-memory history (maximum 15).
8. Results is shown.

This is a presentation flow. The pasted HTML is not parsed and does not influence locator selection in the current code.

## 7. Storage and clearing

The following keys are used:
- `qyxpath-theme`
- `qyxpath-font`
- `qyxpath-density`
- `qyxpath-motion`
- `qyxpath-contrast`

History is an in-memory array inside `app.js`; it is not a storage key. The Clear history button calls `QyxApp.clearHistory()`, which replaces that array with an empty array and rerenders the empty state.

No “clear all browser data” operation is implemented. Clearing history does not remove saved theme, font, density, motion, or contrast preferences.

## 8. Running and checking

The uploaded frontend files do not include `app.py`, `requirements.txt`, a package manifest, a Flask route, or automated test files. The HTML is a Jinja template and expects a server to resolve its includes and serve `/static/` paths.

To run it, place the files in the expected template/static structure and use the project's existing Flask entry point. The exact command depends on that entry point and is not documented by the supplied frontend files.

No automated browser test suite or test evidence was included. The source supports manual checks of the user interactions listed in `SRS.md`. A Chrome Settings-layout check was reported by the developer, but no screenshot, recording, or test log was included in this upload.

## 9. Gaps to resolve before backend integration

1. Confirm all referenced image files exist at the exact `/static/assets/...` paths.
2. Confirm the Flask template names and route that render `index.html`.
3. Decide whether default language/framework should persist; current settings code only copies them to the Results selectors.
4. Reconcile the Settings keyboard-support copy with actual keyboard behavior; no Escape key handler is present.
5. Replace preview-only generation with backend integration and real parsing/validation.
6. Decide whether history should remain session-only or become persistent.
7. Add automated tests and record browser/viewport coverage when those checks are performed.
