import os
import joblib
import numpy as np

from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

from services.dataset_manager import load_dataset


MODEL_DIR = "models"

os.makedirs(MODEL_DIR, exist_ok=True)


def get_model_path(dataset_id: int):

    return os.path.join(
        MODEL_DIR,
        f"sales_model_{dataset_id}.pkl"
    )


def train_sales_model(dataset_id: int):

    dataset, df = load_dataset(dataset_id)

    if df is None:
        return {
            "success": False,
            "message": "Dataset not found."
        }

    required_columns = [
        "Order Date",
        "Quantity",
        "Discount",
        "Sales"
    ]

    for column in required_columns:
        if column not in df.columns:
            return {
                "success": False,
                "message": f"Missing required column: {column}"
            }

    df = df.copy()

    df["Order Date"] = (
        df["Order Date"]
        .pipe(lambda s: s if np.issubdtype(s.dtype, np.datetime64)
              else np.array(s, dtype="datetime64[ns]"))
    )

    df["Year"] = df["Order Date"].dt.year
    df["Month"] = df["Order Date"].dt.month
    df["Day"] = df["Order Date"].dt.day

    X = df[
        [
            "Year",
            "Month",
            "Day",
            "Quantity",
            "Discount"
        ]
    ]

    y = df["Sales"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )

    model = RandomForestRegressor(
        n_estimators=100,
        random_state=42
    )

    model.fit(X_train, y_train)

    model_path = get_model_path(dataset_id)

    joblib.dump(model, model_path)

    predictions = model.predict(X_test)

    return {
        "success": True,
        "dataset": dataset["filename"],
        "model_saved": model_path,
        "r2_score": round(float(r2_score(y_test, predictions)), 4),
        "mae": round(float(mean_absolute_error(y_test, predictions)), 2),
        "rmse": round(
            float(
                np.sqrt(
                    ((predictions - y_test) ** 2).mean()
                )
            ),
            2
        )
    }


def predict_sales(
    dataset_id,
    year,
    month,
    day,
    quantity,
    discount
):

    model_path = get_model_path(dataset_id)

    if not os.path.exists(model_path):
        return {
            "success": False,
            "message": "Train the model first."
        }

    model = joblib.load(model_path)

    prediction = model.predict(
        [[
            year,
            month,
            day,
            quantity,
            discount
        ]]
    )

    return {
        "success": True,
        "predicted_sales": round(float(prediction[0]), 2)
    }