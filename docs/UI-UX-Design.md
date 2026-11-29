# QyxPath — UI/UX Design

## 1. Design goal

QyxPath should make locator inspection feel clear and approachable. The interface should guide the user from input to results without making the process feel complicated.

## 2. Visual direction

The current interface uses a soft, friendly visual style with:
- A light theme and a theme toggle.
- A capybara mascot and small friendly illustrations.
- Rounded panels and reusable UI components.
- Gentle colours and readable typography.
- Short labels and clear action areas.

## 3. Main application areas

The main application shell includes:
- Home/intro view.
- Workspace.
- Results.
- History.
- Guide.
- Settings.

## 4. Workspace flow

The intended core journey is:

1. User opens the workspace.
2. User pastes the HTML snippet.
3. User enters the original XPath.
4. User chooses a programming language.
5. User chooses Selenium or Playwright.
6. User starts locator generation.
7. The interface displays the target details, suggestions, validation information, and code.

## 5. Results presentation

Results should make it easy to distinguish:
- Original XPath.
- Generated XPath suggestions.
- CSS suggestions.
- Validity and match count.
- Uniqueness within the supplied HTML.
- Whether the candidate matches the target.
- Generated automation code.

## 6. Navigation

The application shell contains navigation for Workspace, History, Guide, and Settings. Navigation is handled by the frontend JavaScript.

## 7. Accessibility and usability considerations

- Use clear labels for inputs and buttons.
- Keep text readable and maintain sufficient contrast.
- Provide visible feedback for loading, success, and errors.
- Use meaningful alternative text for informative images.
- Ensure interactive controls can be identified by their purpose.

## 8. UX boundary

The interface should explain that suggestions are validated against the supplied HTML only. It should not imply that a locator is guaranteed to work on a live page that was not inspected.
