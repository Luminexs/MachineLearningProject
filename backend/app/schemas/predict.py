from pydantic import BaseModel, Field
from typing import List

class PredictionRequest(BaseModel):
    electricity: float = Field(..., example=95.0, description="Access to electricity (%)")
    gdp: float = Field(..., example=12000.0, description="GDP per capita")
    renewable: float = Field(..., example=35.0, description="Renewable energy share (%)")
    energy_intensity: float = Field(..., example=4.0, description="Energy intensity")
    co2: float = Field(..., example=0.25, description="CO2 per capita")

class PredictionResponse(BaseModel):
    weighted_score: float
    pca_score: float
    final_score: float
    category: str
    cluster: str
    recommendations: List[str]
    breakdown: dict
