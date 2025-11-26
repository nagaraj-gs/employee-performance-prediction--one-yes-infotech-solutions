import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Filter, User, Mail, Phone, Calendar, MessageSquare, FileText, Users } from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
import { Chart } from './Chart';
import { EmployeeFeedback } from './EmployeeFeedback';
import { EmployeeReports } from './EmployeeReports';
import { useTheme } from '../contexts/ThemeContext';
import toast from 'react-hot-toast';

interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  joinDate: string;
  performance: number;
  status: 'active' | 'inactive';
}

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@company.com',
    phone: '+1 (555) 123-4567',
    department: 'Engineering',
    position: 'Senior Developer',
    joinDate: '2022-01-15',
    performance: 95,
    status: 'active'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Data Science',
    position: 'ML Engineer',
    joinDate: '2021-08-20',
    performance: 92,
    status: 'active'
  },
  {
    id: 3,
    name: 'Mike Chen',
    email: 'mike.chen@company.com',
    phone: '+1 (555) 345-6789',
    department: 'Product',
    position: 'Product Manager',
    joinDate: '2023-03-10',
    performance: 88,
    status: 'active'
  }
];

const departmentData = [
  { name: 'Engineering', value: 45 },
  { name: 'Data Science', value: 32 },
  { name: 'Product', value: 28 },
  { name: 'Design', value: 18 },
  { name: 'Marketing', value: 15 }
];

export const EmployeeManagement: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { user } = useUser();
  const [activeSubTab, setActiveSubTab] = useState<'management' | 'feedback' | 'reports'>('management');
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    joinDate: '',
    performance: 80,
    status: 'active' as 'active' | 'inactive'
  });

  const subTabs = [
    { id: 'management', label: 'Employee Management', icon: Users },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: '',
      position: '',
      joinDate: '',
      performance: 80,
      status: 'active'
    });
  };

  const handleAddEmployee = () => {
    if (!formData.name || !formData.email || !formData.department) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const newEmployee: Employee = {
      id: Date.now(),
      ...formData
    };
    setEmployees([...employees, newEmployee]);
    setShowAddForm(false);
    resetForm();
    toast.success('Employee added successfully!');
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData(employee);
    setShowAddForm(true);
  };

  const handleUpdateEmployee = () => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => 
        emp.id === editingEmployee.id ? { ...editingEmployee, ...formData } : emp
      ));
      setEditingEmployee(null);
      setShowAddForm(false);
      resetForm();
      toast.success('Employee updated successfully!');
    }
  };

  const handleDeleteEmployee = (id: number) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
      toast.success('Employee deleted successfully!');
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || emp.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    input: isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
  };

  return (
    <div className="space-y-6">
      {/* Sub Navigation */}
      <div className={`${themeClasses.background} border rounded-xl p-4`}>
        <div className="flex flex-wrap gap-2">
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeSubTab === tab.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : `${themeClasses.input} ${themeClasses.text} hover:bg-blue-500/20`
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Render Active Component */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeSubTab === 'management' && (
            <div className="space-y-6">
      {/* Header with Actions */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className={`text-2xl font-bold ${themeClasses.text}`}>Employee Management</h2>
            <p className={themeClasses.textSecondary}>Manage your team members and track performance</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddForm(true)}
            className={`flex items-center space-x-2 ${themeClasses.button} text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200`}
          >
            <Plus size={18} />
            <span>Add Employee</span>
          </motion.button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <div className="flex-1 relative">
            <Search size={20} className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${themeClasses.textSecondary}`} />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            />
          </div>
          
          <div className="relative">
            <Filter size={20} className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${themeClasses.textSecondary}`} />
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className={`pl-10 pr-8 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="all">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Data Science">Data Science</option>
              <option value="Product">Product</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>
        </div>
      </div>

      {/* Department Distribution Chart */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>Department Distribution</h3>
        <Chart
          type="pie"
          data={departmentData}
          dataKey="value"
          height={300}
        />
      </div>

      {/* Employee List */}
      <div className={`${themeClasses.background} border rounded-xl p-6`}>
        <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>
          Employees ({filteredEmployees.length})
        </h3>
        
        <div className="grid gap-4">
          <AnimatePresence>
            {filteredEmployees.map((employee) => (
              <motion.div
                key={employee.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`${themeClasses.background} border rounded-lg p-4 hover:shadow-lg transition-all duration-200`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${isDarkMode ? 'bg-slate-700' : 'bg-gray-200'} rounded-full flex items-center justify-center`}>
                      <User size={24} className={themeClasses.textSecondary} />
                    </div>
                    
                    <div>
                      <h4 className={`font-semibold ${themeClasses.text}`}>{employee.name}</h4>
                      <p className={`text-sm ${themeClasses.textSecondary}`}>{employee.position}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Mail size={14} className={themeClasses.textSecondary} />
                          <span className={`text-xs ${themeClasses.textSecondary}`}>{employee.email}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Phone size={14} className={themeClasses.textSecondary} />
                          <span className={`text-xs ${themeClasses.textSecondary}`}>{employee.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className={`text-sm font-medium ${themeClasses.text}`}>{employee.department}</p>
                      <p className={`text-xs ${themeClasses.textSecondary}`}>Performance: {employee.performance}%</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Calendar size={12} className={themeClasses.textSecondary} />
                        <span className={`text-xs ${themeClasses.textSecondary}`}>{employee.joinDate}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleEditEmployee(employee)}
                        className="p-2 text-blue-500 hover:bg-blue-500/20 rounded-lg transition-colors"
                      >
                        <Edit size={16} />
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeleteEmployee(employee.id)}
                        className="p-2 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Add/Edit Employee Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowAddForm(false);
              setEditingEmployee(null);
              resetForm();
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`${themeClasses.background} border rounded-xl p-6 w-full max-w-md`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4`}>
                {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
              </h3>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                />
                
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                />
                
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                />
                
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Product">Product</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                </select>
                
                <input
                  type="text"
                  placeholder="Position"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                />
                
                <input
                  type="date"
                  value={formData.joinDate}
                  onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                  className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                />
                
                <div>
                  <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                    Performance: {formData.performance}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.performance}
                    onChange={(e) => setFormData({ ...formData, performance: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
                  className={`flex-1 ${themeClasses.button} text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200`}
                >
                  {editingEmployee ? 'Update' : 'Add'} Employee
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingEmployee(null);
                    resetForm();
                  }}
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
          )}
          
          {activeSubTab === 'feedback' && <EmployeeFeedback />}
          {activeSubTab === 'reports' && (
            <div className="mt-6">
              <EmployeeReports />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};