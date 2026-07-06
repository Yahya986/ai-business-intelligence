from fastapi import APIRouter, HTTPException

from database.db import (
    get_all_datasets,
    get_dataset,
    delete_dataset,
    reset_datasets
)

from services.analysis_store import load_analysis

router = APIRouter(
    prefix="/datasets",
    tags=["Datasets"]
)


@router.get("/")
def list_datasets():
    return {
        "success": True,
        "data": get_all_datasets(),
        "message": "Datasets fetched successfully."
    }


@router.delete("/reset")
def clear_datasets():
    reset_datasets()
    return {
        "success": True,
        "message": "All datasets deleted successfully."
    }


@router.get("/{dataset_id}")
def dataset(dataset_id: int):
    data = get_dataset(dataset_id)

    if data is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found."
        )

    return {
        "success": True,
        "data": data,
        "message": "Dataset fetched successfully."
    }


@router.get("/{dataset_id}/analysis")
def analysis(dataset_id: int):
    result = load_analysis(dataset_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Analysis not found. Run the pipeline first."
        )

    return {
        "success": True,
        "data": result,
        "message": "Analysis fetched successfully."
    }


@router.delete("/{dataset_id}")
def remove_dataset(dataset_id: int):
    delete_dataset(dataset_id)
    return {
        "success": True,
        "message": "Dataset deleted successfully."
    }
