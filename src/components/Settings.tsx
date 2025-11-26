import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Bell, 
  Shield, 
  Database, 
  Palette,
  Monitor,
  Smartphone,
  Globe,
  Save,
  RefreshCw
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const Settings: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    desktop: true
  });
  
  const [preferences, setPreferences] = useState({
    language: 'en',
    timezone: 'UTC',
    dateFormat: 'MM/DD/YYYY',
    currency: 'USD'
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: '30',
    loginAlerts: true
  });

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    input: isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600',
    toggle: isDarkMode ? 'bg-slate-600' : 'bg-gray-300'
  };

  const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-blue-500' : themeClasses.toggle
      }`}
    >
      <motion.span
        animate={{ x: enabled ? 20 : 2 }}
        className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform"
      />
    </motion.button>
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <div className="flex items-center space-x-3 mb-2">
          <SettingsIcon size={28} className="text-blue-500" />
          <h1 className={`text-2xl font-bold ${themeClasses.text}`}>Settings</h1>
        </div>
        <p className={themeClasses.textSecondary}>
          Customize your ML Analytics Dashboard experience
        </p>
      </motion.div>

      {/* Theme Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <div className="flex items-center space-x-3 mb-4">
          <Palette size={24} className="text-purple-500" />
          <h2 className={`text-xl font-semibold ${themeClasses.text}`}>Appearance</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {isDarkMode ? (
                <Moon size={20} className="text-blue-400" />
              ) : (
                <Sun size={20} className="text-yellow-500" />
              )}
              <div>
                <p className={`font-medium ${themeClasses.text}`}>Theme Mode</p>
                <p className={`text-sm ${themeClasses.textSecondary}`}>
                  Switch between light and dark themes
                </p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isDarkMode 
                  ? 'bg-slate-700 text-white hover:bg-slate-600' 
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg border-2 ${isDarkMode ? 'border-blue-500 bg-slate-800' : 'border-blue-500 bg-blue-50'}`}>
              <div className="flex items-center space-x-2 mb-2">
                <Monitor size={16} className="text-blue-500" />
                <span className={`text-sm font-medium ${themeClasses.text}`}>Desktop</span>
              </div>
              <p className={`text-xs ${themeClasses.textSecondary}`}>Optimized for desktop viewing</p>
            </div>
            
            <div className={`p-4 rounded-lg border ${isDarkMode ? 'border-gray-600 bg-slate-700/50' : 'border-gray-300 bg-gray-50'}`}>
              <div className="flex items-center space-x-2 mb-2">
                <Smartphone size={16} className={themeClasses.textSecondary} />
                <span className={`text-sm font-medium ${themeClasses.textSecondary}`}>Mobile</span>
              </div>
              <p className={`text-xs ${themeClasses.textSecondary}`}>Mobile responsive design</p>
            </div>
            
            <div className={`p-4 rounded-lg border ${isDarkMode ? 'border-gray-600 bg-slate-700/50' : 'border-gray-300 bg-gray-50'}`}>
              <div className="flex items-center space-x-2 mb-2">
                <Globe size={16} className={themeClasses.textSecondary} />
                <span className={`text-sm font-medium ${themeClasses.textSecondary}`}>Auto</span>
              </div>
              <p className={`text-xs ${themeClasses.textSecondary}`}>System preference</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <div className="flex items-center space-x-3 mb-4">
          <Bell size={24} className="text-green-500" />
          <h2 className={`text-xl font-semibold ${themeClasses.text}`}>Notifications</h2>
        </div>

        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className={`font-medium ${themeClasses.text} capitalize`}>
                  {key === 'push' ? 'Push Notifications' : `${key} Notifications`}
                </p>
                <p className={`text-sm ${themeClasses.textSecondary}`}>
                  Receive {key} notifications for important updates
                </p>
              </div>
              <ToggleSwitch
                enabled={value}
                onChange={() => setNotifications(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <div className="flex items-center space-x-3 mb-4">
          <Shield size={24} className="text-red-500" />
          <h2 className={`text-xl font-semibold ${themeClasses.text}`}>Security</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className={`font-medium ${themeClasses.text}`}>Two-Factor Authentication</p>
              <p className={`text-sm ${themeClasses.textSecondary}`}>
                Add an extra layer of security to your account
              </p>
            </div>
            <ToggleSwitch
              enabled={security.twoFactor}
              onChange={() => setSecurity(prev => ({ ...prev, twoFactor: !prev.twoFactor }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className={`font-medium ${themeClasses.text}`}>Login Alerts</p>
              <p className={`text-sm ${themeClasses.textSecondary}`}>
                Get notified of new login attempts
              </p>
            </div>
            <ToggleSwitch
              enabled={security.loginAlerts}
              onChange={() => setSecurity(prev => ({ ...prev, loginAlerts: !prev.loginAlerts }))}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
              Session Timeout (minutes)
            </label>
            <select
              value={security.sessionTimeout}
              onChange={(e) => setSecurity(prev => ({ ...prev, sessionTimeout: e.target.value }))}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="120">2 hours</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <div className="flex items-center space-x-3 mb-4">
          <Database size={24} className="text-blue-500" />
          <h2 className={`text-xl font-semibold ${themeClasses.text}`}>Preferences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Language</label>
            <select
              value={preferences.language}
              onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Timezone</label>
            <select
              value={preferences.timezone}
              onChange={(e) => setPreferences(prev => ({ ...prev, timezone: e.target.value }))}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Time</option>
              <option value="PST">Pacific Time</option>
              <option value="GMT">Greenwich Mean Time</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Date Format</label>
            <select
              value={preferences.dateFormat}
              onChange={(e) => setPreferences(prev => ({ ...prev, dateFormat: e.target.value }))}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Currency</label>
            <select
              value={preferences.currency}
              onChange={(e) => setPreferences(prev => ({ ...prev, currency: e.target.value }))}
              className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex space-x-4"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex items-center space-x-2 ${themeClasses.button} text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200`}
        >
          <Save size={18} />
          <span>Save Changes</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex items-center space-x-2 ${isDarkMode ? 'bg-gray-600 hover:bg-gray-700' : 'bg-gray-300 hover:bg-gray-400'} ${themeClasses.text} px-6 py-3 rounded-lg font-medium transition-colors duration-200`}
        >
          <RefreshCw size={18} />
          <span>Reset to Default</span>
        </motion.button>
      </motion.div>
    </div>
  );
};