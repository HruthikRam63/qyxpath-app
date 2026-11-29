"""Centralized application configuration."""
from __future__ import annotations

import os
from pathlib import Path

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    # python-dotenv is optional; environment variables still work without it.
    pass


class Config:
    """Default configuration shared by local and deployed environments."""
    SECRET_KEY = os.getenv("SECRET_KEY", "change-this-development-secret")
    DEBUG = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    TESTING = False
    HOST = os.getenv("HOST", "127.0.0.1")
    PORT = int(os.getenv("PORT", "5000"))
    LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
    MAX_CONTENT_LENGTH = int(os.getenv("MAX_CONTENT_LENGTH", str(2 * 1024 * 1024)))
    MAX_HTML_LENGTH = int(os.getenv("MAX_HTML_LENGTH", str(1 * 1024 * 1024)))


class TestingConfig(Config):
    """Safe settings used by automated tests."""
    TESTING = True
    SECRET_KEY = "test-secret"


def get_config():
    """Return the appropriate configuration class."""
    if os.getenv("APP_ENV", "development").lower() == "testing":
        return TestingConfig
    return Config
