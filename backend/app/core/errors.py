from flask import jsonify
from app.core.exceptions import (
    ProjectNotFoundError,
    TaskNotFoundError,
    InvalidTransitionError,
    AIValidationError
)


def register_error_handlers(app):

    @app.errorhandler(ProjectNotFoundError)
    def handle_project_not_found(error):
        return jsonify({"error": str(error)}), 404

    @app.errorhandler(TaskNotFoundError)
    def handle_task_not_found(error):
        return jsonify({"error": str(error)}), 404

    @app.errorhandler(InvalidTransitionError)
    def handle_invalid_transition(error):
        return jsonify({"error": str(error)}), 422

    @app.errorhandler(AIValidationError)
    def handle_ai_validation(error):
        return jsonify({"error": str(error)}), 422

    @app.errorhandler(400)
    def handle_bad_request(error):
        return jsonify({"error": "Bad request"}), 400

    @app.errorhandler(404)
    def handle_not_found(error):
        return jsonify({"error": "Not found"}), 404