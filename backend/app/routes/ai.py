from flask import Blueprint, jsonify
from app.core.database import SessionLocal
from app.services.project_service import get_project
from app.services.ai_service import validate_ai_output
from app.ai.prompts import build_suggest_tasks_prompt
from app.ai.client import call_llm
from config import Config

ai_bp = Blueprint("ai", __name__)


@ai_bp.route("/projects/<int:project_id>/ai-suggest-tasks", methods=["POST"])
def ai_suggest_tasks(project_id):
    if not Config.AI_API_KEY:
        return jsonify({"error": "AI not configured"}), 500

    with SessionLocal() as session:
        project = get_project(session, project_id)

    prompt = build_suggest_tasks_prompt(
        project.name,
        project.description
    )

    raw_output = call_llm(prompt)
    tasks = validate_ai_output(raw_output)

    return jsonify({
        "suggestions": tasks
    })