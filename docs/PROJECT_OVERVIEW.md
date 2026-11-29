# QyxPath — Project Overview

## 1. Introduction

QyxPath is a web-based locator assistant for automation testing. It accepts an HTML snippet and an original XPath supplied by the user. It aims to identify the target element, suggest alternative XPath and CSS selectors, validate those suggestions against the supplied HTML, and generate starter automation code.

## 2. Problem

Automation testers often spend time creating and maintaining element locators. Locators based on changing IDs, repeated text, or fragile DOM positions can become unreliable. QyxPath aims to make locator inspection and alternative generation easier.

## 3. Project objectives

- Accept HTML and an original XPath.
- Parse the supplied HTML into a DOM representation.
- Find the target element.
- Generate alternative XPath expressions and CSS selectors.
- Validate syntax, match count, and target correspondence.
- Generate code examples for supported automation stacks.
- Provide a clear interface for reviewing the results.

## 4. Intended users

- Manual testers learning automation.
- Automation testers writing or maintaining UI tests.
- Developers who need to inspect element locators.

## 5. Inputs and outputs

**Inputs**
- HTML snippet or fragment.
- Original XPath.
- Programming language: Python, Java, or C#.
- Framework: Selenium or Playwright.

**Outputs**
- Target element details.
- XPath suggestions.
- CSS suggestions where safely supported.
- Validity, match count, uniqueness, and target-match information.
- Generated starter code.

## 6. Technology

- Frontend: HTML, CSS, JavaScript.
- Backend: Python and Flask.
- Parsing and XPath: lxml.
- CSS selector evaluation: cssselect.
- Automated tests: pytest.

## 7. Scope and boundaries

The initial version works with HTML supplied by the user. It does not browse to a live website, execute page scripts, or inspect browser runtime state. Validation describes the supplied HTML only.

## 8. Development status

The frontend and initial Flask API structure have been implemented. The health endpoint and locator-generation endpoint have been exercised with sample requests. The HTML parser and locator engines are still being developed and validated; the automated parser test suite currently has a known failing fragment-parsing test.
