import os
import pandas as pd

from database.db import register_dataset

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)


async def upload_dataset(file):

    filename = file.filename

    extension = filename.split(".")[-1].lower()

    if extension not in ["csv", "xls", "xlsx"]:
        return {
            "success": False,
            "message": "Only CSV, XLS and XLSX files are supported."
        }

    filepath = os.path.join(UPLOAD_DIR, filename)

    contents = await file.read()

    with open(filepath, "wb") as buffer:
        buffer.write(contents)

    if extension == "csv":
        df = pd.read_csv(filepath)
    else:
        df = pd.read_excel(filepath)

    rows = len(df)
    columns = len(df.columns)

    dataset_id = register_dataset(
        filename=filename,
        filepath=filepath,
        rows_count=rows,
        columns_count=columns
    )

    return {
        "success": True,
        "dataset_id": dataset_id,
        "filename": filename,
        "filepath": filepath,
        "rows": rows,
        "columns": columns,
        "column_names": list(df.columns),
        "missing_values": int(df.isnull().sum().sum())
    }