"""Generate readable XPath candidates from a located lxml element."""
from lxml import etree


# Attributes commonly intended as test hooks. Their presence does not guarantee
# stability, but they are usually better candidates than generated CSS classes.
PREFERRED_ATTRIBUTES = (
    "data-testid", "data-test", "data-qa", "name",
    "aria-label", "placeholder", "title", "type",
)


def _xpath_literal(value):
    """Quote arbitrary text safely for XPath 1.0 string literals."""
    if "'" not in value:
        return f"'{value}'"
    if '"' not in value:
        return f'"{value}"'
    parts = value.split("'")
    quoted = [f"'{part}'" for part in parts]
    return "concat(" + ', "\'", '.join(quoted) + ")"


def _absolute_xpath(element):
    """Build a positional absolute XPath from the document root."""
    segments = []
    current = element
    while current is not None and isinstance(current.tag, str):
        tag = current.tag
        parent = current.getparent()
        if parent is not None:
            siblings = [child for child in parent if child.tag == tag]
            position = siblings.index(current) + 1
            segments.append(f"{tag}[{position}]")
        else:
            segments.append(tag)
        current = parent
    return "/" + "/".join(reversed(segments))


def generate_xpath_candidates(target, document):
    """Return candidate XPath strings, ordered from preferred to fallback."""
    candidates = []

    element_id = target.get("id")
    if element_id:
        candidates.append(f"//*[@id={_xpath_literal(element_id)}]")

    for attribute in PREFERRED_ATTRIBUTES:
        value = target.get(attribute)
        if value:
            candidates.append(
                f"//{target.tag}[@{attribute}={_xpath_literal(value)}]"
            )

    # Class matching uses the standard token-safe contains pattern.
    class_value = target.get("class", "").strip()
    if class_value:
        for class_name in class_value.split():
            candidates.append(
                f"//{target.tag}[contains(concat(' ', normalize-space(@class), ' '), "
                f"{_xpath_literal(' ' + class_name + ' ')})]"
            )

    text_value = " ".join("".join(target.itertext()).split())
    if text_value and len(text_value) <= 80:
        candidates.append(
            f"//{target.tag}[normalize-space(.)={_xpath_literal(text_value)}]"
        )

    candidates.append(_absolute_xpath(target))

    # Preserve order while removing duplicate expressions.
    return list(dict.fromkeys(candidates))
