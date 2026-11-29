# QyxPath Frontend — UI/UX Design Notes

## 1. Visual direction

The interface uses a warm, capybara-themed visual identity with a centered glass-style application frame. The intro has a larger illustrated scene; the application uses a compact brand mark, top navigation, page content, and footer.

The app frame is `.app-glass-frame`. `style.css` gives it a translucent background, backdrop blur, rounded border, and shadow. Dark mode has a separate frame and panel treatment.

## 2. Colour themes

### Light
The root palette in `theme.css` uses a warm blush background (`#f7e6e2`), dark brown text (`#321817`), and warm red accent (`#bd3028`).

### Dark
`html[data-theme="dark"]` switches to a near-black background (`#090a0d`), light text, muted blue/brown supporting colours, and coral accent (`#ff7468`).

### System
The theme module reads the operating-system preference through `matchMedia`. When System is selected, the resolved theme is applied to the root `data-theme` attribute. The selected preference is stored as `system`, while the CSS receives the resolved `light` or `dark` value.

## 3. Typography

`theme.css` declares these font variables and `index.html` loads the corresponding Google Fonts:
- Oregano — `--font-primary`
- Tangerine — `--font-heading`
- Quintessential — `--font-emphasis`
- Crafty Girls — `--font-friendly`
- DM Mono — `--font-code`

The base body font uses Oregano. Tangerine is used for selected brand/display elements such as `.qp-mark` and `.wordmark`, plus selected decorative headings. Quintessential is used by selected action buttons and emphasis elements. Crafty Girls appears only on selected friendly/decorative copy. DM Mono is used for code-oriented labels and output.

The variables are declared centrally, but not every element uses every font. Most component typography inherits the body font unless a selector explicitly assigns a font variable.

## 4. Layout and responsive behavior

- The desktop app frame is centered and constrained by viewport width/height in `pages/home.css`.
- At widths of 650px and below, the frame becomes nearly full-width and allows natural vertical growth.
- At 850px and below, Workspace columns stack and Settings navigation becomes a horizontal row.
- At 650px and below, Settings rows stack their label and control.
- Short desktop viewports have additional compact layout rules in `home.css`, `workspace.css`, and `style.css`.

### Intended scrolling
- On desktop, the outer app frame is clipped to its frame dimensions.
- The main shell is arranged as a flex column and hides outer vertical overflow.
- Workspace is designed to fit the app shell; its editor controls have their own sizing.
- Results and Guide can scroll within their active view on desktop.
- History is a flex column with its history panel scrolling internally.
- Intro content can scroll internally on desktop when needed.
- On mobile, the frame can grow vertically; normal page scrolling is expected.

Exact behavior can still vary with browser viewport, zoom, font loading, and content length.

## 5. Font size and density

Font size is applied through `html[data-font]`:
- `small`
- `normal` (default when no stored value exists)
- `large`

The CSS scales the body font and adjusts root sizing at responsive breakpoints.

Density is applied through `html[data-density]`:
- `comfortable` (default when no stored value exists)
- `compact`

Compact mode reduces gaps, padding, panel spacing, and some card/setting-row dimensions across Workspace, Results, Guide, History, and Settings. It is not a separate layout mode; it is a spacing override.

## 6. Accessibility and keyboard interaction

- Focus-visible outlines are provided for buttons, links, inputs, textareas, and selects.
- The Settings screen exposes Reduce animations and High contrast toggles.
- Reduced motion is represented by `html.reduce-motion`; theme CSS reduces animation/transition durations and disables smooth scrolling. Intro JavaScript also skips the staged reveal when the operating system requests reduced motion.
- High contrast changes text and border tokens for light and dark themes.
- The loader uses a polite status live region.
- Toast text uses `role="status"`, `aria-live="polite"`, and `aria-atomic="true"`.
- Some decorative capybara images have empty alt text; functional images in the loader/toast receive mood-specific alt text.

The Settings page states that Tab, Enter, and Escape are supported. The supplied scripts contain no explicit `keydown`/Escape handler. Standard native keyboard operation is available for buttons, links, selects, checkboxes, and details/summary controls, but a custom Escape behavior is not evidenced.

## 7. Capybara imagery

The supplied markup and JavaScript reference these assets:
- `capybara-logo.png` — intro mark and top-bar brand.
- `capybara-study.webp` — intro scene.
- `01_detective.png` — Workspace tip.
- `02_cozy.png` — initial toast image.
- `01_detective.png` through `20_growing-isolated.png` / related mood files — loader and notification moods.
- `17_reading-isolated.png` — Guide note.
- `20_growing-isolated.png` — About panel.
- `19_meditating-isolated.png` — initial loader image.

`components.js` defines 20 named moods: detective, cozy, coding, cheerful, sleepy, crying, frustrated, thinking, idea, bath, loving, cookie, celebrating, confident, sick, rainy, reading, excited, meditating, and growing.

**Asset gap:** the supplied upload list did not include the actual image files. The source references `/static/assets/capybara-logo.png`, `/static/assets/capybara-study.webp`, and the mood PNGs, but their presence and exact filenames in the project folder could not be verified from this handoff. Check that the files exist at those exact paths. The earlier reaction-pack export used some filenames with `-isolated` suffixes; the current code expects the exact names shown in `components.js`.

## 8. Settings state reported by the developer

The developer reports that the refined Settings layout was checked in Chrome with Dark theme, Normal font size, and Compact density selected, and that those saved values were left unchanged. This is recorded as user-provided testing context, not independently verified by the supplied source files or a browser recording.

The code defaults differ when there are no saved values: theme defaults to Light, font size to Normal, and density to Comfortable.
