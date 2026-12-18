import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Calendar, TrendingUp, Award, BarChart3 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { Chart } from './Chart';
import toast from 'react-hot-toast';

interface ReportData {
  employeeId: number;
  employeeName: string;
  department: string;
  performance: number;
  attendance: number;
  projectsCompleted: number;
  feedbackScore: number;
  goals: {
    completed: number;
    total: number;
  };
}

const reportData: ReportData[] = [
  {
    employeeId: 1,
    employeeName: 'John Smith',
    department: 'Engineering',
    performance: 95,
    attendance: 98,
    projectsCompleted: 12,
    feedbackScore: 4.8,
    goals: { completed: 8, total: 10 }
  },
  {
    employeeId: 2,
    employeeName: 'Sarah Johnson',
    department: 'Data Science',
    performance: 92,
    attendance: 96,
    projectsCompleted: 8,
    feedbackScore: 4.6,
    goals: { completed: 7, total: 9 }
  },
  {
    employeeId: 3,
    employeeName: 'Mike Chen',
    department: 'Product',
    performance: 88,
    attendance: 94,
    projectsCompleted: 6,
    feedbackScore: 4.4,
    goals: { completed: 5, total: 8 }
  }
];

const monthlyPerformance = [
  { month: 'Jan', performance: 85, attendance: 92, satisfaction: 88 },
  { month: 'Feb', performance: 87, attendance: 94, satisfaction: 89 },
  { month: 'Mar', performance: 89, attendance: 91, satisfaction: 91 },
  { month: 'Apr', performance: 91, attendance: 95, satisfaction: 92 },
  { month: 'May', performance: 93, attendance: 93, satisfaction: 94 },
  { month: 'Jun', performance: 95, attendance: 96, satisfaction: 95 }
];

const departmentPerformance = [
  { name: 'Engineering', performance: 95, count: 45 },
  { name: 'Data Science', performance: 92, count: 32 },
  { name: 'Product', performance: 88, count: 28 },
  { name: 'Design', performance: 90, count: 18 },
  { name: 'Marketing', performance: 87, count: 15 }
];

const attendanceData = [
  { range: '95-100%', count: 85 },
  { range: '90-94%', count: 45 },
  { range: '85-89%', count: 25 },
  { range: '80-84%', count: 12 },
  { range: 'Below 80%', count: 8 }
];

