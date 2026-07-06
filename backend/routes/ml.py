from fastapi import APIRouter

from services.ml import (
    train_sales_model,
    predict_sales
)

router = APIRouter(
    prefix="/ml",
    tags=["Machine Learning"]
)


@router.post("/train/{dataset_id}")
def train(dataset_id: int):
    result = train_sales_model(dataset_id)

    return {
        "success": True,
        "data": result,
        "message": "Model trained successfully."
    }


@router.get("/predict/{dataset_id}")
def predict(
    dataset_id: int,
    year: int,
    month: int,
    day: int,
    quantity: int,
    discount: float
):
    result = predict_sales(
        dataset_id,
        year,
        month,
        day,
        quantity,
        discount
    )

    return {
        "success": True,
        "data": result,
        "message": "Prediction generated successfully."
    }