# QyxPath — UI/UX Design

**Last updated:** 29 November 2026

## 1. Design Goal

I want QyxPath to feel like a small, thoughtful developer product rather than a generic form or an IDE clone.

The interface should look polished, but it should also be easy to understand. A person who is new to XPath should be able to work out what to paste and what to do next.

The visual design is an important part of the project. It should make the tool pleasant to use without hiding the actual work behind decoration.

## 2. Design Direction

The current design uses:

- A clean single-page application.
- A centered liquid-glass frame for the main application.
- A simple top navigation instead of a left sidebar.
- Soft surfaces, rounded panels and subtle background lighting.
- A warm red colour direction in light mode.
- A near-black colour direction in dark mode.
- A capybara mascot used in the introduction and loading experience.
- Gentle transitions, with support for reduced motion.

The design should remain readable and should not become crowded with unnecessary cards or effects.

## 3. Application Screens

The application currently has an introductory screen followed by five main views.

### 3.1 Intro screen

Purpose: Introduce the product and give users a clear starting point.

Current elements:

- Animated Q/P mark and QyxPath wordmark.
- Introductory message: “Find the right element. Keep your tests happy.”
- Short explanation of the tool.
- Capybara coding-scene artwork.
- “Let's begin” action.
- Theme toggle.

The intro animation should settle into the application without making the user wait unnecessarily. Reduced-motion preferences should be respected.

### 3.2 Workspace

Purpose: Collect the HTML and original XPath.

Current elements:

- “Build your locator” heading.
- HTML context input.
- Original XPath input.
- Line numbers and character count for the HTML input.
- Sample HTML loading action.
- Clear action.
- Generate locators action.
- A small capybara tip.

The HTML area should have enough space for a useful section of markup. The XPath field should remain easy to find.

### 3.3 Results

Purpose: Show the layout in which locator suggestions and code will appear.

Current preview elements include:

- Suggested XPath.
- CSS selector example.
- Copy actions.
- Validation preview.
- Code snippet preview.
- Language and framework selectors.
- Back-to-input navigation.

At this stage, the displayed locator and validation content is preview data. The real locator engine will replace it after backend integration.

The interface should eventually make the difference between a unique match, multiple matches, no match and invalid syntax easy to understand.

### 3.4 History

Purpose: Let users revisit earlier preview generations.

The current view provides an empty state and a list of preview entries when available. The current history is held in JavaScript memory and is not persistent across reloads.

Search, persistent storage, delete and export behaviour can be added when the history feature is developed further.

### 3.5 Guide

Purpose: Help users understand the basic workflow.

The guide is organised as simple steps:

1. Copy the HTML around the element.
2. Copy its original XPath from DevTools.
3. Generate and review locator ideas.

It also includes a short capybara note. Instructions should use plain language and avoid assuming that the user already knows XPath terminology.

### 3.6 Settings

Purpose: Let users change useful interface preferences.

The current settings are grouped into:

- **Appearance:** theme and font size.
- **Accessibility:** reduced motion and high contrast.
- **Workspace preferences:** layout density and default language/framework.
- **Privacy & data:** clear the current preview history.
- **About QyxPath:** basic project information.

Only settings that affect the current application should be shown as working controls.

## 4. Navigation

The main application uses a top navigation with:

- Workspace
- History
- Guide
- Settings

Results is opened from the workspace after the preview generation action. Users can return to the input view without losing their current values.

There is no left sidebar in the current design.

## 5. Visual System

### 5.1 Colour themes

The colour values are maintained as CSS variables in `theme.css`.

The current direction is:

| Area | Light theme | Dark theme |
|---|---|---|
| Background | Warm pale red | Near black |
| Main surfaces | Soft warm white/red | Dark charcoal |
| Primary text | Deep warm brown/red | Soft white |
| Secondary text | Muted warm tones | Light muted tones |
| Accent | Warm red | Coral red |
| Borders | Soft red-tinted lines | Subtle light borders |

The exact values live in the CSS variables. This table describes the visual direction rather than duplicating every token.

### 5.2 Typography

The current font roles are:

| Font | Use |
|---|---|
| Oregano | Main interface text |
| Tangerine | Brand and selected display headings |
| Quintessential | Selected buttons and emphasis labels |
| DM Mono | XPath, CSS selectors and code |

Font choices are controlled through CSS variables. They should not be repeated as inline styles throughout the HTML.

### 5.3 Frame and panels

The main application uses one centered liquid-glass frame around the top bar, views and footer.

The frame uses translucent surfaces, blur, soft borders and shadows. Panels inside it should follow the same visual language while keeping enough contrast for text and controls.

## 6. Interaction and Motion

The current interface includes:

- Q/P logo reveal and intro transition.
- Soft view transitions and hover/focus states.
- A loading overlay with changing capybara expressions.
- A reaction action that changes the capybara's mood and message.
- Theme changes.
- Settings that visibly update the interface.
- Toast messages for small confirmations.

Motion should support the experience, not distract from the task. Reduced-motion settings must reduce or disable non-essential animation.

## 7. Responsive Behaviour

The layout includes breakpoints for narrower screens.

The intended behaviour is:

- Keep the top navigation usable on smaller screens.
- Stack workspace input panels when there is not enough horizontal space.
- Keep buttons and inputs comfortable to use.
- Allow long locator and code strings to wrap or scroll safely.
- Reduce spacing on shorter desktop viewports where needed.
- Avoid clipping important controls or content.

The current visual verification was performed on a desktop browser. Mobile layouts should receive a separate hands-on check before being described as fully verified.

## 8. Accessibility and Usability

The interface should:

- Use semantic HTML elements.
- Keep keyboard focus visible.
- Provide labels or accessible names for controls.
- Respect reduced-motion preferences.
- Offer a high-contrast option.
- Use readable text and sufficient contrast.
- Avoid using colour as the only way to communicate a validation state.

## 9. Design Decisions

A few decisions guide the design:

- Use top navigation instead of a sidebar to keep the workspace open.
- Keep the HTML input prominent because it is the main input to the tool.
- Keep code and locator strings visually distinct from normal text.
- Use the capybara as a small product character, not as a chatbot.
- Keep the current interface focused on locator work.
- Make preview-only functionality clear until the backend is connected.

## 10. Design Goal

QyxPath should be pleasant to open, easy to understand and practical to use. I will continue refining the design as I test it at different screen sizes and connect the real locator engine.
