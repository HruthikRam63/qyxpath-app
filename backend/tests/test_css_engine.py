from backend.engines.html_parser import parse_html
from backend.engines.element_finder import find_target
from backend.engines.css_engine import generate_css_candidates
from backend.engines.locator_validator import validate_candidates


def test_css_engine_generates_unique_id_selector():
    root = parse_html('<div><button id="save">Save</button></div>')
    target = find_target(root, "//*[@id='save']")
    candidates = generate_css_candidates(target, root)
    results = validate_candidates(root, candidates, target, selector_type="css")
    assert any(item["is_unique"] for item in results)
