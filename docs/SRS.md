# QyxPath — Software Requirements Specification (SRS)

## 1. Purpose

This document describes the initial functional and non-functional requirements for QyxPath, a web-based XPath and CSS locator assistant.

## 2. Product scope

QyxPath accepts an HTML snippet and an original XPath from a user. It identifies the target element, generates alternative locator suggestions, validates them against the supplied HTML, and creates starter automation code.

The initial release does not inspect live websites or execute browser JavaScript.

## 3. Users

- Automation testers.
- Software testers learning UI automation.
- Developers who work with web element locators.

## 4. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The system shall allow the user to provide an HTML snippet. |
| FR-02 | The system shall allow the user to provide an original XPath. |
| FR-03 | The system shall parse the supplied HTML. |
| FR-04 | The system shall attempt to locate the target using the original XPath. |
| FR-05 | The system shall generate alternative XPath suggestions. |
| FR-06 | The system shall generate CSS suggestions when safely supported. |
| FR-07 | The system shall validate candidate selector syntax. |
| FR-08 | The system shall report candidate match counts. |
| FR-09 | The system shall indicate whether a candidate is unique in the supplied HTML. |
| FR-10 | The system shall indicate whether a candidate matches the identified target. |
| FR-11 | The system shall support Python, Java, and C# code-generation options. |
| FR-12 | The system shall support Selenium and Playwright code-generation options. |
| FR-13 | The system shall return structured API responses and errors. |

## 5. Non-functional requirements

- The application should have a clear and understandable interface.
- Backend modules should have separate responsibilities.
- Invalid input should produce understandable errors.
- The API should return structured JSON.
- The application should not execute submitted HTML or JavaScript.
- The application should not claim live-page uniqueness based only on a snippet.
- The codebase should be testable with automated tests.

## 6. Inputs

- HTML: text containing an HTML document or fragment.
- XPath: expression used to identify the target.
- Language: `python`, `java`, or `csharp`.
- Framework: `selenium` or `playwright`.

## 7. Outputs

- Target tag, ID, name, and text where available.
- XPath candidates and their validation information.
- CSS candidates and their validation information.
- Generated code snippet.
- Notes describing validation scope and limitations.

## 8. Constraints

- Initial parsing and validation use only the HTML supplied in the request.
- Dynamic browser state is not available.
- Iframes and shadow DOM are not automatically traversed.
- Generated code expects an existing driver or page object.

## 9. Acceptance criteria

A feature is accepted when:
1. Valid requests are processed successfully.
2. Invalid or missing required input is handled clearly.
3. Candidate selectors are evaluated against the parsed HTML.
4. Match counts and target correspondence are reported accurately.
5. Automated tests cover the implemented behaviour.
