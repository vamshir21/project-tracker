from sqlalchemy.orm import Session
from sqlalchemy import select, func

from app.models.project import Project
from app.models.task import Task
from app.core.exceptions import ProjectNotFoundError


def create_project(session: Session, name: str, description: str):
    project = Project(
        name=name,
        description=description
    )

    session.add(project)
    session.commit()
    session.refresh(project)

    return project


def get_project(session: Session, project_id: int):
    stmt = select(Project).where(Project.id == project_id)
    project = session.execute(stmt).scalar_one_or_none()

    if not project:
        raise ProjectNotFoundError(f"Project {project_id} not found")

    return project


def get_all_projects(session: Session):
    stmt = select(Project)
    result = session.execute(stmt).scalars().all()
    return result


def get_project_progress(session: Session, project_id: int):
    # ensure project exists
    get_project(session, project_id)

    total_stmt = select(func.count()).where(Task.project_id == project_id)
    done_stmt = select(func.count()).where(
        Task.project_id == project_id,
        Task.status == "DONE"
    )

    total = session.execute(total_stmt).scalar()
    done = session.execute(done_stmt).scalar()

    if total == 0:
        return 0

    return round((done / total) * 100, 2)