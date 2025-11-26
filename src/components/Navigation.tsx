import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Users, Settings, CreditCard } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isSignedIn: boolean;
}

const navItems = [
  { id: 'employees', label: 'Employee Dashboard', icon: Users },
  { id: 'predictions', label: 'Predictions', icon: BarChart3 },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings }
];

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab, isSignedIn }) => {
  const { isDarkMode } = useTheme();

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white backdrop-blur-sm border-gray-200 shadow-sm',
    activeButton: isDarkMode ? 'bg-white/20 text-white' : 'bg-blue-500 text-white',
    inactiveButton: isDarkMode ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
  };

  return (
    <nav className={`${themeClasses.background} border rounded-xl p-4 mb-8`}>
      <div className="flex flex-wrap justify-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => isSignedIn && setActiveTab(item.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === item.id
                  ? `${themeClasses.activeButton} shadow-lg`
                  : themeClasses.inactiveButton
              }`}
            >
              <Icon size={18} />
              <span className="hidden sm:inline">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};