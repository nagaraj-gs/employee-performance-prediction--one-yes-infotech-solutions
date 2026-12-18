import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClerkLoginPage } from './components/ClerkLoginPage';
import { LocalDemoLogin } from './components/LocalDemoLogin';
import { Navigation } from './components/Navigation';
import { EmployeeManagement } from './components/EmployeeManagement';
import { EnhancedPredictions } from './components/EnhancedPredictions';
import { Settings } from './components/Settings';
import { EnhancedPaymentIntegration } from './components/EnhancedPaymentIntegration';
import { NotificationCenter } from './components/NotificationCenter';
import { ChatWidget } from './components/ChatWidget';
import { useTheme } from './contexts/ThemeContext';
import { useDashboardAuth } from './contexts/AuthContext';
import { Brain, Sparkles, User, LogOut, Crown } from 'lucide-react';

function App() {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('employees');
  const { user, isLoaded, isSignedIn, isDemoMode, signIn, signOut } = useDashboardAuth();

  const themeClasses = {
    background: isDarkMode 
      ? 'bg-slate-900' 
      : 'bg-gray-50',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600'
  };

  const handleLogout = () => {
    void signOut();
    setActiveTab('employees');
  };

  const renderActiveComponent = () => {
    const components = {
      employees: <EmployeeManagement />,
      predictions: <EnhancedPredictions />,
      payments: <EnhancedPaymentIntegration />,
      settings: <Settings />
    };

    return components[activeTab as keyof typeof components] || <EmployeeManagement />;
  };

  if (!isLoaded) {
    return (
      <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center`}>
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="mb-4"
          >
            <Brain size={48} className="text-blue-400 mx-auto" />
          </motion.div>
          <p className={`${themeClasses.text} text-lg`}>Loading Employee Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return isDemoMode
      ? <LocalDemoLogin onSignIn={signIn} />
      : <ClerkLoginPage />;
  }

  return (
    <div className={`min-h-screen ${themeClasses.background} transition-colors duration-300`}>
          {/* Professional subtle pattern overlay */}
          <div className="fixed inset-0 pointer-events-none">
            <div className={`absolute inset-0 ${isDarkMode ? 'bg-slate-800/20' : 'bg-white/40'}`} 
                 style={{
                   backgroundImage: `radial-gradient(circle at 1px 1px, ${isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'} 1px, transparent 0)`,
                   backgroundSize: '20px 20px'
                 }}>
            </div>
          </div>

          <div className="relative z-10 container mx-auto px-4 py-8">
            {/* Header */}
            <motion.header 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="mr-3"
                  >
                    <Brain size={40} className="text-blue-400" />
                  </motion.div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
                      Employee Dashboard
                    </h1>
                    <p className={`${themeClasses.textSecondary} text-sm mt-1`}>
                      {isDemoMode
                        ? 'Local demo mode · browser-only authentication'
                        : 'Advanced Employee Management with ML Analytics'}
                    </p>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="ml-3"
                  >
                    <Sparkles size={32} className="text-yellow-400" />
                  </motion.div>
                </div>
                
                {/* User Profile Section */}
                <div className="flex items-center space-x-3">
                  <NotificationCenter />
                  
                  {user && (
                    <div className="flex items-center space-x-3">
                      <div className={`flex items-center space-x-3 ${isDarkMode ? 'bg-white/10 backdrop-blur-sm border-white/20' : 'bg-white/80 backdrop-blur-sm border-gray-200'} border rounded-lg px-4 py-2`}>
                        {user.imageUrl ? (
                          <img 
                            src={user.imageUrl} 
                            alt={user.fullName || user.firstName || 'User'}
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <User size={20} className="text-blue-400" />
                        )}
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className={`${themeClasses.text} font-medium text-sm`}>
                              {user.fullName || user.firstName || 'User'}
                            </p>
                            <Crown size={14} className="text-yellow-500" />
                          </div>
                          <div className="flex items-center space-x-2">
                            <p className={`${themeClasses.textSecondary} text-xs`}>
                              {user.primaryEmailAddress?.emailAddress}
                            </p>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">
                              Active
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleLogout}
                        className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'} transition-colors`}
                        title="Logout"
                      >
                        <LogOut size={18} className={themeClasses.textSecondary} />
                      </motion.button>
                    </div>
                  )}
                </div>
              </div>
            </motion.header>

            {/* Navigation */}
            <Navigation activeTab={activeTab} setActiveTab={setActiveTab} isSignedIn={true} />

            {/* Main Content */}
            <AnimatePresence mode="wait">
              <motion.main
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderActiveComponent()}
              </motion.main>
            </AnimatePresence>
          </div>

          {/* Chat Widget */}
          <ChatWidget />
    </div>
  );
}

export default App;