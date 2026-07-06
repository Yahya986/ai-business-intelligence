from fastapi import APIRouter

from fastapi import HTTPException

from database.db import delete_job, reset_jobs
from services.jobs import (
    start_pipeline_job,
    get_pipeline_job,
    list_pipeline_jobs
)

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


@router.post("/start/{dataset_id}")
def start_job(dataset_id: int):
    return start_pipeline_job(dataset_id)


@router.get("")
def list_jobs():
    return {
        "success": True,
        "data": list_pipeline_jobs(),
        "message": "Jobs fetched successfully."
    }


@router.delete("/reset")
def clear_jobs():
    reset_jobs()
    return {
        "success": True,
        "message": "All jobs deleted successfully."
    }


@router.get("/{job_id}")
def job_status(job_id: int):
    return {
        "success": True,
        "data": get_pipeline_job(job_id),
        "message": "Job fetched successfully."
    }


@router.delete("/{job_id}")
def remove_job(job_id: int):
    delete_job(job_id)
    return {
        "success": True,
        "message": "Job deleted successfully."
    }
