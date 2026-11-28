# QyxPath — Project Overview

## 1. What is QyxPath?

QyxPath is a web-based locator assistant that I am building to help software testers work with XPath and CSS selectors.

When writing Selenium or Playwright tests, finding a stable locator can take time. A locator copied directly from browser DevTools may be long, difficult to maintain, or dependent on an attribute that changes.

QyxPath is intended to make that work easier. The user provides a section of HTML and the original XPath for the target element. The application will then suggest alternative locators and, later, generate automation code.

I am building this project step by step so I can understand how the frontend, backend, HTML parsing and locator-generation logic work together.

## 2. The Problem I Want to Solve

Testers may run into problems such as:

- Long XPath expressions copied from DevTools.
- IDs or other attributes that change between page loads.
- One locator matching more than one element.
- Locators that depend too much on the page structure.
- Time spent creating and checking selectors manually.

QyxPath aims to help by suggesting simpler locator options and checking them against the HTML supplied by the user.

## 3. Main Workflow

The planned workflow is:

1. Paste the HTML around the element.
2. Paste the original XPath copied from DevTools.
3. Let QyxPath identify the target element in the supplied HTML.
4. Generate alternative XPath expressions and CSS selectors.
5. Check locator syntax and how many elements each locator matches.
6. Choose a locator.
7. Select a programming language and automation framework.
8. Generate a code example for the selected combination.

The first version works with the HTML provided by the user. It does not inspect a live website by itself.

## 4. Who May Find It Useful?

- People learning Selenium or Playwright.
- Manual testers moving towards automation.
- Automation testers who work with XPath regularly.
- QA engineers who want to compare locator options.
- Developers who write browser automation tests.

## 5. Technology

| Area | Technology | How it is used |
|---|---|---|
| Frontend structure | HTML | Application screens and input fields |
| Frontend styling | CSS | Layout, themes, typography and responsive behaviour |
| Frontend behaviour | Vanilla JavaScript | Navigation, settings and workspace interactions |
| Backend | Python and Flask | Planned API and application processing |
| HTML and XPath processing | lxml | Planned HTML parsing and XPath evaluation |
| Version control | Git and GitHub | Track development and changes |
| Automated testing | Pytest and Playwright | Planned testing in a separate test project |

The application is being developed in Python, but the automation snippets are planned for Python, Java and C#.

## 6. Supported Automation Combinations

| Language | Selenium | Playwright |
|---|---:|---:|
| Python | Planned | Planned |
| Java | Planned | Planned |
| C# | Planned | Planned |

These are intended output combinations. They are not yet connected to a working code-generation backend.

## 7. Current Development Status — 29 November 2026

### Frontend work completed

- Built an introductory screen with an animated Q/P brand reveal.
- Added the main application workspace.
- Added Results, History, Guide and Settings views.
- Added light, dark and system theme handling.
- Added saved font-size, layout-density, reduced-motion and high-contrast preferences.
- Added language and framework preference controls.
- Added a shared loading overlay with capybara reactions.
- Added sample HTML loading, preview locator output, copy actions and preview history.
- Split the frontend into separate CSS and JavaScript files.

### What is still a preview

The current workspace can display sample locator results. It does not yet parse the pasted HTML or generate real XPath and CSS selectors. The validation panel and code snippet are also preview content.

History currently lives in the browser session while the page is running. Persistent history storage has not been implemented.

### Next major work

The next major stage is to connect the frontend to Flask and build the HTML parsing and locator-generation features.

## 8. Development Approach

I am following a step-by-step approach:

1. Understand the problem and write down the requirements.
2. Plan the screens and application structure.
3. Build the frontend.
4. Set up the Flask backend.
5. Learn how to parse the supplied HTML.
6. Identify the target element using the original XPath.
7. Generate alternative XPath and CSS selectors.
8. Validate the generated locators.
9. Add automation code generation.
10. Improve error handling and retry behaviour.
11. Add persistent history and export.
12. Test, review and document the application.

I will update this plan as the implementation changes.

## 9. Project Goal

My goal is to build a useful tool while learning the engineering decisions behind it. I want the code to be understandable, organised and maintainable, rather than simply making the interface look complete.

---

*This document describes the current project direction. Features marked as planned are not presented as completed functionality.*
