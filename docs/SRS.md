# QyxPath Frontend — Software Requirements and Current Behavior

## 1. Scope

This document records the frontend requirements represented by the supplied implementation. It is not a specification for the future locator engine.

## 2. Functional behavior

### 2.1 Intro screen

- Render the QyxPath brand, short product description, feature points, and capybara scene.
- Provide a theme toggle.
- The “Let's begin” button hides the intro and reveals the application frame.
- The home/wordmark link returns from the application frame to the intro.

Relevant elements: `#intro-screen`, `#intro-theme-toggle`, `#intro-brand`, `#intro-content`, `#begin-button`, `.intro-art`, `#app-frame`, and `[data-home-link]`.

### 2.2 Workspace

- Accept HTML context in `#html-input`.
- Accept an original XPath in `#xpath-input`.
- Update line numbers and HTML character count as the HTML textarea changes.
- Load a built-in example through `#load-sample`.
- Clear both inputs through `#clear-input`.
- Prevent preview generation when either required input is blank.
- Warn when the HTML field contains only a URL.
- Start the animated loader and then show a preview.

The source does not validate that the XPath actually identifies an element in the HTML.

### 2.3 Results

- Show the supplied XPath in `#result-xpath`.
- If the XPath string contains an `@id='value'` or `@id="value"` predicate, show `#value` in `#result-css`.
- Otherwise show the CSS placeholder comment.
- Provide copy controls for the displayed XPath, CSS text, and code text.
- Allow Python, Java, or C# and Selenium or Playwright to be selected for the snippet preview.
- Provide a Back to input control.

The six language/framework combinations are string templates. The source comments label them preview-only; there is no code compilation or execution.

### 2.4 History

- Add each generated preview to an in-memory array.
- Keep at most 15 entries.
- Display the XPath and a local time label for each entry.
- Reopen an entry by restoring its HTML and XPath into the Workspace and displaying the saved preview.
- Clear the list through the Settings privacy pane.

History is not stored in browser storage. Reloading the page resets the array.

### 2.5 Guide

The Guide provides static instructions for copying HTML, copying the original XPath, and reviewing locator ideas. It lists checks expected from a future validation engine, but the UI explicitly says the pasted HTML is not yet validated.

### 2.6 Settings

Settings contains five panes:
- Appearance
- Accessibility
- Preferences
- Privacy & data
- About QyxPath

Available controls:
- Theme: Light, Dark, System
- Font size: Small, Normal, Large
- Density: Comfortable, Compact
- Reduce animations
- High contrast
- Default code language: Python, Java, C#
- Default framework: Selenium, Playwright
- Clear session history

The default language/framework controls update the corresponding selectors on the Results screen. The supplied code does not persist these defaults in localStorage.

## 3. Non-functional behavior visible in source

### Responsive layout
- The primary responsive breakpoints include 850px and 650px.
- Workspace input columns stack at 850px and below.
- Settings navigation changes from a vertical column to a horizontally scrollable row at 850px and below.
- Settings rows become single-column at 650px and below.
- Desktop shell sizing and view scrolling are controlled by `home.css` and the page-specific CSS.

### Accessibility-related behavior
- Focus-visible outlines are defined for interactive controls.
- Several controls have accessible labels or live-region semantics.
- The loader overlay uses `role="status"` and `aria-live="polite"`.
- Toast copy uses a polite live region.
- Reduced-motion preference is applied through a root class and CSS overrides.
- The Settings copy claims Tab, Enter, and Escape support, but the supplied JavaScript does not implement a dedicated Escape-key handler. Native keyboard behavior may still apply to standard controls; custom Escape behavior is not verified.

### Privacy and browser storage
- `qyxpath-theme`, `qyxpath-font`, `qyxpath-density`, `qyxpath-motion`, and `qyxpath-contrast` are read from/written to `localStorage`.
- HTML, XPath, and preview history are held in page memory by `app.js`; no localStorage/sessionStorage write for those values appears in the supplied JavaScript.
- The Clear history control empties the in-memory history array. It does not clear appearance preferences or browser storage.
- The Privacy pane describes input as remaining in the active page session. That matches the current in-memory implementation, but the frontend source alone cannot make claims about browser extensions, hosting logs, or server-side behavior outside this frontend.

## 4. Out of scope / not implemented

The supplied frontend does not establish:
- XPath parsing or validation.
- CSS selector generation beyond the simple ID example.
- Match counts or uniqueness checks.
- Dynamic attribute risk analysis.
- Backend/API integration.
- Persistent history.
- Export functionality.
- Live browser inspection or element highlighting.
- User accounts or authentication.

## 5. Acceptance checks supported by the source

The following can be manually checked in a browser when the app is served through its intended template host:
1. Intro transitions into the app and the home link returns to it.
2. Navigation switches between Workspace, History, Guide, and Settings.
3. HTML line numbers and character count update.
4. Sample and Clear controls update both input fields.
5. Empty inputs and URL-only HTML block preview generation with a toast.
6. Generate opens the loader and then Results.
7. XPath/CSS/code copy buttons attempt clipboard writes and show success/fallback notifications.
8. History entries reopen the saved preview; Clear history empties the list.
9. Theme/font/density/accessibility preferences apply and the persisted settings are restored on reload.
10. Settings panes and default language/framework controls work.

These are source-derived test suggestions, not a statement that all checks were executed.
