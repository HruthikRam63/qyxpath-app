# QyxPath — Application Architecture

## 1. Introduction

This document explains how QyxPath is organised and how its different parts communicate.

We will use a simple frontend and backend structure. Each major responsibility will be kept separate so that the project is easier to understand, maintain and improve.

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | HTML | Page structure |
| Frontend | CSS | Design and responsive layout |
| Frontend | JavaScript | User interactions |
| Backend | Python | Main application logic |
| Backend | Flask | API and application server |
| HTML processing | lxml | Parse HTML and evaluate XPath |
| Version control | Git and GitHub | Track code changes |
| Future testing | Pytest and Playwright | Automated testing |

## 3. High-Level Architecture

The application has three main parts:

### Frontend

The frontend is what users see and interact with.

Responsibilities:

- Display the six application screens.
- Collect HTML and original XPath input.
- Send requests to the backend.
- Display generated locators and validation results.
- Allow users to select language and framework.
- Display generated automation code.

### Backend

The backend receives requests from the frontend and processes them.

Responsibilities:

- Validate incoming data.
- Process the supplied HTML.
- Identify the target element.
- Generate XPath and CSS selector suggestions.
- Validate generated locators.
- Generate automation code.
- Handle errors and retries.

### Services

Services contain the main processing logic. They will be separate Python modules so that each feature has a clear responsibility.

## 4. Application Flow

1. User opens QyxPath.
2. Frontend displays the application.
3. User enters HTML and the original XPath.
4. Frontend sends the input to the Flask backend.
5. Backend validates the input.
6. HTML processing service parses the supplied HTML.
7. Locator generation service creates alternative locators.
8. Validation service checks the generated locators.
9. Backend sends the results to the frontend.
10. User selects a locator.
11. Code generation service creates automation code.
12. Frontend displays the final code.

## 5. Backend Module Responsibilities

### Routes

Routes receive API requests and return responses.

Planned modules:

- `routes/generator.py` — locator generation requests.
- `routes/code_generator.py` — automation code requests.
- `routes/history.py` — history operations.

### Services

Services contain the actual application logic.

Planned modules:

- `services/html_parser.py` — parse and inspect HTML.
- `services/element_finder.py` — identify the target element.
- `services/xpath_generator.py` — generate XPath suggestions.
- `services/css_generator.py` — generate CSS selectors.
- `services/locator_validator.py` — check locator syntax and match count.
- `services/code_generator.py` — generate Selenium and Playwright code.

### Utilities

Utilities contain shared helper functions.

Examples:

- Input validation.
- Error formatting.
- Common response handling.

We will add modules when the relevant feature is implemented instead of creating unnecessary files in advance.

## 6. Frontend Module Responsibilities

### HTML

`frontend/index.html`

Main application entry point.

### CSS

- `css/style.css` — existing general stylesheet.
- `css/theme.css` — light and dark theme variables.
- `css/layout.css` — sidebar, header and page layout.
- `css/components.css` — reusable buttons, inputs and result components.

### JavaScript

- `js/app.js` — application startup and shared logic.
- `js/navigation.js` — screen navigation.
- `js/theme.js` — theme switching.
- `js/components.js` — reusable interface rendering where required.

We will reuse existing files and avoid duplicate implementations.

## 7. API Communication

The frontend and backend will communicate using HTTP requests and JSON.

Planned API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/status` | Check backend availability |
| POST | `/api/generate` | Generate and validate locators |
| POST | `/api/code/generate` | Generate automation code |
| GET | `/api/history` | Retrieve saved history |
| DELETE | `/api/history/<id>` | Delete a history item |

These endpoints are the planned interface. They will be implemented as the corresponding features are developed.

Example request for locator generation:

```json
{
  "html": "<div><button id='submit'>Submit</button></div>",
  "original_xpath": "//button[@id='submit']"
}
```

Example response structure:

```json
{
  "success": true,
  "locators": [],
  "errors": []
}
```

The actual response fields will be finalised when we implement the API.

## 8. Locator Generation Approach

QyxPath will use rule-based locator generation.

This means the application will examine the supplied HTML and apply defined rules to create locator suggestions rather than depending on an AI model to invent selectors.

Possible strategies include:

- Stable IDs.
- Stable attributes.
- Element text.
- Parent-child relationships.
- Sibling relationships.
- Relative XPath expressions.

Generated selectors must be validated before being presented as reliable suggestions.

## 9. HTML Processing and Validation

We will use `lxml` to:

1. Parse the supplied HTML.
2. Build a structure that can be inspected.
3. Evaluate XPath expressions.
4. Count matching elements.
5. Identify invalid expressions.
6. Validate generated XPath suggestions.

CSS selectors will also need appropriate parsing and match-count validation.

A unique match in the supplied HTML does not guarantee that the same locator will work on the live webpage.

The supplied HTML may be only a fragment of the original page. We must account for this when matching the original XPath against the provided structure.

## 10. Error Handling

The application should handle:

- Empty input.
- Invalid HTML.
- Invalid XPath.
- No matching element.
- Multiple matching elements.
- Unsupported language or framework.
- Failed code generation.
- Unexpected backend errors.

The retry mechanism will try alternative locator-generation strategies, with a maximum of three attempts.

These attempts are generation attempts against the supplied HTML. They do not represent automatic execution against a live browser page.

## 11. History and Data Storage

History is part of the planned product.

The storage method will be finalised before history implementation. We will keep the storage logic separate from the locator-generation logic so it can be changed later without affecting the main functionality.

## 12. Security and Reliability

- Validate all incoming user input.
- Do not execute user-provided HTML or JavaScript.
- Handle unexpected input safely.
- Avoid exposing internal error details to users.
- Keep frontend and backend responsibilities separate.
- Return clear and consistent API responses.

## 13. Version Scope

### Version 1

- Pasted HTML input.
- Original XPath input.
- XPath and CSS selector generation.
- Locator validation.
- Automation code generation.
- Basic history and export.
- Light and dark themes.

### Version 2

- Browser integration.
- Live webpage inspection.
- Element highlighting.
- Additional locator strategies.
- Further automation improvements.

## 14. Development Approach

We will build and verify each module in stages.

We will not implement all features at once. Each feature should be understandable, maintainable and checked before moving to the next stage.

## 15. Architecture Goal

The architecture should remain simple enough for a beginner to understand while following good software development practices.

The project should be modular, maintainable and easy to extend in future versions.