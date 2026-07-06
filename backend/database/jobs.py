from database.db import execute, fetch_all


def create_jobs_table():
    execute(
        """
        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            dataset_id INTEGER NOT NULL,
            status TEXT NOT NULL,
            progress INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )


def create_job(dataset_id: int):
    job_id = execute(
        """
        INSERT INTO jobs (
            dataset_id,
            status,
            progress
        )
        VALUES (?, ?, ?)
        """,
        (
            dataset_id,
            "RUNNING",
            0
        )
    )

    return get_job(job_id)


def update_job(job_id: int, status: str, progress: int):
    execute(
        """
        UPDATE jobs
        SET
            status = ?,
            progress = ?
        WHERE id = ?
        """,
        (
            status,
            progress,
            job_id
        )
    )


def get_job(job_id: int):
    result = fetch_all(
        """
        SELECT *
        FROM jobs
        WHERE id = ?
        """,
        (job_id,)
    )

    if not result:
        return None

    return result[0]


def get_all_jobs():
    return fetch_all(
        """
        SELECT *
        FROM jobs
        ORDER BY created_at DESC
        """
    )