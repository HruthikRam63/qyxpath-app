"""HTTP endpoints for locator generation."""
from flask import Blueprint, current_app, request

from backend.schemas.locator_schema import validate_locator_request
from backend.services.locator_service import generate_locators
from backend.utils.response_handler import success_response

locator_bp = Blueprint("locators", __name__)


@locator_bp.post("/generate")
def generate():
    """Validate a generation request and return locator suggestions."""
    payload = request.get_json(silent=True)
    data = validate_locator_request(payload)

    max_html = current_app.config["MAX_HTML_LENGTH"]
    if len(data["html"]) > max_html:
        from backend.utils.exceptions import ValidationError
        raise ValidationError(
            f"HTML input exceeds the configured limit of {max_html} characters."
        )

    result = generate_locators(data)
    return success_response(result, message="Locator suggestions generated.")
