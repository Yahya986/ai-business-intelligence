from fastapi import APIRouter, HTTPException
from services.analytics import get_dashboard_data

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/{dataset_id}")
def dashboard(dataset_id: int):
    data = get_dashboard_data(dataset_id)

    if data is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found."
        )

    return {
        "success": True,
        "data": data,
        "message": "Dashboard data fetched successfully."
    }