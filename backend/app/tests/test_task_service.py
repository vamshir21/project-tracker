from app.services.project_service import create_project
from app.services.task_service import (
    create_task,
    update_task_status,
    get_tasks_for_project
)
from app.core.exceptions import (
    ProjectNotFoundError,
    TaskNotFoundError,
    InvalidTransitionError
)


def test_create_task_for_nonexistent_project(test_session):
    try:
        create_task(test_session, 999, "Task", "Desc")
        assert False
    except ProjectNotFoundError:
        assert True


def test_valid_state_transitions(test_session):
    project = create_project(test_session, "Test", "Desc")

    task = create_task(test_session, project.id, "Task", "Desc")

    # TODO → IN_PROGRESS
    task = update_task_status(test_session, task.id, "IN_PROGRESS")
    assert task.status.value == "IN_PROGRESS"

    # IN_PROGRESS → DONE
    task = update_task_status(test_session, task.id, "DONE")
    assert task.status.value == "DONE"


def test_invalid_state_transition(test_session):
    project = create_project(test_session, "Test", "Desc")

    task = create_task(test_session, project.id, "Task", "Desc")

    try:
        # Invalid: TODO → DONE
        update_task_status(test_session, task.id, "DONE")
        assert False
    except InvalidTransitionError:
        assert True


def test_task_not_found(test_session):
    try:
        update_task_status(test_session, 999, "DONE")
        assert False
    except TaskNotFoundError:
        assert True


def test_get_tasks_for_project(test_session):
    project = create_project(test_session, "Test", "Desc")

    create_task(test_session, project.id, "Task1", "Desc")
    create_task(test_session, project.id, "Task2", "Desc")

    tasks = get_tasks_for_project(test_session, project.id)

    assert len(tasks) == 2