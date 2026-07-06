from database.jobs import (
    create_job,
    update_job,
    get_job,
    get_all_jobs
)

from services.pipeline import run_pipeline


def start_pipeline_job(dataset_id: int):
    job = create_job(dataset_id)

    job_id = job["id"]

    update_job(job_id, "RUNNING", 10)

    result = run_pipeline(dataset_id)

    if result.get("success"):
        update_job(job_id, "COMPLETED", 100)
    else:
        update_job(job_id, "FAILED", 100)

    return get_job(job_id)


def get_pipeline_job(job_id: int):
    return get_job(job_id)


def list_pipeline_jobs():
    return get_all_jobs()