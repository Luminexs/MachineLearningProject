import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  ChevronRight, 
  TrendingUp, 
  AlertCircle, 
  Lightbulb, 
  BarChart,
  RefreshCcw,
  Download
} from 'lucide-react';
import SustainabilityCharts from '../components/charts/SustainabilityCharts';

const InputSlider = ({ label, value, onChange, min, max, step, unit }) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <label className="text-sm font-medium text-white/70">{label}</label>
      <span className="text-sm font-bold text-primary-500">{value}{unit}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary-500"
    />
  </div>
);

const Dashboard = () => {
  const [formData, setFormData] = useState({
    electricity: 100,
    gdp: 45000,
    renewable: 25,
    energy_intensity: 5.2,
    co2: 0.5
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      // In production, use your actual API URL from env
      const response = await axios.post('/api/predict', formData);
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch prediction. Please ensure the backend is running.");
      // Fallback for demo purposes if backend isn't up
      /*
      setResult({
        final_score: 72.5,
        category: "Moderately Sustainable",
        cluster: "Sustainable",
        weighted_score: 75.2,
        pca_score: 68.4,
        recommendations: ["Increase solar adoption", "Improve building efficiency"],
        breakdown: { electricity: 100, gdp: 80, renewable: 40, energy_efficiency: 60, co2_reduction: 90 }
      });
      */
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Input Panel */}
        <div className="lg:col-span-4">
          <div className="glass-card p-8 sticky top-24">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Activity className="text-primary-500" size={24} />
              Parameters
            </h2>
            
            <InputSlider 
              label="Access to Electricity" 
              value={formData.electricity} 
              onChange={(v) => setFormData({...formData, electricity: v})}
              min={0} max={100} step={1} unit="%"
            />
            <InputSlider 
              label="GDP per Capita" 
              value={formData.gdp} 
              onChange={(v) => setFormData({...formData, gdp: v})}
              min={500} max={100000} step={500} unit=" $"
            />
            <InputSlider 
              label="Renewable Energy Share" 
              value={formData.renewable} 
              onChange={(v) => setFormData({...formData, renewable: v})}
              min={0} max={100} step={1} unit="%"
            />
            <InputSlider 
              label="Energy Intensity" 
              value={formData.energy_intensity} 
              onChange={(v) => setFormData({...formData, energy_intensity: v})}
              min={0} max={15} step={0.1} unit=" MJ/$"
            />
            <InputSlider 
              label="CO2 per Capita" 
              value={formData.co2} 
              onChange={(v) => setFormData({...formData, co2: v})}
              min={0} max={10} step={0.05} unit=" tons"
            />

            <button
              onClick={handlePredict}
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all mt-4 ${
                loading 
                ? 'bg-white/10 text-white/50 cursor-not-allowed' 
                : 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-600/20'
              }`}
            >
              {loading ? (
                <RefreshCcw size={20} className="animate-spin" />
              ) : (
                <>PREDICT SUSTAINABILITY <ChevronRight size={20} /></>
              )}
            </button>
            
            {error && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-red-500 shrink-0" size={18} />
                <p className="text-xs text-red-200">{error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[600px] flex flex-col items-center justify-center glass-card border-dashed border-white/10"
              >
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <BarChart className="text-white/20" size={40} />
                </div>
                <h3 className="text-xl font-semibold text-white/40">Analysis Ready</h3>
                <p className="text-white/20 text-sm">Adjust parameters and run the prediction to see results.</p>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Main Score Header */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 glass-card p-8 flex items-center justify-between overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <TrendingUp size={120} className="text-primary-500" />
                    </div>
                    <div>
                      <p className="text-white/40 font-medium mb-1">Final Sustainability Score</p>
                      <div className="flex items-baseline gap-4">
                        <h2 className="text-7xl font-black text-glow">{result.final_score}</h2>
                        <span className="text-xl font-bold text-primary-500">/ 100</span>
                      </div>
                      <div className="mt-4 inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-sm font-semibold">
                        {result.category}
                      </div>
                    </div>
                  </div>
                  <div className="glass-card p-8 flex flex-col justify-center text-center">
                    <p className="text-white/40 font-medium mb-2">AI Cluster</p>
                    <h3 className="text-3xl font-bold gradient-text">{result.cluster}</h3>
                    <p className="text-xs text-white/30 mt-4 font-mono">ID: ML_KMEANS_0{result.cluster === 'Highly Sustainable' ? '3' : '1'}</p>
                  </div>
                </div>

                {/* Charts Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="glass-card p-8">
                    <h3 className="font-bold mb-6 text-white/60">Sustainability Breakdown</h3>
                    <SustainabilityCharts type="radar" data={result.breakdown} />
                  </div>
                  <div className="glass-card p-8">
                    <h3 className="font-bold mb-6 text-white/60">Metric distribution</h3>
                    <SustainabilityCharts type="bar" data={result.breakdown} />
                  </div>
                </div>

                {/* Recommendations */}
                <div className="glass-card p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <Lightbulb className="text-yellow-400" size={24} />
                    <h3 className="text-xl font-bold">AI-Powered Recommendations</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {result.recommendations.map((rec, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="p-4 bg-white/5 rounded-xl border border-white/5 flex gap-4"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center shrink-0">
                          <CheckIcon className="text-primary-500" size={16} />
                        </div>
                        <p className="text-sm text-white/80 leading-snug">{rec}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-4">
                   <button className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm">
                      <Download size={16} /> Export JSON
                   </button>
                   <button 
                     onClick={() => setResult(null)}
                     className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
                   >
                      <RefreshCcw size={16} /> Reset Analysis
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const CheckIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export default Dashboard;
