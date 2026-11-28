# QyxPath — Frontend Architecture

**Last updated:** 29 November 2026

## 1. Purpose

This document explains how the current QyxPath frontend is organised.

The frontend is a single-page application built with HTML, CSS and Vanilla JavaScript. The goal of separating files is to make it easier to find the code responsible for a particular part of the interface.

This is the structure currently used by the project. It describes the implementation as it exists now, not a proposed framework migration.

## 2. Folder Structure

```text
frontend/
│   index.html
│
├───assets/
│       capybara-curious.svg
│       capybara-happy.svg
│       capybara-mascot.webp
│       capybara-sleepy.svg
│       capybara-study.webp
│
├───css/
│       theme.css
│       layout.css
│       components.css
│       style.css
│
└───js/
        app.js
        components.js
        intro.js
        navigation.js
        settings.js
        theme.js
```

## 3. HTML Entry Point

### `index.html`

This is the only HTML page in the current frontend.

It contains the markup for:

- Intro screen.
- Main application frame.
- Top navigation.
- Workspace.
- Results.
- History.
- Guide.
- Settings.
- Loading overlay.
- Toast notification.

The page loads the CSS files in this order:

1. `theme.css`
2. `layout.css`
3. `components.css`
4. `style.css`

The JavaScript files are loaded near the end of the page in this order:

1. `theme.js`
2. `components.js`
3. `navigation.js`
4. `app.js`
5. `settings.js`
6. `intro.js`

The order matters because some modules expose small shared objects that later modules use.

## 4. CSS File Responsibilities

### `css/theme.css`

This file contains the design tokens and theme-level settings.

It defines:

- Light theme variables.
- Dark theme variables.
- Font variables.
- Background and surface colours.
- Text colours.
- Accent colours.
- Borders and shadows.
- Reduced-motion rules.
- High-contrast overrides.

Current font roles:

- Oregano — primary interface font.
- Tangerine — brand and selected display headings.
- Quintessential — selected buttons and emphasis labels.
- DM Mono — code and locator text.

When changing a shared colour or font role, start here rather than adding one-off values throughout the stylesheets.

### `css/layout.css`

This file controls the structure and positioning of the application.

It contains rules for:

- Base page layout.
- Intro screen layout.
- Main application frame.
- Top bar and navigation positioning.
- Workspace and results grids.
- View spacing.
- Responsive breakpoints.
- Small-screen layout adjustments.

Use this file when changing the position, width, grid or overall spacing of a section.

### `css/components.css`

This file contains reusable interface styles.

Examples include:

- Buttons.
- Navigation links.
- Panels and cards.
- Inputs and text areas.
- Badges and labels.
- Loader elements.
- Toast notifications.
- Shared hover and focus states.

Use this file when a style belongs to a reusable component rather than one specific page.

### `css/style.css`

This file contains page-specific visual finishing.

It currently includes:

- Intro artwork and image presentation.
- Theme-specific visual adjustments.
- Glass-frame appearance.
- Page-level polish and supporting effects.
- Some responsive and reduced-motion refinements.

Before adding a rule here, check whether it belongs in the theme, layout or reusable component stylesheet instead.

## 5. JavaScript File Responsibilities

### `js/theme.js`

This module manages the light, dark and system appearance preference.

It:

- Reads the saved theme from `localStorage`.
- Resolves the system theme when selected.
- Updates the root `data-theme` attribute.
- Updates the theme toggle controls.
- Responds to operating-system theme changes.
- Exposes `window.QyxTheme.apply()` for other UI controls.

### `js/components.js`

This module contains shared UI behaviour.

It currently provides:

- Toast notifications.
- The capybara loading overlay.
- Loader progress and message changes.
- Capybara expression changes.
- The encouragement/reaction interaction.

It exposes the shared UI helpers through `window.QyxUI`.

This file should not contain XPath-generation or backend business logic.

### `js/navigation.js`

This module switches between the main application views.

It:

- Reads controls with `data-view-link`.
- Activates the matching `.view` section.
- Updates the active top navigation link.
- Scrolls to the top when changing views.
- Notifies the settings module when Settings is opened.

It exposes `window.QyxNavigation.showView()` so other modules can navigate without duplicating the view-switching logic.

