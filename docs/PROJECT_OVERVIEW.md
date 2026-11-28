# QyxPath — Project Overview

## 1. About the Project

QyxPath is a web-based tool that helps software testers create better XPath and CSS selectors from HTML.

When testers automate web applications, finding a reliable locator for an element can take time. QyxPath aims to make this process easier by generating and checking multiple locator options.

## 2. Problem We Are Solving

While working with Selenium or Playwright, testers often face problems such as:

- Long and complicated XPath expressions.
- Dynamic IDs that change frequently.
- Locators that identify multiple elements.
- Locators that stop working when the page structure changes.
- Spending extra time manually creating and checking selectors.

QyxPath aims to reduce this effort.

## 3. Main Goal

Provide one simple workspace where testers can:

1. Paste the relevant HTML structure.
2. Enter the original XPath.
3. Generate alternative XPath and CSS selectors.
4. Check whether the generated locators match the expected element.
5. Generate automation code in their preferred language and framework.

## 4. Who Can Use It?

- Manual testers learning automation.
- Automation testers.
- Selenium developers.
- Playwright developers.
- QA engineers working with web applications.

## 5. Technology Stack

| Area | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Flask |
| HTML parsing and XPath evaluation | lxml |
| Version control | Git and GitHub |
| Testing (planned) | Python, Pytest, Playwright |

## 6. Main Features

- XPath generation.
- CSS selector generation.
- Locator validation.
- Dynamic ID handling.
- Multiple locator suggestions.
- Automation code generation.
- Retry and error handling.
- Generation history.
- Export options.
- Light and dark themes.

## 7. Project Scope

### Version 1

The first version will work using HTML and XPath provided by the user.

It will generate and validate locators against the supplied HTML.

### Version 2

Future improvements may include browser integration, live webpage inspection and element highlighting.

## 8. Development Approach

We will build the project in small stages:

1. Requirements and documentation.
2. UI/UX design.
3. Application architecture.
4. Frontend layout.
5. Backend setup.
6. HTML parsing.
7. XPath generation.
8. CSS selector generation.
9. Locator validation.
10. Automation code generation.
11. Error handling and retry.
12. History and export.
13. Testing and final improvements.

Each feature will be implemented and checked before moving to the next one.

## 9. Project Goal

The goal is to build a simple, reliable and useful developer tool that helps testers save time while creating automation locators.