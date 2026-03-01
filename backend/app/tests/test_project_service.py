from app.services.project_service import (
    create_project,
    get_project,
    get_all_projects,
    get_project_progress
)
from app.services.task_service import create_task, update_task_status
from app.core.exceptions import ProjectNotFoundError


def test_create_project(test_session):
    project = create_project(
        test_session,
        name="Test Project",
        description="Testing project creation"
    )

    assert project.id is not None
    assert project.name == "Test Project"


def test_get_nonexistent_project(test_session):
    try:
        get_project(test_session, 999)
        assert False  # Should not reach here
    except ProjectNotFoundError:
        assert True


def test_get_all_projects(test_session):
    create_project(test_session, "P1", "Desc1")
    create_project(test_session, "P2", "Desc2")

    projects = get_all_projects(test_session)

    assert len(projects) == 2


def test_project_progress_calculation(test_session):
    project = create_project(test_session, "Progress Test", "Testing progress")

    # No tasks yet
    progress = get_project_progress(test_session, project.id)
    assert progress == 0

    # Add tasks
    task1 = create_task(test_session, project.id, "Task1", "Desc")
    task2 = create_task(test_session, project.id, "Task2", "Desc")

    # Complete one task
    update_task_status(test_session, task1.id, "IN_PROGRESS")
    update_task_status(test_session, task1.id, "DONE")

    progress = get_project_progress(test_session, project.id)

    assert progress == 50.0