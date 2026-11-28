# QyxPath — Software Requirements Specification

**Document version:** 1.1  
**Project:** QyxPath  
**Application type:** Web application  
**Document status:** Updated working specification  
**Last updated:** 29 November 2026

---

## 1. Introduction

### 1.1 What is QyxPath?

QyxPath is a web-based locator assistant that is being developed to help testers create and compare XPath and CSS selectors.

The user will provide a section of HTML containing the target element and the original XPath copied from browser DevTools. QyxPath will use those inputs to identify the element and suggest alternative locators.

The longer-term plan is to validate the suggestions against the supplied HTML and generate automation code for Selenium or Playwright.

### 1.2 Problem Statement

Writing XPath manually can take time, especially when:

- The original XPath is long.
- IDs or attributes are generated dynamically.
- Similar elements exist in the same section.
- The locator depends on a fragile page hierarchy.
- A tester needs to compare several possible locator strategies.

QyxPath aims to make this process easier by suggesting alternative locators and showing how they match the supplied HTML.

### 1.3 Target Users

- Beginners learning browser automation.
- Manual testers moving into automation testing.
- Selenium and Playwright users.
- QA engineers who work with XPath.
- Developers who write UI automation tests.

## 2. Technology Stack

| Part | Technology | Status |
|---|---|---|
| Frontend structure | HTML | Implemented |
| Frontend styling | CSS | Implemented |
| Frontend interactions | Vanilla JavaScript | Implemented for current UI |
| Backend | Python and Flask | Planned integration |
| HTML parsing | `lxml` | Planned |
| XPath evaluation | `lxml` | Planned |
| Version control | Git and GitHub | Used for project tracking |
| Automated tests | Pytest and Playwright | Planned; separate test project |

The application itself is being built with Python on the backend. The generated automation examples are intended to support Python, Java and C#.

## 3. User Workflow

The planned end-to-end workflow is:

1. Open QyxPath.
2. Move from the introduction screen into the workspace.
3. Paste the HTML around the target element.
4. Paste the original XPath from DevTools.
5. Submit the inputs.
6. Let the backend parse the HTML and find the target element.
7. Review XPath and CSS selector suggestions.
8. Review validation information.
9. Choose a locator.
10. Select a programming language and framework.
11. Review and copy the generated automation code.
12. Retry with another locator strategy or provide an error message if needed.

The current UI demonstrates this flow with preview data. The actual locator-processing steps are not yet implemented.

## 4. Functional Requirements

The following requirements describe the intended product. Their status is shown separately so that a planned feature is not confused with an implemented one.

| ID | Requirement | Description | Current status |
|---|---|---|---|
| FR01 | HTML input | Allow the user to paste the HTML around the target element. | UI implemented |
| FR02 | Original XPath input | Allow the user to enter the XPath copied from DevTools. | UI implemented |
| FR03 | Sample input | Provide sample HTML and XPath for trying the interface. | Implemented |
| FR04 | HTML parsing | Parse the supplied HTML. | Planned |
| FR05 | Target identification | Find the target element using the original XPath. | Planned |
| FR06 | XPath generation | Generate multiple XPath suggestions. | Planned |
| FR07 | CSS generation | Generate CSS selector suggestions. | Planned |
| FR08 | Relative XPath | Create shorter relative XPath expressions where suitable. | Planned |
| FR09 | Dynamic attribute handling | Avoid relying on attributes that appear unstable. | Planned |
| FR10 | Relationship-based locators | Use parent, child or sibling relationships when useful. | Planned |
| FR11 | Locator validation | Check syntax and match count against the supplied HTML. | Planned |
| FR12 | Copy locator | Copy a displayed XPath or CSS selector. | UI preview action implemented |
| FR13 | Language selection | Support Python, Java and C# output. | UI selection present; generation planned |
| FR14 | Framework selection | Support Selenium and Playwright output. | UI selection present; generation planned |
| FR15 | Code generation | Generate code for the selected language and framework. | Preview only |
| FR16 | Retry | Try alternative locator strategies when a suggestion is unsuitable. | Planned |
| FR17 | Error handling | Explain invalid input and processing errors. | Planned for locator engine |
| FR18 | History | Keep previous generations available. | Temporary preview history implemented |
| FR19 | Persistent history | Keep history after a page reload or browser restart. | Planned |
| FR20 | Export | Export locators and related code. | Planned |
| FR21 | Element details | Show the target element's tag, attributes and text when available. | Planned |
| FR22 | Live browser inspection | Inspect a live page and highlight its element. | Future browser integration |

## 5. Supported Automation Output

The planned combinations are:

| Language | Framework |
|---|---|
| Python | Selenium |
| Python | Playwright |
| Java | Selenium |
| Java | Playwright |
| C# | Selenium |
| C# | Playwright |

The current interface allows language and framework selection and displays preview snippets. It does not yet generate verified, executable code.

## 6. Example Input and Expected Result

