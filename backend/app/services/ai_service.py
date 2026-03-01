import json
import re
from app.core.exceptions import AIValidationError


def validate_ai_output(raw_content: str):
    # Remove markdown code blocks if present
    raw_content = re.sub(r"```json|```", "", raw_content).strip()

    try:
        data = json.loads(raw_content)
    except json.JSONDecodeError:
        raise AIValidationError("LLM did not return valid JSON")

    if "tasks" not in data:
        raise AIValidationError("Missing 'tasks' field")

    if not isinstance(data["tasks"], list):
        raise AIValidationError("'tasks' must be a list")

    validated_tasks = []

    for task in data["tasks"]:
        if "title" not in task or "description" not in task:
            raise AIValidationError("Each task must have title and description")

        if not isinstance(task["title"], str) or not isinstance(task["description"], str):
            raise AIValidationError("Invalid task format")

        validated_tasks.append({
            "title": task["title"].strip(),
            "description": task["description"].strip()
        })

    return validated_tasks