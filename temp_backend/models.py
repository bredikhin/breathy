from pydantic import BaseModel
from typing import List, Optional

class Pattern(BaseModel):
    id: str
    name: str
    description: str
    difficulty: str  # beginner, intermediate, advanced
    inhale: int
    inhale_hold: int
    exhale: int
    exhale_hold: int
    cycles: int
    total_duration: int
    breathing_rate: int

class PatternResponse(BaseModel):
    pattern: Pattern
    explanation: str
    safety_notes: str
    tips: List[str]

class PatternsListResponse(BaseModel):
    goal: str
    patterns: List[Pattern]

class GeneratePatternRequest(BaseModel):
    pattern_id: str

class ErrorResponse(BaseModel):
    error: str
    valid_goals: Optional[List[str]] = None
