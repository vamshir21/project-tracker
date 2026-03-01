from flask import Flask
from flask_cors import CORS

from config import Config
from app.core.database import Base, engine

from app.routes.projects import projects_bp
from app.routes.tasks import tasks_bp
from app.routes.ai import ai_bp
from app.core.errors import register_error_handlers

import os
print("Current Working Directory:", os.getcwd())


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)


    CORS(app, resources={r"/*": {"origins": "*"}})

    Base.metadata.create_all(bind=engine)

    app.register_blueprint(projects_bp)
    app.register_blueprint(tasks_bp)
    app.register_blueprint(ai_bp)

    register_error_handlers(app)

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True)