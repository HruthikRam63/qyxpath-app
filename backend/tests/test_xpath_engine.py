from backend.engines.html_parser import parse_html
from backend.engines.element_finder import find_target
from backend.engines.xpath_engine import generate_xpath_candidates


def test_xpath_engine_generates_unique_id_candidate():
    root = parse_html('<div><button id="save">Save</button></div>')
    target = find_target(root, "//*[@id='save']")
    candidates = generate_xpath_candidates(target, root)
    assert "//*[@id='save']" in candidates
