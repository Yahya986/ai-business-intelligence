from fastapi import APIRouter
from pydantic import BaseModel

from services.ai import (
    generate_ai_report,
    chat_with_ai
)

router = APIRouter(
    prefix="/ai",
    tags=["Artificial Intelligence"]
)


class AIReportRequest(BaseModel):
    dataset_id: int


class AIChatRequest(BaseModel):
    dataset_id: int
    question: str


@router.post("/report")
def create_ai_report(request: AIReportRequest):
    result = generate_ai_report(request.dataset_id)

    return {
        "success": True,
        "data": result,
        "message": "AI report generated successfully."
    }


@router.post("/chat")
def ai_chat(request: AIChatRequest):
    result = chat_with_ai(
        request.dataset_id,
        request.question
    )

    return {
        "success": True,
        "data": result,
        "message": "AI response generated successfully."
    }