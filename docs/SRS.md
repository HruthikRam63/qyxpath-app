# QyxPath – Software Requirements Specification (SRS)

**Document Version:** 1.0  
**Project Name:** QyxPath  
**Project Type:** Web-based Application  
**Status:** Initial Requirements Draft

---

# 1. Introduction

## 1.1 What is QyxPath?

QyxPath is a web-based Automatic XPath Generator designed to help automation testers generate, validate and improve XPath expressions without having to write complicated XPath syntax manually.

Users can provide the HTML code of the complete container or section where their target element is located. They will also provide the original XPath copied from Chrome Developer Tools (DevTools) for the particular element they want to interact with.

QyxPath will analyse the supplied HTML and XPath, identify the target element and generate multiple improved XPath expressions and CSS selectors.

Users can verify the generated XPath expressions, check whether they identify the correct element uniquely, and select their preferred programming language and automation framework to generate ready-to-use Selenium or Playwright code.

If a generated locator is incorrect or does not work as expected, QyxPath will try alternative approaches. After three unsuccessful attempts, it will ask the user to provide the error message so that it can suggest a better locator.

The main goal is to make XPath generation easier for beginners while providing useful and reliable locators for experienced automation testers.

## 1.2 Problem Statement

Writing XPath manually can be difficult, especially when working with complex websites, dynamically generated IDs and elements that have similar HTML structures.

Sometimes, the XPath copied directly from browser DevTools is too lengthy, contains unnecessary indexes or breaks when the website structure changes.

QyxPath aims to solve this problem by analysing the supplied HTML and generating simpler, more reliable and reusable locators.

## 1.3 Target Users

- Beginners learning Selenium and Playwright.
- Manual testers moving into automation testing.
- Automation testers who frequently work with XPath.
- Selenium and Playwright developers.
- Experienced QA engineers who want to save time while creating locators.

---

# 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Python Flask |
| HTML Parsing | BeautifulSoup / lxml |
| XPath Processing | lxml |
| Automation Code Generation | Python |
| Version Control | Git and GitHub |
| Automation Testing | Playwright + Pytest (separate project) |

**Note:** The generated automation code will support Python, Java and C#, even though our application itself will initially be developed using Python.

---

# 3. How QyxPath Will Work

The expected application workflow is:

1. The user opens the QyxPath website.
2. The user pastes the complete HTML container of the section containing the target element.
3. The user pastes the original XPath copied from Chrome DevTools.
4. QyxPath analyses the supplied HTML and original XPath.
5. It identifies the target element.
6. It generates multiple XPath expressions and CSS selectors.
7. It checks the generated locators for syntax and uniqueness against the supplied HTML.
8. The user can copy a suggested XPath and verify it in Chrome DevTools.
9. The user selects a programming language and automation framework.
10. QyxPath generates the corresponding automation code.
11. If the locator is not suitable, the user can request another generation attempt.
12. If all three attempts fail, QyxPath asks the user to provide the error details.

---

# 4. Functional Requirements

These are the features QyxPath should provide.

| ID | Requirement | Description |
|---|---|---|
| FR01 | HTML Input | Allow users to paste the complete HTML container. |
| FR02 | XPath Input | Allow users to paste the original XPath copied from DevTools. |
| FR03 | HTML Analysis | Read and analyse the supplied HTML structure. |
| FR04 | Element Identification | Identify the target element using the original XPath. |
| FR05 | XPath Generation | Generate multiple XPath suggestions for the target element. |
| FR06 | CSS Generation | Generate alternative CSS selectors. |
| FR07 | Relative XPath | Generate shorter and more meaningful relative XPath expressions. |
| FR08 | Dynamic ID Handling | Avoid depending on unstable or dynamically generated IDs. |
| FR09 | Parent-Child Relationships | Generate XPath using parent, child and sibling relationships when required. |
| FR10 | Uniqueness Validation | Check how many elements each generated locator matches. |
| FR11 | Locator Copy | Allow users to copy generated XPath and CSS selectors. |
| FR12 | Language Selection | Allow users to select Python, Java or C#. |
| FR13 | Framework Selection | Allow users to select Selenium or Playwright. |
| FR14 | Code Generation | Generate automation code based on the selected language and framework. |
| FR15 | Retry Mechanism | Allow users to generate alternative locators when the current suggestions are unsuitable. |
| FR16 | Error Handling | Identify common errors and provide understandable suggestions. |
| FR17 | Locator History | Save previously generated locators. |
| FR18 | Export | Allow users to export generated locators and related code. |
| FR19 | Element Information | Display the identified element's tag, attributes and text where available. |
| FR20 | Browser Highlighting | Highlight the actual selected element through future browser integration. |

