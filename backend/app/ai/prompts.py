def build_suggest_tasks_prompt(project_name: str, description: str) -> str:
    return f"""
You are a structured task planner.

Project Name:
{project_name}

Project Description:
{description}

Generate 5 clear, actionable tasks.

Return ONLY valid JSON in this format:

{{
  "tasks": [
    {{
      "title": "Task title",
      "description": "Short explanation"
    }}
  ]
}}

Do not include markdown.
Do not include explanations.
Return JSON only.
"""