export const EmployeeReports: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [selectedReport, setSelectedReport] = useState<'overview' | 'performance' | 'attendance' | 'goals'>('overview');
  const [dateRange, setDateRange] = useState('last-30-days');
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    input: isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600',
    card: isDarkMode ? 'bg-slate-800/30 border-slate-700' : 'bg-gray-50 border-gray-200'
  };

  const generateReport = () => {
    toast.success('Report generated successfully!');
    // Simulate report generation
    setTimeout(() => {
      toast.success('Report downloaded to your device');
    }, 1000);
  };

  const reportTabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'performance', label: 'Performance', icon: TrendingUp },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'goals', label: 'Goals', icon: Award }
  ] as const;

  const calculateAverages = () => {
    const avgPerformance = reportData.reduce((sum, emp) => sum + emp.performance, 0) / reportData.length;
    const avgAttendance = reportData.reduce((sum, emp) => sum + emp.attendance, 0) / reportData.length;
    const avgFeedback = reportData.reduce((sum, emp) => sum + emp.feedbackScore, 0) / reportData.length;
    const totalProjects = reportData.reduce((sum, emp) => sum + emp.projectsCompleted, 0);
    
    return { avgPerformance, avgAttendance, avgFeedback, totalProjects };
  };

  const { avgPerformance, avgAttendance, avgFeedback, totalProjects } = calculateAverages();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className={`text-2xl font-bold ${themeClasses.text} flex items-center space-x-2`}>
              <FileText className="text-green-500" size={28} />
              <span>Employee Reports & Analytics</span>
            </h2>
            <p className={themeClasses.textSecondary}>Comprehensive performance reports and insights</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={generateReport}
            className={`flex items-center space-x-2 ${themeClasses.button} text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200`}
          >
            <Download size={18} />
            <span>Export Report</span>
          </motion.button>
        </div>

        {/* Report Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-90-days">Last 90 Days</option>
              <option value="last-year">Last Year</option>
            </select>
          </div>
          
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Employee</label>
            <select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="all">All Employees</option>
              {reportData.map(emp => (
                <option key={emp.employeeId} value={emp.employeeId.toString()}>{emp.employeeName}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Report Type</label>
            <select
              value={selectedReport}
              onChange={(e) => {
                const report = reportTabs.find(tab => tab.id === e.target.value);
                if (report) setSelectedReport(report.id);
              }}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="overview">Overview</option>
              <option value="performance">Performance</option>
              <option value="attendance">Attendance</option>
              <option value="goals">Goals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Report Tabs */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex flex-wrap gap-2 mb-6">
          {reportTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedReport(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedReport === tab.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : `${themeClasses.card} ${themeClasses.text} hover:bg-blue-500/20`
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Report Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedReport}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {selectedReport === 'overview' && (
              <div className="space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className={`${themeClasses.card} border rounded-lg p-4`}>
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="text-blue-500" size={24} />
                      <div>
                        <p className={`${themeClasses.textSecondary} text-sm`}>Avg Performance</p>
                        <p className={`${themeClasses.text} text-xl font-bold`}>{avgPerformance.toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`${themeClasses.card} border rounded-lg p-4`}>
                    <div className="flex items-center space-x-3">
                      <Calendar className="text-green-500" size={24} />
                      <div>
                        <p className={`${themeClasses.textSecondary} text-sm`}>Avg Attendance</p>
                        <p className={`${themeClasses.text} text-xl font-bold`}>{avgAttendance.toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`${themeClasses.card} border rounded-lg p-4`}>
                    <div className="flex items-center space-x-3">
                      <Award className="text-purple-500" size={24} />
                      <div>
                        <p className={`${themeClasses.textSecondary} text-sm`}>Avg Feedback</p>
                        <p className={`${themeClasses.text} text-xl font-bold`}>{avgFeedback.toFixed(1)}/5</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`${themeClasses.card} border rounded-lg p-4`}>
                    <div className="flex items-center space-x-3">
                      <BarChart3 className="text-orange-500" size={24} />
                      <div>
                        <p className={`${themeClasses.textSecondary} text-sm`}>Total Projects</p>
                        <p className={`${themeClasses.text} text-xl font-bold`}>{totalProjects}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className={`${themeClasses.card} border rounded-lg p-4`}>
                    <h4 className={`${themeClasses.text} font-semibold mb-4`}>Monthly Trends</h4>
                    <Chart
                      type="line"
                      data={monthlyPerformance}
                      dataKey="performance"
                      xAxisKey="month"
                      color="#3B82F6"
                      height={200}
                    />
                  </div>
                  
                  <div className={`${themeClasses.card} border rounded-lg p-4`}>
                    <h4 className={`${themeClasses.text} font-semibold mb-4`}>Department Performance</h4>
                    <Chart
                      type="bar"
                      data={departmentPerformance}
                      dataKey="performance"
                      xAxisKey="name"
                      color="#10B981"
                      height={200}
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedReport === 'performance' && (
              <div className="space-y-6">
                <div className={`${themeClasses.card} border rounded-lg p-4`}>
                  <h4 className={`${themeClasses.text} font-semibold mb-4`}>Individual Performance Scores</h4>
                  <div className="space-y-3">
                    {reportData.map((emp) => (
                      <div key={emp.employeeId} className="flex items-center justify-between">
                        <div>
                          <p className={`${themeClasses.text} font-medium`}>{emp.employeeName}</p>
                          <p className={`${themeClasses.textSecondary} text-sm`}>{emp.department}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className={`w-32 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${emp.performance}%` }}
                            />
                          </div>
                          <span className={`${themeClasses.text} font-bold`}>{emp.performance}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedReport === 'attendance' && (
              <div className="space-y-6">
                <div className={`${themeClasses.card} border rounded-lg p-4`}>
                  <h4 className={`${themeClasses.text} font-semibold mb-4`}>Attendance Distribution</h4>
                  <Chart
                    type="bar"
                    data={attendanceData}
                    dataKey="count"
                    xAxisKey="range"
                    color="#14B8A6"
                    height={250}
                  />
                </div>
                
                <div className={`${themeClasses.card} border rounded-lg p-4`}>
                  <h4 className={`${themeClasses.text} font-semibold mb-4`}>Individual Attendance</h4>
                  <div className="space-y-3">
                    {reportData.map((emp) => (
                      <div key={emp.employeeId} className="flex items-center justify-between">
                        <div>
                          <p className={`${themeClasses.text} font-medium`}>{emp.employeeName}</p>
                          <p className={`${themeClasses.textSecondary} text-sm`}>{emp.department}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className={`w-32 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                            <div 
                              className="bg-green-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${emp.attendance}%` }}
                            />
                          </div>
                          <span className={`${themeClasses.text} font-bold`}>{emp.attendance}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedReport === 'goals' && (
              <div className="space-y-6">
                <div className={`${themeClasses.card} border rounded-lg p-4`}>
                  <h4 className={`${themeClasses.text} font-semibold mb-4`}>Goal Completion Status</h4>
                  <div className="space-y-4">
                    {reportData.map((emp) => (
                      <div key={emp.employeeId} className={`${themeClasses.background} border rounded-lg p-4`}>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className={`${themeClasses.text} font-medium`}>{emp.employeeName}</p>
                            <p className={`${themeClasses.textSecondary} text-sm`}>{emp.department}</p>
                          </div>
                          <div className="text-right">
                            <p className={`${themeClasses.text} font-bold`}>
                              {emp.goals.completed}/{emp.goals.total}
                            </p>
                            <p className={`${themeClasses.textSecondary} text-sm`}>
                              {Math.round((emp.goals.completed / emp.goals.total) * 100)}% Complete
                            </p>
                          </div>
                        </div>
                        <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                          <div 
                            className="bg-purple-500 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${(emp.goals.completed / emp.goals.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Detailed Employee Table */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>Detailed Employee Report</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-gray-200'}`}>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Employee</th>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Department</th>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Performance</th>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Attendance</th>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Projects</th>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Feedback</th>
                <th className={`text-left py-3 px-4 ${themeClasses.text} font-semibold`}>Goals</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((emp) => (
                <motion.tr
                  key={emp.employeeId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-gray-200'} hover:bg-blue-500/5 transition-colors`}
                >
                  <td className="py-3 px-4">
                    <p className={`${themeClasses.text} font-medium`}>{emp.employeeName}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`${themeClasses.textSecondary}`}>{emp.department}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-16 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${emp.performance}%` }}
                        />
                      </div>
                      <span className={`${themeClasses.text} text-sm font-medium`}>{emp.performance}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-16 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${emp.attendance}%` }}
                        />
                      </div>
                      <span className={`${themeClasses.text} text-sm font-medium`}>{emp.attendance}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`${themeClasses.text} font-medium`}>{emp.projectsCompleted}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <span className={`${themeClasses.text} font-medium`}>{emp.feedbackScore}</span>
                      <div className="flex">
                        {Array.from({ length: 5 }, (_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <Award
                              size={12}
                              className={i < Math.floor(emp.feedbackScore) ? 'text-yellow-500' : 'text-gray-300'}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`${themeClasses.text} font-medium`}>
                      {emp.goals.completed}/{emp.goals.total}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};