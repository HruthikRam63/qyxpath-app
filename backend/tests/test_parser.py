import pytest
from backend.engines.html_parser import parse_html
from backend.utils.exceptions import HTMLParseError


def test_parser_reads_html_fragment():
    root = parse_html('<button id="save">Save</button>')
    assert root.xpath(".//button[@id='save']")


def test_parser_rejects_empty_html():
    with pytest.raises(HTMLParseError):
        parse_html(" ")
