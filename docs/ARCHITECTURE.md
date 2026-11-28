# QyxPath — Application Architecture

## 1. Purpose

This document explains how I plan to organise QyxPath and how its frontend and backend will work together.

The main idea is to keep each responsibility in a suitable place. For example, the frontend should handle the interface, while the backend should process HTML and generate locators.

The architecture will grow as features are implemented. I do not need to create every planned module before it is useful.

## 2. Technology Stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | HTML | Page structure |
| Frontend | CSS | Layout, themes and visual styles |
| Frontend | Vanilla JavaScript | User interactions |
| Backend | Python | Application logic |
| Backend web framework | Flask | Serve the application and expose APIs |
| HTML and XPath processing | lxml | Parse HTML and evaluate XPath |
| Version control | Git and GitHub | Track code changes |
| Automated testing | Pytest and Playwright | Planned automated checks |

## 3. High-Level Structure

QyxPath has two main application layers.

### 3.1 Frontend

The frontend is the part users see and interact with.

It is responsible for:

- Showing the intro screen and application views.
- Collecting HTML and the original XPath.
- Sending user input to the backend when the API is available.
- Displaying locator suggestions and validation details.
- Allowing the user to choose a language and framework.
- Showing generated automation code.
- Managing appearance and workspace preferences.

The current frontend is implemented. Locator generation is still a preview and has not yet been connected to the backend.

### 3.2 Backend

The backend will receive requests from the frontend and perform the processing.

It is planned to:

- Check incoming input.
- Parse the supplied HTML.
- Evaluate the original XPath against that HTML.
- Identify the target element.
- Generate alternative XPath expressions and CSS selectors.
- Validate generated locators.
- Prepare automation code for the selected language and framework.
- Return understandable errors and retry information.

## 4. Planned Request Flow

When the backend is connected, the expected flow will be:

1. The user enters HTML and an original XPath in the workspace.
2. The frontend sends both values to a Flask API.
3. Flask checks that the required values are present.
4. The HTML parser processes the supplied markup.
5. The element-finding logic evaluates the original XPath.
6. The locator generator creates alternative XPath and CSS selectors.
7. The validator checks syntax and match counts against the supplied HTML.
8. Flask returns the results as JSON.
9. The frontend displays the suggestions and their validation details.
10. The user selects a locator and chooses a language and framework.
11. The code-generation logic creates the corresponding automation snippet.

This is the planned backend flow. The current frontend does not perform these processing steps yet.

## 5. Planned Backend Modules

The following is a possible structure for the backend as the features are implemented:

```text
backend/
  app.py
  routes/
    generator.py
    code_generator.py
    history.py
  services/
    html_parser.py
    element_finder.py
    xpath_generator.py
    css_generator.py
    locator_validator.py
    code_generator.py
  utils/
    input_validation.py
    error_handler.py
```

### Routes

Routes receive HTTP requests and return responses.

| Module | Planned responsibility |
|---|---|
| `routes/generator.py` | Receive locator-generation requests |
| `routes/code_generator.py` | Receive code-generation requests |
| `routes/history.py` | Handle history operations if history is moved to the backend |

### Services

Services contain the main processing logic.

| Module | Planned responsibility |
|---|---|
| `services/html_parser.py` | Parse the supplied HTML |
| `services/element_finder.py` | Find the target element |
| `services/xpath_generator.py` | Create XPath suggestions |
| `services/css_generator.py` | Create CSS selector suggestions |
| `services/locator_validator.py` | Check syntax and match count |
| `services/code_generator.py` | Create Selenium and Playwright snippets |

### Utilities

Shared helper functions can be added when needed, such as input checks and consistent error formatting.

## 6. Frontend Structure

The current frontend is a single-page application.

```text
frontend/
  index.html
  assets/
  css/
    theme.css
    layout.css
    components.css
    style.css
  js/
    app.js
    components.js
    intro.js
    navigation.js
    settings.js
    theme.js
```

The detailed responsibility of each frontend file is documented in [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md).

## 7. Planned API Contract

The frontend and backend will communicate using HTTP requests and JSON.

| Method | Endpoint | Purpose | Status |
|---|---|---|---|
| GET | `/api/status` | Check whether the backend is responding | Existing starter endpoint; confirm in backend |
| POST | `/api/generate` | Generate and validate locators | Planned |
| POST | `/api/code/generate` | Generate automation code | Planned |
| GET | `/api/history` | Retrieve stored history | Planned |
| DELETE | `/api/history/<id>` | Delete a stored history item | Planned |

The request shape for locator generation is expected to look like this:

```json
{
  "html": "<div><button id='submit'>Submit</button></div>",
  "original_xpath": "//button[@id='submit']"
}
```

The final response format will be decided when the API is implemented. One possible response shape is:

```json
{
  "success": true,
  "locators": [],
  "errors": []
}
```

These examples describe the proposed contract, not a completed API.

## 8. Locator Generation Approach

The first locator engine is intended to use clear, rule-based strategies.

Possible strategies include:

- Stable IDs.
- Stable attributes such as `name`, `type` and `aria-label`.
- Element text, where it is suitable.
- Parent and child relationships.
- Sibling relationships.
- Relative XPath expressions.

The engine should not assume that every ID or class is stable. It should inspect the supplied HTML and choose a suitable strategy.

## 9. Validation Approach

The planned validation process will check:

1. Whether the locator syntax is valid.
2. Whether the locator matches any element in the supplied HTML.
3. How many elements it matches.
4. Whether the result is unique in the supplied HTML.

A locator that matches exactly one element in the supplied HTML is not automatically guaranteed to work on the live website. Live-page behaviour will require browser integration and a separate check.

The project currently plans to use `lxml` for HTML parsing and XPath evaluation. CSS selector validation will need a suitable selector-evaluation approach when that feature is implemented.

## 10. Error Handling and Retry

The application should explain common problems in simple language.

Examples include:

- Missing HTML or XPath.
- Invalid HTML.
- Invalid XPath syntax.
- No target element found.
- More than one matching element.
- Unsupported language or framework.
- Unexpected processing errors.

The planned retry flow has up to three attempts using alternative locator strategies. If the attempts are unsuccessful, QyxPath should ask the user for the actual error message.

These are planned generation attempts against the supplied HTML. They are not automatic retries against a live browser page.

## 11. History and Storage

The current frontend keeps preview history in JavaScript memory while the page is running. It is not yet a persistent history service.

A future implementation can use browser storage or a backend data store. The storage choice should be made when the history feature is developed.

## 12. Security and Reliability

The implementation should follow these basic rules:

- Treat pasted HTML as data. Do not execute scripts from it.
- Validate incoming API data.
- Escape user-provided values before displaying them as HTML.
- Prefer `textContent` when inserting plain text into the page.
- Return understandable errors without exposing unnecessary internal details.
- Keep frontend presentation separate from backend processing.
- Avoid storing secrets in source code.

## 13. Development Stages

1. Requirements and documentation.
2. UI/UX planning.
3. Application architecture.
4. Frontend implementation.
5. Flask API setup.
6. HTML parsing.
7. Target element identification.
8. XPath and CSS generation.
9. Locator validation.
10. Automation code generation.
11. Retry and error handling.
12. Persistent history and export.
13. Automated testing and final review.

## 14. Architecture Principle

I want the project structure to stay simple and understandable. I will add a module when there is a real responsibility for it, and I will test each feature as it is introduced.
