# EcoPulse AI | Sustainability Analyzer

EcoPulse AI is a production-ready sustainability scoring platform that leverages a hybrid machine learning system (PCA + KMeans + Weighted Scoring) to predict and categorize global sustainability metrics.

## 🚀 Features

- **Advanced ML Backend**: FastAPI implementation with pre-loaded scikit-learn models.
- **Premium UI/UX**: Dark mode, glassmorphism, and smooth animations using Framer Motion.
- **Interactive Dashboard**: Real-time parameter adjustment and visualization.
- **Data-Driven Insights**: Radar and bar charts for sustainability breakdown.
- **AI Recommendations**: Contextual policy suggestions based on prediction results.

## 🛠️ Technology Stack

- **Frontend**: React, Vite, TailwindCSS, Framer Motion, Recharts, Axios.
- **Backend**: FastAPI, Python 3.10, scikit-learn, joblib, pandas, numpy.
- **Deployment**: Optimized for Vercel (Frontend) and Render/Railway (Backend).

## 📦 Local Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   python -m app.main
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🐳 Docker Deployment

To run the entire system using Docker:
```bash
docker build -t sustainability-backend ./backend
docker run -p 8000:8000 sustainability-backend
```

## 📊 Machine Learning Pipeline

1. **Preprocessing**: MinMax scaling of input features.
2. **Feature Engineering**: Reversal of negative indicators (Energy Intensity, CO2).
3. **Scoring**: Weighted hybrid scoring (70% weighted raw, 30% PCA variance).
4. **Clustering**: KMeans classification into 4 sustainability tiers.
5. **Insights**: Rule-based recommendation engine.

---
Built with ❤️ for a Sustainable Future.