### `js/app.js`

This module manages the current workspace and preview interactions.

It currently handles:

- HTML and XPath input fields.
- HTML line numbers and character count.
- Sample HTML and sample XPath.
- Clear input action.
- Preview generation.
- Preview result display.
- Language and framework selection for the snippet preview.
- Copy actions.
- Temporary preview history.
- Returning between Workspace and Results.
- Keeping the return-to-results action hidden when the input has changed since the last preview.

The current locator and code output is preview-only. Real parsing, locator generation and validation should be connected here through a backend API or a clearly separated API module.

### `js/settings.js`

This module manages the settings tabs and user preferences.

It currently handles:

- Settings tab switching.
- Theme choice buttons.
- Font-size preference.
- Layout-density preference.
- Reduced-motion preference.
- High-contrast preference.
- Default language and framework selections.
- Clearing the current preview history.
- Saving and restoring supported preferences through `localStorage`.

Font size is applied to the root HTML element so that `rem`-based sizing can respond throughout the interface.

### `js/intro.js`

This module controls the introduction sequence.

It:

- Animates the Q/P mark.
- Reveals the QyxPath wordmark.
- Moves the brand into its settled position.
- Reveals the intro content and artwork.
- Handles the “Let's begin” action.
- Opens the main application frame.
- Uses a settled state when reduced motion is requested.

## 6. Shared JavaScript Namespaces

The current modules use a small number of shared browser globals:

| Namespace | Owner | Purpose |
|---|---|---|
| `QyxTheme` | `theme.js` | Apply theme choices |
| `QyxUI` | `components.js` | Toast and loader helpers |
| `QyxNavigation` | `navigation.js` | Switch application views |
| `QyxApp` | `app.js` | Workspace and preview actions |

Before creating another global object, check whether the functionality belongs in one of these existing modules.

## 7. How to Make a Frontend Change

When adding or changing a UI feature:

1. Find the existing HTML element in `index.html`.
2. Decide whether the change affects layout, a reusable component or page-specific styling.
3. Put the CSS in the file that owns that responsibility.
4. Put the JavaScript behaviour in the module responsible for that feature.
5. Check that required elements exist before attaching event listeners.
6. Test the feature in both light and dark themes.
7. Check keyboard focus and reduced-motion behaviour where relevant.
8. Verify the affected screen at the required viewport sizes.

Avoid placing large blocks of CSS or JavaScript inline in `index.html`.

## 8. Backend Integration

The current `app.js` displays preview results. When the Flask API is ready, the frontend should send the HTML and original XPath to the backend.

The planned request is:

```http
POST /api/generate
Content-Type: application/json
```

```json
{
  "html": "<html context>",
  "original_xpath": "//input[@id='email']"
}
```

The API response should be passed to a rendering function that updates the existing result areas.

Important points:

- Keep API communication separate from presentation where practical.
- Show a loading state while waiting for the response.
- Handle failed requests and invalid responses.
- Preserve the user's input if generation fails.
- Use `textContent` for plain text returned by the backend.
- Do not insert untrusted backend values into `innerHTML` without proper escaping.

The final API response shape will be documented when the backend endpoint is implemented.

## 9. Current Verification

The frontend was checked in a desktop browser at a viewport of 1294 × 706.

The Workspace, Results, History, Guide and Settings views were checked within the shared application frame. Font-size and density combinations, including Large + Comfortable and Large + Compact, were also checked.

JavaScript syntax and `git diff --check` were reported as passing during the current frontend milestone.

This verification is limited to the checks described above. It should not be treated as proof that every mobile browser, accessibility scenario or backend integration has been tested.

## 10. Current Limitations

- Locator generation is still preview behaviour.
- XPath and CSS validation are not connected to a real engine.
- Code snippets are examples, not verified executable output.
- Preview history is held in JavaScript memory and is not persistent.
- Live webpage inspection and element highlighting are not available.
- The current desktop verification does not replace a separate mobile test.

## 11. Frontend Maintenance Principle

Each file should have a clear reason to exist. When changing the project, I will try to keep the HTML structure, CSS presentation and JavaScript behaviour separate and easy to follow.
