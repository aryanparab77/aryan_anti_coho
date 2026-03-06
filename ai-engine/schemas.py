from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class PatientData(BaseModel):
    patient_id: str
    age: int
    gender: str
    medical_condition: str
    comorbidities: List[str] = Field(default_factory=list)
    lab_values: Dict[str, float] = Field(default_factory=dict)
    medications: List[str] = Field(default_factory=list)
    location: str

class TrialData(BaseModel):
    trial_id: str
    condition: str
    inclusion_criteria: str
    exclusion_criteria: str
    min_age: Optional[int] = None
    max_age: Optional[int] = None
    required_lab_values: Dict[str, str] = Field(default_factory=dict)
    gender_requirement: str = "Any"
    location: str
    trial_phase: str

class MatchExplanation(BaseModel):
    rule: str
    status: str # "Pass", "Fail", "Partial", "Warning"
    detail: str

class MatchResult(BaseModel):
    trial_id: str
    match_score: float
    explanations: List[MatchExplanation]
    trial_details: Optional[TrialData] = None

class MatchRequest(BaseModel):
    patient: PatientData
    trials: List[TrialData]

class TrialRecommendationsResponse(BaseModel):
    patient_id: str
    matches: List[MatchResult]
