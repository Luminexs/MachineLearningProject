# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException
from app.schemas.predict import PredictionRequest, PredictionResponse
from app.services.ml_service import ml_service

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
async def predict_sustainability(request: PredictionRequest):
    try:
        data = request.dict()
        result = ml_service.predict(data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health")
async def health_check():
    return {"status": "healthy", "model_loaded": ml_service is not None}
