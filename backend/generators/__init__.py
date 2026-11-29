"""Automation snippet generator dispatcher."""
from backend.generators.python_generator import generate_python
from backend.generators.java_generator import generate_java
from backend.generators.csharp_generator import generate_csharp


def generate_code(language, framework, xpath, css=None):
    """Dispatch to the selected language generator."""
    generators = {
        "python": generate_python,
        "java": generate_java,
        "csharp": generate_csharp,
    }
    return generators[language](framework=framework, xpath=xpath, css=css)
