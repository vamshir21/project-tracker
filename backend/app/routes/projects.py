from flask import Blueprint, request, jsonify
from app.core.database import SessionLocal
from app.services.project_service import (
    create_project,
    get_project,
    get_all_projects,
    get_project_progress
)

projects_bp = Blueprint("projects", __name__)


@projects_bp.route("/projects", methods=["POST"])
def create_project_route():
    data = request.get_json()

    name = data.get("name")
    description = data.get("description")

    if not name or not description:
        return jsonify({"error": "Name and description required"}), 400

    with SessionLocal() as session:
        project = create_project(session, name, description)

    return jsonify({
        "id": project.id,
        "name": project.name,
        "description": project.description
    }), 201


@projects_bp.route("/projects", methods=["GET"])
def get_all_projects_route():
    with SessionLocal() as session:
        projects = get_all_projects(session)

        result = []
        for p in projects:
            result.append({
                "id": p.id,
                "name": p.name,
                "description": p.description
            })

    return jsonify(result)


@projects_bp.route("/projects/<int:project_id>", methods=["GET"])
def get_project_route(project_id):
    with SessionLocal() as session:
        project = get_project(session, project_id)
        progress = get_project_progress(session, project_id)

    return jsonify({
        "id": project.id,
        "name": project.name,
        "description": project.description,
        "progress": progress
    })