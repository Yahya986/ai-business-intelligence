import os
import pandas as pd

from database.db import get_dataset


def load_dataset(dataset_id: int):
    dataset = get_dataset(dataset_id)

    if dataset is None:
        return None, None

    filepath = dataset["filepath"]

    if not os.path.exists(filepath):
        return dataset, None

    extension = os.path.splitext(filepath)[1].lower()

    if extension == ".csv":
        df = pd.read_csv(filepath)
    else:
        df = pd.read_excel(filepath)

    return dataset, df