Example HTML:

```html
<div class="login-form">
  <input id="username" type="text" name="username">
  <button id="loginBtn">Login</button>
</div>
```

Example original XPath:

```xpath
/html/body/div/div[2]/button
```

Possible locator suggestions include:

```xpath
//button[@id='loginBtn']
```

```xpath
//div[@class='login-form']//button[@id='loginBtn']
```

Possible CSS selector:

```css
button#loginBtn
```

These are examples only. The future locator engine must check every suggestion against the actual HTML provided by the user before describing it as a verified match.

## 7. Error Handling Requirements

QyxPath should provide useful guidance for common situations.

| Situation | Expected behaviour |
|---|---|
| HTML is empty | Ask the user to provide HTML. |
| Original XPath is empty | Ask the user to provide the XPath. |
| HTML cannot be parsed | Explain the parsing problem. |
| XPath syntax is invalid | Show a clear XPath error. |
| Original XPath finds no element | Explain that the target was not found in the supplied HTML. |
| Locator matches multiple elements | Explain the match count and try a more specific strategy. |
| Locator matches no elements | Suggest another strategy or ask for more surrounding HTML. |
| An attribute may be dynamic | Prefer other useful attributes or relationships where possible. |
| Unsupported language/framework | Explain which combinations are supported. |
| Three generation attempts fail | Ask the user to provide the actual error message for further analysis. |
| Unexpected backend error | Show a friendly message without exposing internal details. |

### 7.1 Planned Retry Strategy

- **Attempt 1:** Try stable attributes such as ID, name, type, accessible labels or other useful attributes.
- **Attempt 2:** Try a different combination of attributes, text or parent-child relationships.
- **Attempt 3:** Try another suitable relationship-based or relative locator strategy.
- **After three unsuccessful attempts:** Ask the user for the actual error message and use it to guide the next suggestion.

The exact strategies will be refined during implementation. A unique match in the supplied HTML does not prove that a locator works on the live webpage.

## 8. Non-Functional Requirements

| Area | Requirement |
|---|---|
| Usability | Keep instructions and error messages understandable for beginners. |
| Performance | Process normal-sized HTML inputs without unnecessary delay. |
| Maintainability | Keep separate responsibilities in separate files and modules. |
| Reliability | Validate generated locators before reporting a successful match. |
| Security | Treat pasted HTML as data and do not execute scripts from it. |
| Accessibility | Support keyboard focus and reduced-motion preferences. |
| Readability | Use meaningful names, consistent formatting and useful comments. |
| Responsiveness | Make the interface usable on desktop and smaller screens. |
| Documentation | Explain the purpose of important files and features. |
| Reusability | Avoid unnecessary duplicate code. |

## 9. Application Scope

### 9.1 Current frontend milestone

The current frontend includes:

- Introductory screen.
- Workspace for HTML and original XPath.
- Results preview.
- History view.
- Guide view.
- Settings view.
- Light, dark and system appearance options.
- Font-size and layout-density preferences.
- Reduced-motion and high-contrast options.
- Language and framework preferences.
- Sample loading and preview interactions.

The current result content is sample/preview content. The frontend is not yet connected to a real locator-generation engine.

### 9.2 First functional backend milestone

The first backend milestone should focus on:

- Receiving HTML and original XPath.
- Validating required input.
- Parsing HTML.
- Identifying the target element.
- Generating XPath and CSS suggestions.
- Checking syntax and match count against the supplied HTML.
- Returning structured results and understandable errors.

### 9.3 Later improvements

After the core locator engine works, the project can add:

- Automation code generation for all six combinations.
- Retry and error-guided suggestions.
- Persistent history.
- Export.
- Browser extension or bookmarklet integration.
- Live webpage inspection and element highlighting.

## 10. Acceptance Criteria

The first working locator-generation milestone will be ready for testing when:

1. The user can submit HTML and an original XPath.
2. The backend can parse the supplied HTML.
3. The target element can be identified when it exists in that HTML.
4. The engine can generate more than one suitable locator where possible.
5. XPath and CSS suggestions can be checked against the supplied HTML.
6. Match counts are reported correctly.
7. Invalid and missing inputs produce understandable errors.
8. The frontend displays the backend response without losing the user's input.

Code generation, persistent history, export and live browser integration have separate acceptance checks and are not required to claim that the first locator engine works.

## 11. Development Practices

While building the project, I will:

- Understand a feature before implementing it.
- Use clear file, function and variable names.
- Add comments where they explain intent or non-obvious logic.
- Keep formatting consistent.
- Separate UI code from locator-processing logic.
- Handle expected errors.
- Test changes before committing them.
- Update documentation when the implementation changes.
- Use meaningful Git commit messages.

## 12. Development Principle

**Understand → Plan → Implement → Test → Review → Document → Commit.**

This is a working specification. I will update it as I learn more and as the project moves from frontend previews to working backend features.
