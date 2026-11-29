"""Locate the intended element using the original XPath."""
from lxml import etree
from backend.utils.exceptions import TargetNotFoundError, InvalidXPathError


def find_target(document, xpath):
    """Evaluate XPath and require exactly one element result."""
    try:
        matches = document.xpath(xpath)
    except (etree.XPathError, TypeError) as exc:
        raise InvalidXPathError(f"The supplied XPath is invalid: {exc}") from exc

    elements = [item for item in matches if isinstance(item, etree._Element)]
    if not elements:
        raise TargetNotFoundError(
            "The supplied XPath did not identify an element in the provided HTML."
        )
    if len(elements) > 1:
        raise TargetNotFoundError(
            f"The supplied XPath matched {len(elements)} elements. Provide an XPath that identifies one target."
        )
    return elements[0]
