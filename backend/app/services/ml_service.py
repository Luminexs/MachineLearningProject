import joblib
import numpy as np
import pandas as pd
import os
from pathlib import Path

class MLService:
    def __init__(self):
        # Base path for models
        model_path = Path(__file__).parent.parent.parent / "models"
        
        # Load models
        try:
            self.pca = joblib.load(model_path / "pca_model.pkl")
            self.kmeans = joblib.load(model_path / "kmeans_model.pkl")
            self.std_scaler = joblib.load(model_path / "standard_scaler.pkl")
            self.minmax_scaler = joblib.load(model_path / "minmax_scaler.pkl")
            self.weights = joblib.load(model_path / "weights.pkl")
            
            # Feature order (verified from models)
            self.feature_names = [
                'Access to electricity (% of population)',
                'gdp_per_capita',
                'Renewable energy share in the total final energy consumption (%)',
                'Energy intensity level of primary energy (MJ/$2017 PPP GDP)',
                'co2_per_capita'
            ]
        except Exception as e:
            print(f"Error loading models: {e}")
            raise e

    def predict(self, data: dict):
        # 1. Prepare input
        input_df = pd.DataFrame([{
            self.feature_names[0]: data['electricity'],
            self.feature_names[1]: data['gdp'],
            self.feature_names[2]: data['renewable'],
            self.feature_names[3]: data['energy_intensity'],
            self.feature_names[4]: data['co2']
        }])

        # 2. MinMax Scaling
        # Note: Scaler expects 2D array
        scaled_minmax = self.minmax_scaler.transform(input_df)
        scaled_df = pd.DataFrame(scaled_minmax, columns=self.feature_names)

        # 3. Reverse negative indicators (Energy Intensity and CO2)
        # Assuming higher value is worse for these two
        # We invert them so higher always means "better sustainability" for the score
        score_df = scaled_df.copy()
        score_df[self.feature_names[3]] = 1 - score_df[self.feature_names[3]]
        score_df[self.feature_names[4]] = 1 - score_df[self.feature_names[4]]

        # 4. Weighted Score
        # weights should be a dict or list matching feature order
        if isinstance(self.weights, dict):
            w = np.array([self.weights.get(f, 0.2) for f in self.feature_names])
        else:
            w = np.array(self.weights)
        
        weighted_score = np.sum(score_df.values * w) * 100

        # 5. StandardScaler for PCA/KMeans
        scaled_std = self.std_scaler.transform(input_df)

        # 6. PCA Transform
        pca_features = self.pca.transform(scaled_std)
        # Use first component as a "PCA score" metric (normalized to 0-100)
        # This is a bit arbitrary without knowing the PCA variance, but we'll scale it
        pca_score = (pca_features[0][0] + 5) / 10 * 100 # Example normalization
        pca_score = max(0, min(100, pca_score))

        # 7. KMeans Prediction
        # The KMeans model was trained on the 2 components from PCA
        cluster_id = self.kmeans.predict(pca_features)[0]
        
        # Map cluster to labels
        cluster_labels = {
            0: "Emerging",
            1: "Developing",
            2: "Sustainable",
            3: "Highly Sustainable"
        }
        cluster_name = cluster_labels.get(cluster_id, f"Cluster {cluster_id}")

        # 8. Hybrid Final Score
        final_score = (weighted_score * 0.7) + (pca_score * 0.3)
        
        # 9. Recommendations
        recommendations = self.generate_recommendations(data, final_score)

        # 10. Category
        category = self.get_category(final_score)

        return {
            "weighted_score": float(round(weighted_score, 2)),
            "pca_score": float(round(pca_score, 2)),
            "final_score": float(round(final_score, 2)),
            "category": category,
            "cluster": cluster_name,
            "recommendations": recommendations,
            "breakdown": {
                "electricity": float(round(score_df.iloc[0, 0] * 100, 2)),
                "gdp": float(round(score_df.iloc[0, 1] * 100, 2)),
                "renewable": float(round(score_df.iloc[0, 2] * 100, 2)),
                "energy_efficiency": float(round(score_df.iloc[0, 3] * 100, 2)),
                "co2_reduction": float(round(score_df.iloc[0, 4] * 100, 2))
            }
        }

    def get_category(self, score):
        if score < 40: return "Low Sustainability"
        if score < 60: return "Developing Sustainability"
        if score < 80: return "Moderately Sustainable"
        return "Highly Sustainable"

    def generate_recommendations(self, data, score):
        recs = []
        if data['renewable'] < 30:
            recs.append("Prioritize transition to renewable energy sources.")
        if data['energy_intensity'] > 5:
            recs.append("Implement energy-efficient technologies to reduce intensity.")
        if data['electricity'] < 90:
            recs.append("Expand infrastructure to ensure universal electricity access.")
        if data['co2'] > 1.0:
            recs.append("Adopt carbon capture and low-emission policies.")
        if score < 50:
            recs.append("Comprehensive sustainability audit and policy overhaul required.")
        
        if not recs:
            recs.append("Continue current sustainable practices and invest in innovation.")
            
        return recs[:4]

# Global instance
ml_service = MLService()
