import pandas as pd
from pathlib import Path

DATA_PATH = Path(__file__).parent.parent / "data" / "superstore.xls"


def load_data():
    df = pd.read_excel(DATA_PATH)

    # Remove duplicates
    df = df.drop_duplicates()

    # Remove empty rows
    df = df.dropna(how="all")

    # Convert dates
    df["Order Date"] = pd.to_datetime(df["Order Date"])
    df["Ship Date"] = pd.to_datetime(df["Ship Date"])

    # Numeric columns
    numeric_columns = [
        "Sales",
        "Profit",
        "Quantity",
        "Discount"
    ]

    for col in numeric_columns:
        df[col] = pd.to_numeric(df[col])

    return df