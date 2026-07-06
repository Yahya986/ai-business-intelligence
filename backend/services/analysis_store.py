import json
import os


ANALYSIS_DIR = "analysis"

os.makedirs(ANALYSIS_DIR, exist_ok=True)


def get_analysis_path(dataset_id: int) -> str:
    return os.path.join(
        ANALYSIS_DIR,
        f"analysis_{dataset_id}.json"
    )


def save_analysis(dataset_id: int, analysis: dict):
    path = get_analysis_path(dataset_id)

    with open(path, "w", encoding="utf-8") as file:
        json.dump(
            analysis,
            file,
            indent=4,
            ensure_ascii=False
        )


def load_analysis(dataset_id: int):
    path = get_analysis_path(dataset_id)

    if not os.path.exists(path):
        return None

    with open(path, "r", encoding="utf-8") as file:
        return json.load(file)