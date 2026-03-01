from google import genai
from config import Config


def call_llm(prompt: str) -> str:
    client = genai.Client(api_key=Config.AI_API_KEY)

    try:
        response = client.models.generate_content(
            model=Config.AI_MODEL,
            contents=prompt
        )
    except Exception as e:
        raise Exception(f"Gemini API error: {str(e)}")

    if not response.text:
        raise Exception("Gemini returned empty response")

    return response.text