from services.eda import generate_eda
from services.ml import train_sales_model
from services.analysis_store import save_analysis


def run_pipeline(dataset_id: int):

    eda = generate_eda(dataset_id)

    if not eda.get("success"):
        return eda

    ml = train_sales_model(dataset_id)

    analysis = {
        "success": True,
        "dataset": eda["dataset"],
        "pipeline_status": "Completed",
        "eda": eda,
        "machine_learning": ml
    }

    save_analysis(dataset_id, analysis)

    return analysis