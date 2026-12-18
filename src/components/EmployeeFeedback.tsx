import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Star, Send, Filter, User, TrendingUp, Award } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useDashboardAuth } from '../contexts/AuthContext';
import { useEmployees } from '../hooks/useEmployees';
import { Chart } from './Chart';
import toast from 'react-hot-toast';

interface Feedback {
  id: string;
  employeeId: number;
  employeeName: string;
  type: 'performance' | 'behavior' | 'goal' | 'general';
  rating: number;
  comment: string;
  date: string;
  reviewer: string;
  status: 'pending' | 'reviewed' | 'acknowledged';
}

interface FeedbackFormData {
  employeeId: number;
  type: 'performance' | 'behavior' | 'goal' | 'general';
  rating: number;
  comment: string;
}

const feedbackTypes = ['performance', 'behavior', 'goal', 'general'] as const;

const initialFeedback: Feedback[] = [
  {
    id: '1',
    employeeId: 1,
    employeeName: 'John Smith',
    type: 'performance',
    rating: 5,
    comment: 'Excellent work on the recent project. Shows great leadership skills and technical expertise.',
    date: '2024-01-15',
    reviewer: 'Sarah Manager',
    status: 'reviewed'
  },
  {
    id: '2',
    employeeId: 2,
    employeeName: 'Sarah Johnson',
    type: 'behavior',
    rating: 4,
    comment: 'Great team player, always willing to help colleagues. Could improve on meeting punctuality.',
    date: '2024-01-10',
    reviewer: 'Mike Director',
    status: 'acknowledged'
  },
  {
    id: '3',
    employeeId: 1,
    employeeName: 'John Smith',
    type: 'goal',
    rating: 4,
    comment: 'Making good progress on quarterly goals. On track to exceed targets.',
    date: '2024-01-05',
    reviewer: 'Sarah Manager',
    status: 'pending'
  }
];

