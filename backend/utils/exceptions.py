"""Application-specific exceptions translated into consistent API responses."""


class QyxPathError(Exception):
    """Base exception carrying a safe message and HTTP status."""
    def __init__(self, message, code="QYXPATH_ERROR", status_code=400):
        super().__init__(message)
        self.message = message
        self.code = code
        self.status_code = status_code


class ValidationError(QyxPathError):
    def __init__(self, message):
        super().__init__(message, "VALIDATION_ERROR", 400)


class HTMLParseError(QyxPathError):
    def __init__(self, message):
        super().__init__(message, "HTML_PARSE_ERROR", 400)


class InvalidXPathError(QyxPathError):
    def __init__(self, message):
        super().__init__(message, "INVALID_XPATH", 400)


class TargetNotFoundError(QyxPathError):
    def __init__(self, message):
        super().__init__(message, "TARGET_NOT_FOUND", 422)
