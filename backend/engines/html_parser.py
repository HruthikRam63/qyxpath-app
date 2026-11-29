"""Parse HTML fragments safely into an lxml document."""
from lxml import etree, html as lxml_html
from backend.utils.exceptions import HTMLParseError


def parse_html(source):
    """Parse supplied HTML using a tolerant HTML parser.

    This parses the provided snippet only; it does not fetch or execute a page.
    Network access, scripts and browser JavaScript are intentionally excluded.
    """
    if not isinstance(source, str) or not source.strip():
        raise HTMLParseError("HTML input is empty.")

    parser = lxml_html.HTMLParser(
        recover=True,
        remove_comments=False,
        no_network=True,
        huge_tree=False,
    )
    try:
        # fromstring accepts fragments and wraps them into a usable tree.
        return lxml_html.fromstring(source, parser=parser)
    except (etree.ParserError, etree.XMLSyntaxError, ValueError) as exc:
        raise HTMLParseError(f"Could not parse the supplied HTML: {exc}") from exc
