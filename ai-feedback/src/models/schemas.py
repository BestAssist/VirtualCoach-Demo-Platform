from pydantic import BaseModel
from typing import List

class FeedbackRequest(BaseModel):
    transcript: str
    metrics: dict

class FeedbackResponse(BaseModel):
    summary: str
    strengths: List[str]
    areas_for_growth: List[str]
    score: int

