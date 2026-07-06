from fastapi import APIRouter, UploadFile, File, HTTPException

from services.upload import upload_dataset
from services.jobs import start_pipeline_job

router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)


@router.post("/")
async def upload(file: UploadFile = File(...)):
    result = await upload_dataset(file)

    if not result.get("success"):
        raise HTTPException(
            status_code=400,
            detail=result
        )

    job = start_pipeline_job(result["dataset_id"])

    return {
        "success": True,
        "data": {
            "dataset_id": result["dataset_id"],
            "job": job
        },
        "message": "Dataset uploaded successfully."
    }