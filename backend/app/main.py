import sys
import os
from pathlib import Path

# Add the parent directory to sys.path to allow absolute imports of 'app'
# This helps both the linter and direct execution
sys.path.append(str(Path(__file__).parent.parent))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import predict

app = FastAPI(
    title="AI Sustainability Analyzer API",
    description="Backend API for predicting sustainability scores using ML models",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(predict.router, prefix="/api", tags=["Prediction"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to AI Sustainability Analyzer API",
        "docs": "/docs",
        "status": "online"
    }

if __name__ == "__main__":
    import uvicorn
    # Run uvicorn with the app object or module string
    # "app.main:app" works when running from the 'backend' directory
    try:
        uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
    except Exception:
        # Fallback to direct app object if reload fails or module not found
        uvicorn.run(app, host="0.0.0.0", port=8000)
