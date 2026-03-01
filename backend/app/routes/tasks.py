from flask import Blueprint, request, jsonify
from app.core.database import SessionLocal
from app.services.task_service import (
    create_task,
    get_tasks_for_project,
    update_task_status
)

tasks_bp = Blueprint("tasks", __name__)


@tasks_bp.route("/projects/<int:project_id>/tasks", methods=["POST"])
def create_task_route(project_id):
    data = request.get_json()

    title = data.get("title")
    description = data.get("description")

    if not title or not description:
        return jsonify({"error": "Title and description required"}), 400

    with SessionLocal() as session:
        task = create_task(session, project_id, title, description)

    return jsonify({
        "id": task.id,
        "project_id": task.project_id,
        "title": task.title,
        "description": task.description,
        "status": task.status.value
    }), 201


@tasks_bp.route("/projects/<int:project_id>/tasks", methods=["GET"])
def get_tasks_route(project_id):
    with SessionLocal() as session:
        tasks = get_tasks_for_project(session, project_id)

        result = []
        for t in tasks:
            result.append({
                "id": t.id,
                "project_id": t.project_id,
                "title": t.title,
                "description": t.description,
                "status": t.status.value
            })

    return jsonify(result)


@tasks_bp.route("/tasks/<int:task_id>/status", methods=["PATCH"])
def update_task_status_route(task_id):
    data = request.get_json()
    new_status = data.get("status")

    if not new_status:
        return jsonify({"error": "Status required"}), 400

    with SessionLocal() as session:
        task = update_task_status(session, task_id, new_status)

    return jsonify({
        "id": task.id,
        "status": task.status.value
    })