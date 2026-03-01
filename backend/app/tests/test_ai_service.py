from app.services.ai_service import validate_ai_output
from app.core.exceptions import AIValidationError


def test_valid_ai_output():
    raw = """
    {
        "tasks": [
            {
                "title": "Task 1",
                "description": "Description 1"
            },
            {
                "title": "Task 2",
                "description": "Description 2"
            }
        ]
    }
    """

    result = validate_ai_output(raw)

    assert len(result) == 2
    assert result[0]["title"] == "Task 1"


def test_missing_tasks_field():
    raw = """
    {
        "items": []
    }
    """

    try:
        validate_ai_output(raw)
        assert False
    except AIValidationError:
        assert True


def test_tasks_not_list():
    raw = """
    {
        "tasks": "not a list"
    }
    """

    try:
        validate_ai_output(raw)
        assert False
    except AIValidationError:
        assert True


def test_missing_title_or_description():
    raw = """
    {
        "tasks": [
            {
                "title": "Task 1"
            }
        ]
    }
    """

    try:
        validate_ai_output(raw)
        assert False
    except AIValidationError:
        assert True


def test_invalid_json():
    raw = "This is not JSON"

    try:
        validate_ai_output(raw)
        assert False
    except AIValidationError:
        assert True