export const EmployeeFeedback: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { user } = useDashboardAuth();
  const { employees } = useEmployees();
  const [feedback, setFeedback] = useState<Feedback[]>(initialFeedback);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterEmployee, setFilterEmployee] = useState<string>('all');
  const [formData, setFormData] = useState<FeedbackFormData>({
    employeeId: 0,
    type: 'performance',
    rating: 5,
    comment: ''
  });

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    input: isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600',
    card: isDarkMode ? 'bg-slate-800/30 border-slate-700' : 'bg-gray-50 border-gray-200'
  };

  const handleSubmitFeedback = () => {
    if (!formData.employeeId || !formData.comment.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const employee = employees.find(emp => emp.id === formData.employeeId);
    if (!employee) return;

    const newFeedback: Feedback = {
      id: Date.now().toString(),
      employeeId: formData.employeeId,
      employeeName: employee.name,
      type: formData.type,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toISOString().split('T')[0],
      reviewer: user?.fullName || user?.firstName || 'Current User',
      status: 'pending'
    };

    setFeedback([newFeedback, ...feedback]);
    setFormData({
      employeeId: 0,
      type: 'performance',
      rating: 5,
      comment: ''
    });
    setShowAddForm(false);
    toast.success('Feedback submitted successfully!');
  };

  const updateFeedbackStatus = (id: string, status: Feedback['status']) => {
    setFeedback(prev => prev.map(f => f.id === id ? { ...f, status } : f));
    toast.success(`Feedback marked as ${status}`);
  };

  const filteredFeedback = feedback.filter(f => {
    const matchesType = filterType === 'all' || f.type === filterType;
    const matchesEmployee = filterEmployee === 'all' || f.employeeId.toString() === filterEmployee;
    return matchesType && matchesEmployee;
  });

  const getTypeColor = (type: string) => {
    const colors = {
      performance: 'text-blue-500 bg-blue-500/20',
      behavior: 'text-green-500 bg-green-500/20',
      goal: 'text-purple-500 bg-purple-500/20',
      general: 'text-gray-500 bg-gray-500/20'
    };
    return colors[type as keyof typeof colors] || colors.general;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'text-yellow-500 bg-yellow-500/20',
      reviewed: 'text-blue-500 bg-blue-500/20',
      acknowledged: 'text-green-500 bg-green-500/20'
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}
      />
    ));
  };

  // Generate feedback analytics data
  const feedbackByType = [
    { name: 'Performance', value: feedback.filter(f => f.type === 'performance').length },
    { name: 'Behavior', value: feedback.filter(f => f.type === 'behavior').length },
    { name: 'Goals', value: feedback.filter(f => f.type === 'goal').length },
    { name: 'General', value: feedback.filter(f => f.type === 'general').length }
  ];

  const ratingDistribution = [
    { rating: '5 Stars', count: feedback.filter(f => f.rating === 5).length },
    { rating: '4 Stars', count: feedback.filter(f => f.rating === 4).length },
    { rating: '3 Stars', count: feedback.filter(f => f.rating === 3).length },
    { rating: '2 Stars', count: feedback.filter(f => f.rating === 2).length },
    { rating: '1 Star', count: feedback.filter(f => f.rating === 1).length }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className={`text-2xl font-bold ${themeClasses.text} flex items-center space-x-2`}>
              <MessageSquare className="text-blue-500" size={28} />
              <span>Employee Feedback & Reports</span>
            </h2>
            <p className={themeClasses.textSecondary}>Manage feedback, reviews, and generate performance reports</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddForm(true)}
            className={`flex items-center space-x-2 ${themeClasses.button} text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200`}
          >
            <MessageSquare size={18} />
            <span>Add Feedback</span>
          </motion.button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <Filter size={16} className={themeClasses.textSecondary} />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className={`px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
              >
                <option value="all">All Types</option>
                <option value="performance">Performance</option>
                <option value="behavior">Behavior</option>
                <option value="goal">Goals</option>
                <option value="general">General</option>
              </select>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <User size={16} className={themeClasses.textSecondary} />
              <select
                value={filterEmployee}
                onChange={(e) => setFilterEmployee(e.target.value)}
                className={`px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
              >
                <option value="all">All Employees</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id.toString()}>{emp.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
            <TrendingUp size={20} />
            <span>Feedback by Category</span>
          </h3>
          <Chart
            type="pie"
            data={feedbackByType}
            dataKey="value"
            height={250}
          />
        </div>

        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
            <Award size={20} />
            <span>Rating Distribution</span>
          </h3>
          <Chart
            type="bar"
            data={ratingDistribution}
            dataKey="count"
            xAxisKey="rating"
            color="#F59E0B"
            height={250}
          />
        </div>
      </div>

      {/* Feedback List */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>
          Recent Feedback ({filteredFeedback.length})
        </h3>
        
        <div className="space-y-4">
          <AnimatePresence>
            {filteredFeedback.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`${themeClasses.card} border rounded-lg p-4 hover:shadow-lg transition-all duration-200`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${isDarkMode ? 'bg-slate-700' : 'bg-gray-200'} rounded-full flex items-center justify-center`}>
                      <User size={20} className={themeClasses.textSecondary} />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${themeClasses.text}`}>{item.employeeName}</h4>
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(item.type)}`}>
                          {item.type}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      {renderStars(item.rating)}
                    </div>
                    <p className={`text-xs ${themeClasses.textSecondary}`}>{item.date}</p>
                    <p className={`text-xs ${themeClasses.textSecondary}`}>by {item.reviewer}</p>
                  </div>
                </div>
                
                <p className={`${themeClasses.textSecondary} mb-3`}>{item.comment}</p>
                
                {item.status === 'pending' && (
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateFeedbackStatus(item.id, 'reviewed')}
                      className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors"
                    >
                      Mark Reviewed
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateFeedbackStatus(item.id, 'acknowledged')}
                      className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg transition-colors"
                    >
                      Acknowledge
                    </motion.button>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Feedback Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`${themeClasses.background} border rounded-xl p-6 w-full max-w-md`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>
                Add Employee Feedback
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                    Employee
                  </label>
                  <select
                    value={formData.employeeId}
                    onChange={(e) => setFormData({ ...formData, employeeId: parseInt(e.target.value) })}
                    className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                  >
                    <option value={0}>Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                    Feedback Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => {
                      const type = feedbackTypes.find(option => option === e.target.value);
                      if (type) setFormData({ ...formData, type });
                    }}
                    className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                  >
                    <option value="performance">Performance</option>
                    <option value="behavior">Behavior</option>
                    <option value="goal">Goals</option>
                    <option value="general">General</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                    Rating: {formData.rating}/5
                  </label>
                  <div className="flex items-center space-x-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setFormData({ ...formData, rating: i + 1 })}
                        className="focus:outline-none"
                      >
                        <Star
                          size={24}
                          className={i < formData.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                    Comments
                  </label>
                  <textarea
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder="Enter your feedback comments..."
                    rows={4}
                    className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500 resize-none`}
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmitFeedback}
                  className={`flex-1 ${themeClasses.button} text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2`}
                >
                  <Send size={16} />
                  <span>Submit Feedback</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowAddForm(false)}
                  className={`px-4 py-2 ${isDarkMode ? 'bg-gray-600 hover:bg-gray-700' : 'bg-gray-300 hover:bg-gray-400'} ${themeClasses.text} rounded-lg font-medium transition-colors duration-200`}
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};