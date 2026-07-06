from fastapi import APIRouter

from services.jobs import (
    start_pipeline_job,
    get_pipeline_job
)

router = APIRouter(
    prefix="/pipeline",
    tags=["Analytics Pipeline"]
)


@router.post("/run/{dataset_id}")
def run(dataset_id: int):
    job = start_pipeline_job(dataset_id)

    return {
        "success": True,
        "data": job,
        "message": "Pipeline executed successfully."
    }


@router.get("/status/{job_id}")
def status(job_id: int):
    job = get_pipeline_job(job_id)

    return {
        "success": True,
        "data": job,
        "message": "Pipeline status fetched successfully."
    }