# QyxPath — Application Architecture

## 1. Overview

QyxPath uses a browser-based frontend and a Python Flask backend. The frontend collects the user's HTML, XPath, and output preferences. The backend processes the request and returns locator suggestions and generated code as JSON.

## 2. High-level flow

```text
User
 │
 ▼
Frontend (HTML / CSS / JavaScript)
 │  HTTP request
 ▼
Flask application
 │
 ▼
API routes and request schema
 │
 ▼
Locator service
 │
 ├── HTML parser
 ├── Target element finder
 ├── XPath engine
 ├── CSS engine
 ├── Locator validator
 └── Code generators
 │
 ▼
JSON response
 │
 ▼
Frontend displays results
```

## 3. Main parts

### Frontend
Responsible for the user interface, collecting inputs, sending API requests, and displaying results. It is served by Flask from the `frontend/` directory.

### Flask application
Creates the application, loads configuration, registers route blueprints, serves the frontend entry page, and handles application errors.

### Routes and schemas
Routes expose the API. Schemas validate the shape and supported values of incoming requests.

### Locator service
Coordinates parsing, target discovery, locator generation, validation, and code generation.

### Engines
- HTML parser: turns the supplied HTML into a tree.
- Element finder: resolves the original XPath to the target.
- XPath engine: creates XPath candidates.
- CSS engine: creates safe CSS candidates.
- Validator: checks candidate syntax and matching behaviour against the parsed HTML.

### Generators
Create starter code for supported programming languages and automation frameworks.

## 4. Request lifecycle

1. The user enters an HTML snippet and original XPath.
2. The frontend sends a JSON request to `/api/locators/generate`.
3. The route validates the request.
4. The service parses the HTML.
5. The target element is found using the original XPath.
6. XPath and CSS candidates are generated.
7. Candidates are evaluated against the supplied DOM.
8. The selected output language and framework are used to generate a code snippet.
9. The API returns a JSON response.
10. The frontend displays the result.

## 5. API

- `GET /api/health` — application health check.
- `POST /api/locators/generate` — locator generation.

## 6. Important design boundary

The backend validates selectors against the HTML included in the request. It does not claim that a selector is unique on the live page unless the complete relevant page HTML was supplied. Browser execution, dynamic JavaScript state, iframe content, and shadow DOM are outside the current initial scope.
