<div align="center">

# 🐹 QyxPath

### Find the right element. The calm way.

A small helper for people who work with web automation. Give QyxPath a piece of HTML and the XPath you already have. It studies the element and suggests useful XPath and CSS locators, checks them against the HTML you supplied, and prepares automation code.

**Built with Python · Flask · lxml · HTML · CSS · JavaScript**

</div>

---

## 🌷 What is QyxPath?

Have you ever copied an XPath from your browser, added it to an automation script, and then found that it does not work?

Maybe the ID changes. Maybe two buttons have the same text. Maybe the page has many nested elements.

QyxPath is being built to make that work easier.

You provide:
- The HTML snippet that contains your target element.
- The original XPath for that element.
- Your preferred programming language and automation framework.

QyxPath then tries to find the target, create alternative locators, check those locators against the supplied HTML, and generate a small code example.

> **A small but important note:** QyxPath currently analyses only the HTML you submit. It does not open or inspect a live website, run browser JavaScript, or guarantee that a locator is unique on the complete page.

## ✨ What it aims to do

- Read HTML snippets and fragments.
- Find the target element using the supplied XPath.
- Suggest alternative XPath expressions.
- Suggest CSS selectors when they can be derived safely.
- Check whether a selector is valid and how many elements it matches.
- Show whether a suggestion matches the intended target.
- Generate starter code for supported language/framework combinations.
- Grow towards history, export, and more helpful locator strategies.

## 🧸 How QyxPath works

```text
       YOU
        │
        ▼
┌──────────────────────┐
│ 1. Provide HTML      │
│    + original XPath  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 2. Flask API         │
│    receives request  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 3. HTML Parser       │
│    builds DOM tree   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 4. Element Finder    │
│    finds target      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 5. Locator Engines   │
│    XPath + CSS       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 6. Validator         │
│    checks matches    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 7. Code Generator    │
│    prepares snippet  │
└──────────┬───────────┘
           │
           ▼
       RESULTS ♡
```

Think of it as a careful little assistant: read the HTML, find the element, suggest locators, check them, and show the result.

## 🛠️ Technology

| Part | Technology | Why it is used |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | Website interface |
| Backend | Python, Flask | API and application server |
| HTML parsing | lxml | Read HTML and work with its DOM tree |
| CSS checking | cssselect | Evaluate CSS selectors through lxml |
| Testing | pytest | Run automated backend tests |

## 📁 Project structure

```text
QYXPATH-APP/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── engines/
│   ├── generators/
│   ├── utils/
│   └── tests/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── BACKEND_ARCHITECTURE.md
│   ├── FRONTEND_ARCHITECTURE.md
│   ├── PROJECT_OVERVIEW.md
│   ├── SRS.md
│   └── UI-UX-Design.md
├── frontend/
│   ├── index.html
│   ├── assets/
│   ├── css/
│   ├── js/
│   └── views/
├── .gitignore
├── requirements.txt
└── README.md
```

## 🚀 Run QyxPath locally

### 1. Get the project

```bash
git clone <your-repository-url>
cd qyxpath-app
```

### 2. Create and activate a virtual environment

Windows PowerShell:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### 3. Install the packages

```bash
pip install -r requirements.txt
```

### 4. Start the application

```bash
python -m backend.app
```

### 5. Open it in your browser

Visit:

**http://127.0.0.1:5000/**

The Flask server serves both the frontend and backend. You do not need to start a separate frontend server.

## 🔌 API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check whether the API is running |
| POST | `/api/locators/generate` | Generate and validate locator suggestions |

### Example request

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

## 🧪 Run the tests

From the project root:

```bash
python -m pytest backend/tests -v
```

The tests check the API, HTML parser, XPath engine, and CSS engine. A passing test suite is important, but it does not by itself prove that every possible website structure is supported.

## 🗺️ Development roadmap

- [x] Requirements and initial planning
- [x] UI/UX design and frontend implementation
- [x] Initial Flask API structure
- [ ] Complete and validate HTML parsing
- [ ] Improve XPath generation
- [ ] Improve CSS selector generation
- [ ] Strengthen locator validation and uniqueness checks
- [ ] Connect and test all frontend workflows
- [ ] Add history and export features
- [ ] Explore browser-assisted features for a later version

## ⚠️ Current limitations

- Locators are checked only against the HTML snippet supplied in the request.
- The parser does not execute JavaScript or load external pages.
- A selector that matches one element in a snippet may match more elements on the full website.
- Dynamic pages, shadow DOM, iframes, and browser-specific behaviour need additional handling.
- Generated code is a starting snippet; the user must have the relevant browser and driver/page setup.

## 💜 A little note

QyxPath is being developed step by step, with the goal of making everyday locator work less frustrating. It is a learning and development project, so suggestions, testing, and improvements are welcome.

**Slow and steady. One reliable locator at a time. ♡**
