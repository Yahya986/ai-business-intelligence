from services.analysis_store import load_analysis
from services.pipeline import run_pipeline
from services.prompt_builder import build_prompt, build_chat_prompt
from services.gemini import generate_response


def _get_analysis(dataset_id: int):

    analysis = load_analysis(dataset_id)

    if analysis is None:
        analysis = run_pipeline(dataset_id)

    return analysis


def generate_ai_report(dataset_id: int):

    analysis = _get_analysis(dataset_id)

    if not analysis.get("success"):
        return analysis

    prompt = build_prompt(analysis)

    response = generate_response(prompt)

    if not response.get("success"):
        return {
            "success": False,
            "dataset_id": dataset_id,
            "message": response.get("message", "AI report generation failed.")
        }

    return {
        "success": True,
        "dataset_id": dataset_id,
        "report": response.get("text")
    }


def chat_with_ai(dataset_id: int, question: str):

    analysis = _get_analysis(dataset_id)

    if not analysis.get("success"):
        return analysis

    prompt = build_chat_prompt(analysis, question)

    response = generate_response(prompt)

    if not response.get("success"):
        return {
            "success": False,
            "dataset_id": dataset_id,
            "question": question,
            "message": response.get("message", "AI chat failed.")
        }

    return {
        "success": True,
        "dataset_id": dataset_id,
        "question": question,
        "answer": response.get("text")
    }