"""Generate conservative CSS selector candidates."""
import re


def _css_escape_string(value):
    """Escape a string for a quoted CSS attribute selector."""
    return value.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\a ")


def generate_css_candidates(target, document):
    """Return CSS candidates; XPath-only features are not guessed."""
    candidates = []
    element_id = target.get("id")
    if element_id:
        # CSS identifiers may need escaping; attribute syntax is safer.
        candidates.append(f'[id="{_css_escape_string(element_id)}"]')

    for attribute in ("data-testid", "data-test", "data-qa", "name", "aria-label"):
        value = target.get(attribute)
        if value:
            candidates.append(
                f'{target.tag}[{attribute}="{_css_escape_string(value)}"]'
            )

    # A class selector is useful only when every class token is valid as a
    # conservative CSS identifier. Attribute selectors above remain preferred.
    classes = target.get("class", "").split()
    if classes and all(re.match(r"^[A-Za-z_][A-Za-z0-9_-]*$", c) for c in classes):
        candidates.append(target.tag + "".join(f".{c}" for c in classes))

    return list(dict.fromkeys(candidates))
