import React, { useState } from 'react';
import { Chart } from './Chart';
import { motion } from 'framer-motion';
import { Play, BarChart3, TrendingUp, Brain, PieChart, Activity, Target } from 'lucide-react';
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

const riskDistribution = [
  { name: 'Low Risk', value: 65 },
  { name: 'Medium Risk', value: 25 },
  { name: 'High Risk', value: 10 }
];

const performanceHistogram = [
  { range: '0-20', count: 5 },
  { range: '21-40', count: 12 },
  { range: '41-60', count: 25 },
  { range: '61-80', count: 35 },
  { range: '81-100', count: 23 }
];

const realtimeMetrics = [
  { time: '10:00', cpu: 45, memory: 62, requests: 120 },
  { time: '10:05', cpu: 52, memory: 58, requests: 135 },
  { time: '10:10', cpu: 48, memory: 65, requests: 142 },
  { time: '10:15', cpu: 55, memory: 61, requests: 128 },
  { time: '10:20', cpu: 43, memory: 59, requests: 156 },
  { time: '10:25', cpu: 49, memory: 63, requests: 148 }
];

export const EnhancedPredictions: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [isRunning, setIsRunning] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState('cpu');

  const runPrediction = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 3000);
  };

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    cardBg: isDarkMode ? 'bg-slate-800/50' : 'bg-gray-50'
  };

  return (
    <div className="space-y-6">
      {/* Prediction Engine Header */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className={`text-2xl font-bold ${themeClasses.text} flex items-center space-x-2`}>
              <Brain className="text-blue-500" size={28} />
              <span>Advanced ML Prediction Engine</span>
            </h2>
            <p className={themeClasses.textSecondary}>Real-time analytics with interactive dashboards</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={runPrediction}
            disabled={isRunning}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              isRunning 
                ? `${isDarkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-400 text-gray-600'} cursor-not-allowed` 
                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
            }`}
          >
            <Brain size={20} />
            <span>{isRunning ? 'Running...' : 'Run Prediction'}</span>
          </motion.button>
        </div>

        {/* Quick Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <BarChart3 className="text-blue-400" size={24} />
              <div>
                <p className={`${isDarkMode ? 'text-blue-100' : 'text-blue-800'} text-sm`}>Next Quarter Revenue</p>
                <p className={`${themeClasses.text} text-xl font-bold`}>$2.4M</p>
                <p className={`${isDarkMode ? 'text-blue-300' : 'text-blue-600'} text-xs`}>87% confidence</p>
              </div>
            </div>
          </div>

          <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <TrendingUp className="text-green-400" size={24} />
              <div>
                <p className={`${isDarkMode ? 'text-green-100' : 'text-green-800'} text-sm`}>Growth Rate</p>
                <p className={`${themeClasses.text} text-xl font-bold`}>+15.3%</p>
                <p className={`${isDarkMode ? 'text-green-300' : 'text-green-600'} text-xs`}>94% confidence</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Target className="text-purple-400" size={24} />
              <div>
                <p className={`${isDarkMode ? 'text-purple-100' : 'text-purple-800'} text-sm`}>Churn Risk</p>
                <p className={`${themeClasses.text} text-xl font-bold`}>2.8%</p>
                <p className={`${isDarkMode ? 'text-purple-300' : 'text-purple-600'} text-xs`}>91% confidence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prediction vs Actual */}
        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
            <Activity size={20} />
            <span>Prediction vs Actual</span>
          </h3>
          <Chart
            type="line"
            data={predictionData}
            dataKey="predicted"
            xAxisKey="month"
            color="#8B5CF6"
            height={250}
          />
        </div>

        {/* Model Accuracy */}
        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
            <BarChart3 size={20} />
            <span>Model Accuracy</span>
          </h3>
          <Chart
            type="bar"
            data={modelAccuracy}
            dataKey="value"
            xAxisKey="name"
            color="#14B8A6"
            height={250}
          />
        </div>

        {/* Risk Distribution Pie Chart */}
        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
            <PieChart size={20} />
            <span>Risk Distribution</span>
          </h3>
          <Chart
            type="pie"
            data={riskDistribution}
            dataKey="value"
            height={250}
          />
        </div>

        {/* Performance Histogram */}
        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
            <BarChart3 size={20} />
            <span>Performance Histogram</span>
          </h3>
          <Chart
            type="bar"
            data={performanceHistogram}
            dataKey="count"
            xAxisKey="range"
            color="#F59E0B"
            height={250}
          />
        </div>
      </div>

      {/* Interactive Real-time Dashboard */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-xl font-semibold ${themeClasses.text} flex items-center space-x-2`}>
            <Activity size={20} />
            <span>Real-time System Metrics</span>
          </h3>
          
          <div className="flex space-x-2">
            {['cpu', 'memory', 'requests'].map((metric) => (
              <motion.button
                key={metric}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedMetric(metric)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedMetric === metric
                    ? 'bg-blue-500 text-white'
                    : `${themeClasses.cardBg} ${themeClasses.text} hover:bg-blue-500/20`
                }`}
              >
                {metric.toUpperCase()}
              </motion.button>
            ))}
          </div>
        </div>

        <Chart
          type="line"
          data={realtimeMetrics}
          dataKey={selectedMetric}
          xAxisKey="time"
          color="#3B82F6"
          height={200}
        />
      </div>

      {/* Interactive Controls */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>Prediction Controls</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Time Range</label>
            <select className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-500`}>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last 6 months</option>
              <option>Last year</option>
            </select>
          </div>
          
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Model Type</label>
            <select className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-500`}>
              <option>Linear Regression</option>
              <option>Random Forest</option>
              <option>Neural Network</option>
              <option>XGBoost</option>
            </select>
          </div>
          
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Confidence Level</label>
            <select className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-500`}>
              <option>95%</option>
              <option>90%</option>
              <option>85%</option>
              <option>80%</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};