---

# 5. Inputs and Expected Outputs

| User Input | Expected Output |
|---|---|
| Complete HTML container | Parsed HTML structure |
| Original XPath | Identified target element, if present |
| Target element | Multiple XPath suggestions |
| Target element | CSS selector suggestions |
| Programming language | Language-specific automation code |
| Automation framework | Selenium or Playwright code |
| Error message | Alternative locator suggestions |

## 5.1 Supported Automation Combinations

| Programming Language | Selenium | Playwright |
|---|---|---|
| Python | Yes | Yes |
| Java | Yes | Yes |
| C# | Yes | Yes |

## 5.2 Example Output

Suppose the user provides:

```html
<div class="login-form">
    <input id="username" type="text" name="username">
    <button id="loginBtn">Login</button>
</div>
```

Original XPath:

```xpath
/html/body/div/div[2]/button
```

QyxPath should identify the button and suggest locators such as:

```xpath
//button[@id='loginBtn']
```

```xpath
//div[@class='login-form']//button[@id='loginBtn']
```

CSS selector:

```css
button#loginBtn
```

These are example suggestions. The application must validate each one against the supplied HTML before presenting it as a verified match.

---

# 6. Error Handling and Retry Mechanism

QyxPath should handle common problems instead of simply displaying technical errors.

| Case | Situation | Expected Behaviour |
|---|---|---|
| Case 1 | Valid HTML and XPath | Identify the element and generate locators. |
| Case 2 | Dynamic ID | Try stable attributes such as name, type and class. |
| Case 3 | Multiple matching elements | Try parent-child or sibling relationships to make the locator more specific. |
| Case 4 | Invalid XPath | Display an understandable XPath syntax error. |
| Case 5 | Element not found | Check the supplied HTML and suggest alternative identification methods. |
| Case 6 | Non-unique XPath | Generate a more specific XPath. |
| Case 7 | Invalid HTML | Display a parsing warning and request corrected HTML if necessary. |
| Case 8 | Empty input | Ask the user to provide the missing information. |
| Case 9 | Three unsuccessful attempts | Ask the user to provide the actual error message. |
| Case 10 | Unsupported language or framework | Display a clear message instead of generating incorrect code. |

## 6.1 Retry Mechanism

The retry process should work as follows:

**Attempt 1:** Generate XPath using stable attributes such as ID, name, type and other available attributes.

**Attempt 2:** If the first approach is unsuitable, try parent-child relationships, text and alternative attributes.

**Attempt 3:** Try a different locator strategy using the available HTML structure.

**After three unsuccessful attempts:** Ask the user to provide the error message.

QyxPath should analyse the provided error and suggest another approach.

**Important:** A successful XPath uniqueness check does not automatically mean the locator works on the live website. The actual webpage must also be checked when browser integration is available.

---

# 7. Non-Functional Requirements

These describe how the application should behave and how we should develop it.

