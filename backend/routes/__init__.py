"""Register API blueprints with the Flask application."""
from backend.routes.health_routes import health_bp
from backend.routes.locator_routes import locator_bp


def register_blueprints(app):
    """Attach all route groups to the application."""
    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(locator_bp, url_prefix="/api/locators")
