
"""Flask application factory and local development entry point."""
from __future__ import annotations

import logging
from pathlib import Path

from flask import Flask, jsonify, render_template
from werkzeug.exceptions import HTTPException

from backend.config import get_config
from backend.routes import register_blueprints
from backend.utils.exceptions import QyxPathError


# Locate the existing frontend directory.
PROJECT_ROOT = Path(__file__).resolve().parent.parent
FRONTEND_DIR = PROJECT_ROOT / "frontend"


def create_app(config_object=None) -> Flask:
    """Create and configure the Flask application."""

    app = Flask(
        __name__,
        template_folder=str(FRONTEND_DIR),
        static_folder=str(FRONTEND_DIR),
        static_url_path="/static",
    )

    app.config.from_object(config_object or get_config())

    logging.basicConfig(
        level=getattr(
            logging,
            app.config.get("LOG_LEVEL", "INFO").upper(),
            logging.INFO,
        ),
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
    )

    app.config.setdefault("MAX_CONTENT_LENGTH", 2 * 1024 * 1024)

    register_blueprints(app)

    # Render the actual QyxPath frontend.
    @app.route("/")
    def home():
        return render_template("index.html")

    @app.errorhandler(QyxPathError)
    def handle_qyxpath_error(error: QyxPathError):
        return jsonify({
            "success": False,
            "error": {
                "code": error.code,
                "message": error.message,
            },
        }), error.status_code

    @app.errorhandler(HTTPException)
    def handle_http_error(error: HTTPException):
        return jsonify({
            "success": False,
            "error": {
                "code": error.name.upper().replace(" ", "_"),
                "message": error.description,
            },
        }), error.code

    @app.errorhandler(Exception)
    def handle_unexpected_error(error: Exception):
        app.logger.exception("Unhandled backend exception")
        return jsonify({
            "success": False,
            "error": {
                "code": "INTERNAL_SERVER_ERROR",
                "message": "An unexpected server error occurred.",
            },
        }), 500

    return app


if __name__ == "__main__":
    application = create_app()
    application.run(
        host=application.config["HOST"],
        port=application.config["PORT"],
        debug=application.config["DEBUG"],
    )
