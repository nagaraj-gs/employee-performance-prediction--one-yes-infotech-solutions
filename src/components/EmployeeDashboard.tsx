import React from 'react';
import { Chart } from './Chart';
import { MetricCard } from './MetricCard';
import { Users, TrendingUp, Award, Clock } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const employeePerformance = [
  { month: 'Jan', performance: 78, retention: 92, satisfaction: 85 },
  { month: 'Feb', performance: 82, retention: 94, satisfaction: 87 },
  { month: 'Mar', performance: 85, retention: 91, satisfaction: 89 },
  { month: 'Apr', performance: 88, retention: 95, satisfaction: 91 },
  { month: 'May', performance: 91, retention: 93, satisfaction: 93 },
  { month: 'Jun', performance: 94, retention: 96, satisfaction: 95 }
];

const departmentData = [
  { name: 'Engineering', value: 95 },
  { name: 'Data Science', value: 92 },
  { name: 'Product', value: 88 },
  { name: 'Design', value: 90 },
  { name: 'Marketing', value: 87 }
];

export const EmployeeDashboard: React.FC = () => {
  const { isDarkMode } = useTheme();

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900'
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Employees"
          value="247"
          change="+12 this quarter"
          changeType="positive"
          icon={Users}
          color="#3B82F6"
        />
        <MetricCard
          title="Avg Performance"
          value="94%"
          change="+5.2% improvement"
          changeType="positive"
          icon={TrendingUp}
          color="#10B981"
        />
        <MetricCard
          title="Retention Rate"
          value="96%"
          change="+1.5% increase"
          changeType="positive"
          icon={Award}
          color="#8B5CF6"
        />
        <MetricCard
          title="Avg Response Time"
          value="2.3h"
          change="-0.5h faster"
          changeType="positive"
          icon={Clock}
          color="#F59E0B"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 ${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>Employee Performance Trends</h3>
          <Chart
            type="line"
            data={employeePerformance}
            dataKey="performance"
            xAxisKey="month"
            color="#3B82F6"
            height={300}
          />
        </div>

        <div className={`${themeClasses.background} border rounded-xl p-6`}>
          <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>Department Performance</h3>
          <Chart
            type="bar"
            data={departmentData}
            dataKey="value"
            xAxisKey="name"
            color="#14B8A6"
            height={300}
          />
        </div>
      </div>
    </div>
  );
};