| Category | Requirement |
|---|---|
| Usability | The interface should be simple enough for beginners. |
| Performance | Locator generation should complete quickly for normal HTML inputs. |
| Maintainability | Keep the code organised into separate files and modules. |
| Reliability | Generated locators should be validated before being presented as successful. |
| Scalability | Allow additional languages and automation frameworks in the future. |
| Security | Safely process pasted HTML and avoid executing user-provided scripts. |
| Readability | Use meaningful names for files, functions, variables and classes. |
| Documentation | Maintain documentation explaining important files and functions. |
| Reusability | Avoid unnecessary duplicate code. |
| Error Messages | Display errors in understandable language. |

---

# 8. Application Scope

To avoid making the first version unnecessarily complicated, development will happen in stages.

## 8.1 Version 1 – Core Application

The first version should include:

- HTML container input.
- Original XPath input.
- HTML parsing.
- Target element identification.
- Multiple XPath generation.
- CSS selector generation.
- Relative XPath generation.
- Dynamic ID handling.
- Locator syntax validation.
- Locator uniqueness validation.
- Copy functionality.
- Programming language selection.
- Automation framework selection.
- Selenium and Playwright code generation.
- Retry mechanism.
- Common error handling.

## 8.2 Version 2 – Additional Features

After the core application works properly, we can introduce:

- Locator history.
- Export functionality.
- Live webpage inspection.
- Actual element highlighting.
- Chrome extension integration.
- More advanced error analysis.
- Additional locator strategies.

**Scope clarification:** Version 1 will work with HTML and XPath supplied by the user. It will not directly inspect another website or guarantee that a locator works on the live page. That capability requires browser integration.

---

# 9. Development and Implementation Plan

We will build QyxPath one feature at a time.

| Phase | Work | Expected Result |
|---|---|---|
| 1 | Requirements finalization | Approved SRS |
| 2 | UI/UX planning | Basic wireframes and screen design |
| 3 | Frontend development | Working website interface |
| 4 | Flask backend development | Backend API structure |
| 5 | HTML parsing | Ability to analyse supplied HTML |
| 6 | XPath generation | Multiple XPath suggestions |
| 7 | CSS generation | CSS selector suggestions |
| 8 | Locator validation | Syntax and uniqueness results |
| 9 | Code generation | Selenium and Playwright code |
| 10 | Retry and error handling | Alternative locator suggestions |
| 11 | History and export | Saved and downloadable results |
| 12 | Documentation and review | Completed development milestone |

---

# 10. Acceptance Criteria

The first version will be considered ready for testing when:

1. Users can paste HTML and an original XPath.
2. The application can identify the target element when it exists in the supplied HTML.
3. Multiple XPath suggestions are generated.
4. CSS selectors are generated.
5. The generated locators can be checked for syntax and uniqueness.
6. Users can select Python, Java or C#.
7. Users can select Selenium or Playwright.
8. Appropriate automation code is generated.
9. Invalid inputs and common errors are handled.
10. The retry process works up to three attempts.
11. The application provides understandable error messages.
12. The main features have been documented.

---

# 11. Project Development Standards

Throughout development, we will maintain the following practices:

- Use meaningful file, function, class and variable names.
- Maintain consistent indentation and code formatting.
- Add comments for important logic and processing steps.
- Keep different responsibilities in separate modules.
- Avoid unnecessary duplicate code.
- Handle exceptions properly.
- Maintain README.md and technical documentation.
- Use Git for version control.
- Make meaningful commits after completing features.
- Verify functionality before pushing changes.
- Keep private credentials and configuration outside source code.

---

# 12. Future Development Direction

QyxPath should eventually become a useful locator-generation assistant that helps automation testers spend less time writing and debugging XPath expressions.

The initial goal is to make the tool work reliably with pasted HTML. Once that is achieved, we can expand it to support live webpage inspection, browser integration and more advanced automation features.

**Our development principle:**

Understand the requirement → Plan the solution → Implement → Verify → Review → Document → Commit.

---

**End of SRS – Version 1.0**

*This document describes the initial agreed requirements. Any additional features or changes will be recorded as the project develops.*