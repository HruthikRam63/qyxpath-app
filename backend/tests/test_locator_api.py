HTML = '<html><body><button id="save" data-testid="save-button">Save</button></body></html>'


def test_generate_endpoint_returns_xpath_css_and_code(client):
    response = client.post("/api/locators/generate", json={
        "html": HTML,
        "xpath": "//*[@id='save']",
        "language": "python",
        "framework": "selenium",
    })
    assert response.status_code == 200
    body = response.get_json()
    assert body["success"] is True
    assert body["data"]["xpath_suggestions"]
    assert body["data"]["css_suggestions"]
    assert "find_element" in body["data"]["code"]


def test_generate_endpoint_validates_missing_fields(client):
    response = client.post("/api/locators/generate", json={"html": HTML})
    assert response.status_code == 400
    assert response.get_json()["success"] is False
