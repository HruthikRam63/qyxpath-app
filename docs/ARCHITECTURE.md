# QyxPath Frontend — Architecture

## 1. Rendering model

`static` asset paths and Jinja includes in `templates/index.html` indicate a Flask/Jinja rendering model. The main template assembles the intro fragment and the application shell, then includes the five app views inside `<main>`.

The browser receives one document containing all views. Navigation toggles the `.active` class; it does not load a separate HTML page for each view.

## 2. Template composition

`templates/index.html`:
- Includes `views/home.html` before the app frame.
- Defines the top bar and top navigation.
- Includes Workspace, Results, History, Guide, and Settings inside `#app-shell`.
- Defines the footer, loader overlay, and toast notification markup.
- Loads JavaScript in this order: `theme.js`, `components.js`, `navigation.js`, `app.js`, `settings.js`, `intro.js`.

The view fragments use stable IDs such as `#view-workspace`, `#view-results`, `#view-history`, `#view-guide`, and `#view-settings`. The JavaScript depends on these IDs.

## 3. Stylesheet layers

| File | Responsibility |
|---|---|
| `static/css/theme.css` | CSS custom properties, light/dark palettes, font-family variables, reduced-motion and high-contrast overrides |
| `static/css/layout.css` | Base reset, intro layout, app shell, top bar, main grids, view layout and shared page positioning |
| `static/css/components.css` | Shared buttons, panels, badges, notifications, loader, inputs, code display, focus styles and component behavior |
| `static/css/style.css` | Final visual refinements, glass frame, typography adjustments, responsive/density overrides, page-specific finish rules |
| `static/css/pages/home.css` | Intro and app-frame sizing, transitions, desktop/mobile frame behavior and intro responsive layout |
| `static/css/pages/workspace.css` | Workspace input panels and responsive input grid |
| `static/css/pages/results.css` | Results layout and desktop scrolling |
| `static/css/pages/history.css` | History panel sizing and internal scrolling |
| `static/css/pages/guide.css` | Guide cards, validation note and desktop scrolling |
| `static/css/pages/settings.css` | Settings tabs, panes, setting rows and responsive layout |

`index.html` loads theme, layout, components, and style first, followed by the six page stylesheets.

## 4. JavaScript modules

### `static/js/theme.js`
Creates `window.QyxTheme`. Reads `qyxpath-theme`, resolves `system` using `matchMedia("(prefers-color-scheme: dark)")`, sets `document.documentElement.dataset.theme`, updates theme-toggle glyphs and theme-choice active states, and persists the selected theme.

### `static/js/components.js`
Creates `window.QyxUI` with `toast()` and `showLoader()`. It maps capybara mood names to image paths, updates toast content, auto-hides notifications after 4.2 seconds, and runs the staged loader animation. The loader is a timed visual sequence; it does not perform locator processing.

### `static/js/navigation.js`
Creates `window.QyxNavigation.showView(name)`. It toggles `.active` on `.view` elements and top-nav links, scrolls to the top, and dispatches `qyxpath-settings-open` when Settings is selected.

### `static/js/app.js`
Owns Workspace and preview behavior:
- Sample HTML/XPath values.
- HTML line-number and character-count updates.
- URL-only input warning.
- Input clearing and validation of required non-empty fields.
- Loader-to-preview callback.
- Simple XPath-to-CSS ID example.
- Language/framework snippet templates.
- In-memory history (maximum 15).
- Copy-to-clipboard handlers.
- `window.QyxApp.clearHistory()`.

The source comment explicitly says the output is preview-only and that backend integration should replace the preview functions.

### `static/js/settings.js`
Owns Settings pane switching and preference controls. It persists font size, density, reduced motion, and high contrast. Theme persistence is delegated to `theme.js`. Default language/framework changes update the Results selectors but are not persisted by this module.

### `static/js/intro.js`
Owns intro reveal timing, reduced-motion initial state, the Begin transition, and the return-to-intro transition through the wordmark link.

## 5. Main interaction flow

```text
Intro
  └─ Begin → App frame
                ├─ Workspace input
                │    └─ Generate → loader animation
                │                    └─ generatePreview()
                │                         ├─ update result text
                │                         ├─ add history entry
                │                         └─ show Results
                ├─ History → reopen an in-memory entry
                ├─ Guide → static usage guidance
                └─ Settings → appearance/accessibility/preferences/privacy/about
```

The loader callback eventually calls `generatePreview()`. That function does not call a backend; it uses the input XPath string as the displayed result.

## 6. State and persistence

| State | Location | Persistence |
|---|---|---|
| Selected theme | `localStorage` key `qyxpath-theme` | Persistent in this browser profile |
| Font size | `localStorage` key `qyxpath-font` | Persistent |
| Density | `localStorage` key `qyxpath-density` | Persistent |
| Reduced motion | `localStorage` key `qyxpath-motion` | Persistent |
| High contrast | `localStorage` key `qyxpath-contrast` | Persistent |
| Current HTML/XPath inputs | DOM textarea values | In-page only in supplied code |
| Preview history | `history` array in `app.js` | In-memory only; max 15 |
| Default language/framework | Settings controls and Results selectors | Applied to current controls; not stored by supplied code |

No supplied code writes HTML, XPath, or history to localStorage/sessionStorage.

## 7. Dependencies and integration boundary

The supplied frontend depends on:
- A template host that processes Jinja include statements.
- Static file serving at `/static/`.
- Browser support for the JavaScript APIs used, including `localStorage`, `matchMedia`, and Clipboard API (clipboard may be unavailable, and fallback guidance is shown).
- Google Fonts network access for the externally loaded font families.

No backend endpoint, request schema, API client, package manifest, or Flask startup file was included in this frontend handoff.
