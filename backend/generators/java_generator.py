"""Generate Java automation snippets."""
def _java_string(value):
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def generate_java(framework, xpath, css=None):
    """Create a Java Selenium or Playwright snippet."""
    if framework == "selenium":
        return (
            "import org.openqa.selenium.By;\n"
            "import org.openqa.selenium.WebElement;\n\n"
            f"By locator = By.xpath({_java_string(xpath)});\n"
            "WebElement element = driver.findElement(locator);\n"
        )
    return (
        "import com.microsoft.playwright.Locator;\n\n"
        f"Locator element = page.locator({_java_string('xpath=' + xpath)});\n"
    )
