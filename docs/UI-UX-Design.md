# QyxPath — UI/UX Design

## 1. Design Goal

QyxPath should look like a modern, clean and professional developer tool.

The interface should be easy for beginners to understand. Users should not need technical knowledge of the application to navigate it.

The design should be simple on the outside while the actual functionality handles the complex work.

## 2. Design Style

- Modern and minimal.
- Clean layout with proper spacing.
- Professional colours and typography.
- No unnecessary gradients or animations.
- No chatbot-style interface.
- No excessive cards or decorative elements.
- Consistent design across all screens.

## 3. Colour Theme

| Element | Light Mode | Dark Mode |
|---|---|---|
| Main background | #F8FAFC | #0F1117 |
| Sidebar | #FFFFFF | #151821 |
| Content surface | #FFFFFF | #1B202B |
| Primary text | #171A23 | #F1F3F8 |
| Secondary text | #667085 | #9AA4B2 |
| Borders | #E5E7EB | #2B3240 |
| Primary accent | #4F6BED | #7890FF |
| Success | #16865B | #35B982 |
| Error | #D64545 | #F06B6B |
| Warning | #B7791F | #E5AD4B |

Users should be able to switch between light and dark themes. A system theme option can also be provided.

## 4. Typography

- Main font: Inter.
- Fallback: system sans-serif.
- Code font: JetBrains Mono.
- Page headings: 24–28px.
- Section headings: 16–18px.
- Normal text: 14–15px.
- Supporting text: 12–13px.

## 5. Application Layout

### Desktop

- Left sidebar of approximately 240px.
- Main workspace uses the remaining space.
- Header contains the current page title and theme/settings access.
- Main content has comfortable spacing.
- Avoid unnecessary panels.

### Sidebar

The sidebar contains:

1. QyxPath logo and name.
2. Home.
3. XPath Generator.
4. History.
5. Documentation.
6. Settings.

### Mobile

- Sidebar becomes a slide-out menu.
- Header becomes compact.
- Content uses the full available width.
- Sections stack vertically.
- Buttons become touch-friendly.
- Long code expressions can scroll horizontally.

## 6. Screens

### Screen 1 — Home / Dashboard

Purpose: Help users understand the tool and start quickly.

Elements:

- Welcome heading: "What are we working on today?"
- Short introduction.
- Generate XPath button.
- Recent activity.
- Quick-start instructions.
- Documentation shortcut.

Avoid unnecessary charts and statistics.

### Screen 2 — XPath Generator

Purpose: Collect the user's HTML and original XPath.

Elements:

- Page heading: XPath Generator.
- HTML input area.
- Original XPath input.
- Example input option.
- Clear button.
- Generate XPath button.
- Helpful input instructions.

Desktop layout should provide enough space for HTML input. Mobile layout should stack the inputs.

### Screen 3 — Locator Results

Purpose: Display generated locators and their validation results.

Elements:

- Generated XPath suggestions.
- CSS selector suggestions.
- Match count.
- Uniqueness status.
- Copy action.
- Select locator action.
- Retry action.

Validation states:

- Unique match.
- Multiple matches.
- No matches.
- Invalid selector.

Advanced details should be expandable rather than displayed all at once.

### Screen 4 — Code Generator

Purpose: Convert the selected locator into automation code.

Elements:

- Selected locator.
- Programming language dropdown.
- Framework dropdown.
- Code preview.
- Copy Code button.
- Back to Results action.

Supported combinations:

| Language | Framework |
|---|---|
| Python | Selenium |
| Python | Playwright |
| Java | Selenium |
| Java | Playwright |
| C# | Selenium |
| C# | Playwright |

### Screen 5 — History

Purpose: Allow users to revisit earlier generations.

Elements:

- Search field.
- Previous generations list.
- Date and locator information.
- Reopen action.
- Delete action.
- Export option.

Show a simple message when no history is available.

### Screen 6 — Settings & Help

Purpose: Manage preferences and provide instructions.

Settings:

- Light, dark or system theme.
- Default programming language.
- Default automation framework.
- Clear history.

Help:

- Getting started.
- Copying HTML from DevTools.
- Getting the original XPath.
- Understanding validation results.
- Supported languages and frameworks.
- Common errors and solutions.

## 7. Reusable UI Components

The following components should maintain the same appearance across the application:

- Sidebar.
- Header.
- Primary and secondary buttons.
- Text inputs.
- HTML input area.
- Dropdowns.
- Locator result sections.
- Status indicators.
- Code preview.
- Toast notifications.
- Confirmation messages.
- Empty states.

## 8. Interaction Behaviour

- Show clear loading indicators during generation.
- Display validation messages near the relevant input.
- Show a confirmation message after copying.
- Ask for confirmation before deleting history.
- Provide visible hover, focus and disabled states.
- Support keyboard navigation.
- Preserve entered information when navigating between generator stages.

## 9. Navigation Flow

Home → XPath Generator → Locator Results → Code Generator.

Additional navigation:

- Home → History → Reopen previous generation.
- Sidebar → Documentation.
- Sidebar → Settings.

Users should be able to return to previous stages without losing their inputs.

## 10. Responsive Design

| Feature | Desktop | Mobile |
|---|---|---|
| Sidebar | Fixed | Slide-out |
| Header | Full | Compact |
| HTML input | Large workspace | Stacked |
| Results | Structured sections | Stacked sections |
| Code preview | Full panel | Horizontal scrolling |
| Buttons | Inline | Full-width where useful |

## 11. Design Rules

- Keep the interface consistent.
- Use icons only when they help users understand an action.
- Avoid unnecessary decoration.
- Keep text simple and readable.
- Make important actions easy to find.
- Maintain the same design standards in both themes.

## 12. Final Design Goal

QyxPath should feel like a well-designed, reliable developer product that anyone can use without difficulty.