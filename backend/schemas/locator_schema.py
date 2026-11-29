"""Small dependency-free validation layer for locator API requests."""
from backend.utils.exceptions import ValidationError

SUPPORTED_LANGUAGES = {"python", "java", "csharp"}
SUPPORTED_FRAMEWORKS = {"selenium", "playwright"}


def validate_locator_request(payload):
    """Validate and normalize the JSON body expected by POST /generate.

    Required:
        html: HTML fragment or document as a string.
        xpath: original XPath copied from browser developer tools.

    Optional:
        language: python, java, or csharp (defaults to python).
        framework: selenium or playwright (defaults to selenium).
    """
    if not isinstance(payload, dict):
        raise ValidationError("Request body must be a JSON object.")

    html = payload.get("html")
    xpath = payload.get("xpath")

    if not isinstance(html, str) or not html.strip():
        raise ValidationError("The 'html' field is required and must be a non-empty string.")
    if not isinstance(xpath, str) or not xpath.strip():
        raise ValidationError("The 'xpath' field is required and must be a non-empty string.")

    language = str(payload.get("language", "python")).strip().lower()
    framework = str(payload.get("framework", "selenium")).strip().lower()

    if language not in SUPPORTED_LANGUAGES:
        raise ValidationError(
            f"Unsupported language '{language}'. Choose: {', '.join(sorted(SUPPORTED_LANGUAGES))}."
        )
    if framework not in SUPPORTED_FRAMEWORKS:
        raise ValidationError(
            f"Unsupported framework '{framework}'. Choose: {', '.join(sorted(SUPPORTED_FRAMEWORKS))}."
        )

    return {
        "html": html,
        "xpath": xpath.strip(),
        "language": language,
        "framework": framework,
    }
