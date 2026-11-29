"""Generate Python automation snippets."""
def generate_python(framework, xpath, css=None):
    """Create a small Python snippet for Selenium or Playwright."""
    if framework == "selenium":
        return (
            "from selenium.webdriver.common.by import By\n\n"
            "locator = (By.XPATH, " + repr(xpath) + ")\n"
            "element = driver.find_element(*locator)\n"
        )
    return (
        "from playwright.sync_api import Page\n\n"
        "def find_target(page: Page):\n"
        "    return page.locator(" + repr("xpath=" + xpath) + ")\n"
    )
