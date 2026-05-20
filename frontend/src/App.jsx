import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [view, setView] = useState('landing'); // 'landing' or 'dashboard'

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary-500/30">
      <div className="bg-mesh" />
      
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md border-b border-white/5">
        <div 
          className="text-2xl font-bold gradient-text cursor-pointer"
          onClick={() => setView('landing')}
        >
          EcoPulse <span className="text-white/50 text-sm font-normal">AI</span>
        </div>
        
        <div className="flex gap-8 items-center">
          <button 
            onClick={() => setView('landing')}
            className={`text-sm font-medium transition-colors ${view === 'landing' ? 'text-primary-500' : 'text-white/60 hover:text-white'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setView('dashboard')}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              view === 'dashboard' 
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' 
              : 'bg-white/5 text-white hover:bg-white/10'
            }`}
          >
            Launch Dashboard
          </button>
        </div>
      </nav>

      <main className="pt-20">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <LandingPage onStart={() => setView('dashboard')} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-xl font-bold gradient-text mb-2">EcoPulse AI</div>
            <p className="text-white/40 text-sm max-w-xs">
              Empowering global sustainability through advanced artificial intelligence and data-driven insights.
            </p>
          </div>
          <div className="flex gap-12">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="text-white/40 text-sm space-y-2">
                <li>Analyzer</li>
                <li>API Reference</li>
                <li>Documentation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="text-white/40 text-sm space-y-2">
                <li>Twitter</li>
                <li>GitHub</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-8 text-center text-white/20 text-xs">
          © 2026 EcoPulse AI. All rights reserved. Built for professional sustainability analysis.
        </div>
      </footer>
    </div>
  );
}

export default App;
