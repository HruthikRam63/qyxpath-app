# QyxPath — Backend Architecture

## 1. Purpose

The backend receives locator-generation requests, processes the supplied HTML, and returns locator suggestions and automation code.

## 2. Application entry point

`backend/app.py` creates the Flask application, loads configuration, registers blueprints, serves the frontend entry page, and defines error handlers.

## 3. Backend modules

```text
backend/
├── app.py
├── config.py
├── extensions.py
├── routes/
├── schemas/
├── services/
├── engines/
├── generators/
├── utils/
└── tests/
```

| Module | Responsibility |
|---|---|
| `routes/` | HTTP endpoints |
| `schemas/` | Request validation |
| `services/` | Coordinates the locator workflow |
| `engines/` | Parsing, target finding, XPath/CSS generation, validation |
| `generators/` | Automation code generation |
| `utils/` | Shared response helpers and exceptions |
| `tests/` | Automated backend tests |

## 4. Locator-generation workflow

1. Receive `html`, `xpath`, `language`, and `framework`.
2. Validate required request fields and supported options.
3. Parse the HTML using lxml.
4. Resolve the original XPath to identify the target element.
5. Generate XPath candidates.
6. Generate CSS candidates where supported.
7. Validate each candidate and calculate its match count.
8. Mark whether it is unique and whether it matches the target.
9. Generate a code snippet for the requested language/framework.
10. Return the result as JSON.

## 5. API contract

### Health check

`GET /api/health`

Returns a small JSON response indicating service status.

### Generate locators

`POST /api/locators/generate`

Example request:

```json
{
  "html": "<html><body><button id=\"save\">Save</button></body></html>",
  "xpath": "//*[@id='save']",
  "language": "python",
  "framework": "selenium"
}
```

Supported language values: `python`, `java`, `csharp`.

Supported framework values: `selenium`, `playwright`.

The response contains a success flag, message, target details, XPath suggestions, CSS suggestions, notes, and generated code.

## 6. Error handling

The application returns structured JSON errors for known application errors and HTTP errors. Unexpected exceptions are logged by Flask and returned as a generic internal-server-error response.

## 7. Testing

Run tests from the repository root:

```bash
python -m pytest backend/tests -v
```

Tests cover the health route, API behaviour, parser, XPath engine, and CSS engine. Fix failing tests before treating the corresponding functionality as complete.

## 8. Current limitations

- HTML is parsed from the request; the backend does not fetch websites.
- JavaScript is not executed.
- Locator validation is limited to the supplied DOM.
- Generated snippets assume the relevant Selenium driver or Playwright page has already been created.
