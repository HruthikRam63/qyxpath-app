"""Generate C# automation snippets."""
def _csharp_string(value):
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def generate_csharp(framework, xpath, css=None):
    """Create a C# Selenium or Playwright snippet."""
    if framework == "selenium":
        return (
            "using OpenQA.Selenium;\n\n"
            f"By locator = By.XPath({_csharp_string(xpath)});\n"
            "IWebElement element = driver.FindElement(locator);\n"
        )
    return (
        "using Microsoft.Playwright;\n\n"
        f"ILocator element = page.Locator({_csharp_string('xpath=' + xpath)});\n"
    )
