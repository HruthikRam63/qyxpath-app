"""Coordinate parsing, target discovery, locator creation and code generation."""
from backend.engines.html_parser import parse_html
from backend.engines.element_finder import find_target
from backend.engines.xpath_engine import generate_xpath_candidates
from backend.engines.css_engine import generate_css_candidates
from backend.engines.locator_validator import validate_candidates
from backend.generators import generate_code


def generate_locators(data):
    """Run the complete locator-generation pipeline for one request."""
    document = parse_html(data["html"])
    target = find_target(document, data["xpath"])

    xpath_candidates = generate_xpath_candidates(target, document)
    css_candidates = generate_css_candidates(target, document)

    validated_xpath = validate_candidates(document, xpath_candidates, target)
    validated_css = validate_candidates(document, css_candidates, target, selector_type="css")

    selected_xpath = next(
        (item["selector"] for item in validated_xpath if item["is_unique"]),
        data["xpath"],
    )
    code = generate_code(
        language=data["language"],
        framework=data["framework"],
        xpath=selected_xpath,
        css=next((item["selector"] for item in validated_css if item["is_unique"]), None),
    )

    return {
        "target": {
            "tag": target.tag,
            "id": target.get("id"),
            "name": target.get("name"),
            "text": " ".join("".join(target.itertext()).split())[:160],
        },
        "original_xpath": data["xpath"],
        "xpath_suggestions": validated_xpath,
        "css_suggestions": validated_css,
        "code": code,
        "selected_language": data["language"],
        "selected_framework": data["framework"],
        "notes": [
            "Selectors are evaluated only against the HTML supplied in this request.",
            "A selector unique in this fragment may not be unique on the full live page.",
            "CSS suggestions are omitted when an equivalent CSS selector cannot be safely derived.",
        ],
    }
