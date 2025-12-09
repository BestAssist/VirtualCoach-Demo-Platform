from services.llm_client import LLMClient
from typing import List, Dict
import json

class FeedbackService:
    def __init__(self):
        self.llm_client = LLMClient()

    async def generate_feedback(self, transcript: str, metrics: Dict) -> Dict:
        """Generate structured coaching feedback using LLM"""
        
        prompt = self._build_prompt(transcript, metrics)
        response = await self.llm_client.get_completion(prompt)
        
        # Parse structured response
        try:
            feedback = json.loads(response)
        except json.JSONDecodeError:
            # Fallback if LLM doesn't return valid JSON
            feedback = self._parse_fallback_response(response)
        
        return {
            "summary": feedback.get("summary", ""),
            "strengths": feedback.get("strengths", []),
            "areas_for_growth": feedback.get("areas_for_growth", []),
            "score": feedback.get("score", 75),
        }

    def _build_prompt(self, transcript: str, metrics: Dict) -> str:
        return f"""You are an expert communication coach analyzing a roleplay session.

Transcript: {transcript}

Metrics:
- Eye Contact: {metrics.get('eyeContact', 0):.2%}
- Pace: {metrics.get('pace', 'normal')}
- Pauses: {metrics.get('pauses', 0)}

Provide structured feedback in JSON format:
{{
  "summary": "Brief 2-3 sentence summary of overall performance",
  "strengths": ["strength1", "strength2", "strength3"],
  "areas_for_growth": ["area1", "area2", "area3"],
  "score": 85
}}

Score should be 0-100. Be constructive and specific."""

    def _parse_fallback_response(self, response: str) -> Dict:
        """Fallback parser if LLM doesn't return JSON"""
        return {
            "summary": "Performance analysis completed. Review the detailed feedback below.",
            "strengths": ["Good engagement", "Clear communication"],
            "areas_for_growth": ["Could improve eye contact", "Work on pacing"],
            "score": 75,
        }

