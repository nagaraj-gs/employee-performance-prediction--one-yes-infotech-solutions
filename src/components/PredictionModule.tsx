import React, { useState } from 'react';
import { Chart } from './Chart';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Brain, Play } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const predictionData = [
  { month: 'Jul', predicted: 105, actual: 98, confidence: 92 },
  { month: 'Aug', predicted: 112, actual: 108, confidence: 89 },
  { month: 'Sep', predicted: 118, actual: 115, confidence: 94 },
  { month: 'Oct', predicted: 125, actual: null, confidence: 87 },
  { month: 'Nov', predicted: 132, actual: null, confidence: 85 },
  { month: 'Dec', predicted: 138, actual: null, confidence: 83 }
];

const modelAccuracy = [
  { name: 'Revenue Prediction', value: 94 },
  { name: 'Customer Churn', value: 87 },
  { name: 'Demand Forecasting', value: 91 },
  { name: 'Risk Assessment', value: 89 }
];

export const PredictionModule: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [isRunning, setIsRunning] = useState(false);

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600'
  };

  const runPrediction = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-2xl font-bold ${themeClasses.text}`}>ML Prediction Engine</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={runPrediction}
            disabled={isRunning}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              isRunning 
                ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
            }`}
          >
            <Brain size={20} />
            <span>{isRunning ? 'Running...' : 'Run Prediction'}</span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <BarChart3 className="text-blue-400" size={24} />
              <div>
                <p className="text-blue-100 text-sm">Next Quarter Revenue</p>
                <p className="text-white text-xl font-bold">$2.4M</p>
                <p className="text-blue-300 text-xs">87% confidence</p>
              </div>
            </div>
          </div>

          <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <TrendingUp className="text-green-400" size={24} />
              <div>
                <p className="text-green-100 text-sm">Growth Rate</p>
                <p className="text-white text-xl font-bold">+15.3%</p>
                <p className="text-green-300 text-xs">94% confidence</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Play className="text-purple-400" size={24} />
              <div>
                <p className="text-purple-100 text-sm">Churn Risk</p>
                <p className="text-white text-xl font-bold">2.8%</p>
                <p className="text-purple-300 text-xs">91% confidence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Prediction vs Actual</h3>
          <Chart
            type="line"
            data={predictionData}
            dataKey="predicted"
            xAxisKey="month"
            color="#8B5CF6"
            height={250}
          />
        </div>

        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Model Accuracy</h3>
          <Chart
            type="bar"
            data={modelAccuracy}
            dataKey="value"
            xAxisKey="name"
            color="#14B8A6"
            height={250}
          />
        </div>
      </div>
    </div>
  );
};