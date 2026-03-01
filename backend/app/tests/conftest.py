import sys
import os


sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../")))

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.database import Base
from run import create_app


@pytest.fixture(scope="function")
def test_app():
    app = create_app()
    app.config["TESTING"] = True
    return app


@pytest.fixture(scope="function")
def test_session():
    # In-memory SQLite
    engine = create_engine("sqlite:///:memory:", future=True)

    TestingSessionLocal = sessionmaker(
        bind=engine,
        autoflush=False,
        autocommit=False,
        future=True
    )

    Base.metadata.create_all(bind=engine)

    session = TestingSessionLocal()

    yield session

    session.close()
    Base.metadata.drop_all(bind=engine)