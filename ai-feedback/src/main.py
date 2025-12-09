from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from services.feedback_service import FeedbackService
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Feedback Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

feedback_service = FeedbackService()

class FeedbackRequest(BaseModel):
    transcript: str
    metrics: dict

class FeedbackResponse(BaseModel):
    summary: str
    strengths: List[str]
    areas_for_growth: List[str]
    score: int

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/feedback", response_model=FeedbackResponse)
async def get_feedback(request: FeedbackRequest):
    try:
        feedback = await feedback_service.generate_feedback(
            transcript=request.transcript,
            metrics=request.metrics
        )
        return feedback
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

