# QyxPath — Frontend Architecture

## 1. Purpose

The frontend provides the browser interface for entering locator inputs, choosing code-generation options, and viewing results.

## 2. Technology

- HTML for page structure.
- CSS for layout, themes, and component styling.
- Vanilla JavaScript for interactions and API communication.

## 3. Folder structure

```text
frontend/
├── index.html
├── assets/
├── css/
│   ├── theme.css
│   ├── layout.css
│   ├── components.css
│   ├── style.css
│   └── pages/
└── js/
    ├── theme.js
    ├── components.js
    ├── navigation.js
    ├── app.js
    ├── settings.js
    └── intro.js
```

The project also uses HTML view fragments in `frontend/views/`, included by the main `index.html` template.

## 4. Main responsibilities

- `index.html`: application shell and view composition.
- `css/theme.css`: theme variables and colour settings.
- `css/layout.css`: shared layout rules.
- `css/components.css`: reusable UI components.
- `css/pages/`: styles for individual views.
- `js/theme.js`: theme interaction.
- `js/components.js`: shared component behaviour.
- `js/navigation.js`: view navigation.
- `js/app.js`: main application interactions and API workflow.
- `js/settings.js`: settings interactions.
- `js/intro.js`: introductory experience.
- `views/`: page/view HTML fragments.
- `assets/`: images and other visual assets.

## 5. Serving the frontend

Flask serves `frontend/index.html` using `render_template()`. The frontend directory is configured as the template and static-file directory. This allows Jinja include statements to be processed and CSS, JavaScript, and images to be served under `/static/`.

Start the application from the project root:

```bash
python -m backend.app
```

Then open `http://127.0.0.1:5000/`.

Do not use Python's basic `http.server` for the integrated application entry point because it does not process Flask/Jinja templates.

## 6. API communication

The frontend sends locator-generation requests to:

`POST /api/locators/generate`

The response is used to display target information, locator suggestions, validation details, and generated code.

## 7. Design principle

Keep the frontend separate from backend processing. The browser handles presentation and user interaction; Flask and the backend services handle parsing and locator generation.
