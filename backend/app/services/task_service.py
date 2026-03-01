from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.task import Task, TaskStatus
from app.models.project import Project
from app.core.exceptions import ProjectNotFoundError, TaskNotFoundError, InvalidTransitionError


def create_task(session: Session, project_id: int, title: str, description: str):
    # Ensure project exists
    project_stmt = select(Project).where(Project.id == project_id)
    project = session.execute(project_stmt).scalar_one_or_none()

    if not project:
        raise ProjectNotFoundError(f"Project {project_id} not found")

    task = Task(
        project_id=project_id,
        title=title,
        description=description,
        status=TaskStatus.TODO
    )

    session.add(task)
    session.commit()
    session.refresh(task)

    return task


def get_tasks_for_project(session: Session, project_id: int):
    stmt = select(Task).where(Task.project_id == project_id)
    return session.execute(stmt).scalars().all()


def update_task_status(session: Session, task_id: int, new_status: str):
    stmt = select(Task).where(Task.id == task_id)
    task = session.execute(stmt).scalar_one_or_none()

    if not task:
        raise TaskNotFoundError(f"Task {task_id} not found")

    current_status = task.status

    # Convert string to Enum
    try:
        new_status_enum = TaskStatus(new_status)
    except ValueError:
        raise InvalidTransitionError("Invalid status value")

    # Enforce state transitions
    if current_status == TaskStatus.TODO and new_status_enum == TaskStatus.IN_PROGRESS:
        pass
    elif current_status == TaskStatus.IN_PROGRESS and new_status_enum == TaskStatus.DONE:
        pass
    else:
        raise InvalidTransitionError(
            f"Cannot transition from {current_status.value} to {new_status_enum.value}"
        )

    task.status = new_status_enum
    session.commit()
    session.refresh(task)

    return task