import os
from openai import AsyncOpenAI
from typing import Optional

class LLMClient:
    def __init__(self):
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key or api_key == "your-key-here":
            print("Warning: OPENAI_API_KEY not set, using mock responses")
            self.client = None
        else:
            self.client = AsyncOpenAI(api_key=api_key)

    async def get_completion(self, prompt: str, model: str = "gpt-3.5-turbo") -> str:
        """Get completion from OpenAI API"""
        if not self.client:
            return self._mock_response()
        
        try:
            response = await self.client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": "You are a helpful communication coaching assistant. Always respond with valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=500,
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"OpenAI API error: {e}, using mock response")
            return self._mock_response()

    def _mock_response(self) -> str:
        """Mock response for demo purposes"""
        return """{
            "summary": "Good overall performance with room for improvement in engagement and pacing.",
            "strengths": ["Clear articulation", "Good structure", "Professional tone"],
            "areas_for_growth": ["Increase eye contact", "Add more pauses for emphasis", "Vary pacing"],
            "score": 82
        }"""

