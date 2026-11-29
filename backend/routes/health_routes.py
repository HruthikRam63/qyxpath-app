"""Health and readiness endpoints."""
from flask import Blueprint, jsonify

health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health():
    """Simple liveness endpoint for local checks and deployment probes."""
    return jsonify({
        "success": True,
        "service": "QyxPath API",
        "status": "healthy",
        "version": "1.0.0",
    }), 200
