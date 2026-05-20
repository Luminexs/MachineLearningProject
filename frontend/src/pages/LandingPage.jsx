import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, BarChart3, Globe, Cpu, ArrowRight } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-8 group hover:border-primary-500/30 transition-all duration-500"
  >
    <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-primary-500" size={24} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-white/50 leading-relaxed">{description}</p>
  </motion.div>
);

const LandingPage = ({ onStart }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Hero Section */}
      <section className="py-20 md:py-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-sm font-medium mb-8"
        >
          <Cpu size={16} />
          Powered by Advanced Hybrid ML Models
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-extrabold mb-8 tracking-tight"
        >
          Predict the Future of <br />
          <span className="gradient-text">Global Sustainability</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 leading-relaxed"
        >
          Our AI-powered platform provides precision scoring and actionable insights using PCA, KMeans clustering, and weighted hybrid analysis.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button onClick={onStart} className="glass-button flex items-center gap-2">
            Get Started <ArrowRight size={20} />
          </button>
          <button className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
            View Documentation
          </button>
        </motion.div>

        {/* Abstract Animation Element */}
        <div className="relative mt-20 w-full max-w-4xl h-[400px] flex items-center justify-center">
          <div className="absolute inset-0 bg-primary-500/20 blur-[120px] rounded-full animate-pulse-slow" />
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-64 h-64 border border-primary-500/30 rounded-full flex items-center justify-center"
          >
            <div className="w-48 h-48 border border-primary-500/20 rounded-full flex items-center justify-center">
              <Globe size={80} className="text-primary-500 opacity-50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Intelligence</h2>
          <p className="text-white/40">Sophisticated analysis tools for modern environmental data.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Zap}
            title="Real-time Inference"
            description="Get instant sustainability scores and cluster classifications using our optimized FastAPI backend."
            delay={0.1}
          />
          <FeatureCard 
            icon={BarChart3}
            title="Multi-factor Analysis"
            description="Deep dive into GDP, energy intensity, CO2 emissions, and renewable shares for comprehensive scoring."
            delay={0.2}
          />
          <FeatureCard 
            icon={ShieldCheck}
            title="Policy Validation"
            description="AI-driven recommendations to help policymakers and organizations reach carbon-neutral targets."
            delay={0.3}
          />
        </div>
      </section>

      {/* Metrics Explanation */}
      <section className="py-24 glass-card p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 blur-3xl -z-10" />
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">How our AI Model Works</h2>
            <div className="space-y-6">
              {[
                { t: "MinMax Normalization", d: "Scales input features to a uniform range for fair comparison." },
                { t: "Weighted Scoring", d: "Prioritizes critical indicators like renewable energy share." },
                { t: "PCA Transformation", d: "Reduces dimensionality to extract key sustainability variances." },
                { t: "KMeans Clustering", d: "Groups entities into categories from 'Low' to 'Highly' Sustainable." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-500 text-xs font-bold mt-1">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{item.t}</h4>
                    <p className="text-white/40 text-sm">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-background/50 rounded-2xl p-8 border border-white/5 font-mono text-sm">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <pre className="text-primary-400">
{`{
  "prediction": "Highly Sustainable",
  "confidence_score": 0.94,
  "metrics": {
    "weighted": 82.4,
    "pca": 79.1
  },
  "cluster_id": 3
}`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
