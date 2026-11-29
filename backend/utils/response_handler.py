"""Consistent JSON response helpers."""
from flask import jsonify


def success_response(data, message="Request completed.", status_code=200):
    """Wrap successful endpoint data in a predictable response envelope."""
    return jsonify({
        "success": True,
        "message": message,
        "data": data,
    }), status_code
