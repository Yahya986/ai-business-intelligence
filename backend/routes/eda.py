from fastapi import APIRouter, HTTPException

from services.eda import generate_eda

router = APIRouter(
    prefix="/eda",
    tags=["Exploratory Data Analysis"]
)


@router.get("/{dataset_id}")
def get_eda(dataset_id: int):
    result = generate_eda(dataset_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="EDA not found."
        )

    return {
        "success": True,
        "data": result,
        "message": "EDA generated successfully."
    }