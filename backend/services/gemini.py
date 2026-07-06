import os

from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()


def _extract_text(response) -> str:
    if getattr(response, "text", None):
        return response.text

    if getattr(response, "candidates", None):
        for candidate in response.candidates:
            if getattr(candidate, "content", None):
                parts = getattr(candidate.content, "parts", None) or []
                texts = [getattr(part, "text", "") for part in parts if getattr(part, "text", None)]
                if texts:
                    return "\n".join(texts)

    return ""


def generate_response(prompt: str):
    """
    Generate a response from Gemini.
    """

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        return {
            "success": False,
            "message": "GEMINI_API_KEY is not configured."
        }

    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel(os.getenv("GEMINI_MODEL", "gemini-2.5-flash"))
        response = model.generate_content(prompt)
        text = _extract_text(response)

        if not text:
            return {
                "success": False,
                "message": "Gemini returned an empty response."
            }

        return {
            "success": True,
            "text": text
        }
    except Exception as exc:
        return {
            "success": False,
            "message": f"Gemini request failed: {exc}"
        }