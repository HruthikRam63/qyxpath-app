"""Evaluate generated selectors and report their match counts."""
from lxml import etree
from lxml.cssselect import CSSSelector


def validate_candidates(document, candidates, target, selector_type="xpath"):
    """Return match count and uniqueness for each candidate selector."""
    results = []
    for selector in candidates:
        try:
            if selector_type == "css":
                matches = CSSSelector(selector)(document)
            else:
                matches = document.xpath(selector)
            element_matches = [m for m in matches if isinstance(m, etree._Element)]
            count = len(element_matches)
            points_to_target = any(item is target for item in element_matches)
            results.append({
                "selector": selector,
                "match_count": count,
                "is_unique": count == 1 and points_to_target,
                "matches_target": points_to_target,
                "valid": True,
            })
        except (etree.XPathError, ValueError, TypeError) as exc:
            results.append({
                "selector": selector,
                "match_count": 0,
                "is_unique": False,
                "matches_target": False,
                "valid": False,
                "error": str(exc),
            })
    return results
