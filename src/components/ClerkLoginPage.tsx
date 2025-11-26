import React from 'react';
import { motion } from 'framer-motion';
import { SignIn } from '@clerk/clerk-react';
import { Brain, Sparkles, Shield, Zap, Users, BarChart3, Building2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const ClerkLoginPage: React.FC = () => {
  const { isDarkMode } = useTheme();

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-900' : 'bg-gray-50',
    cardBg: isDarkMode ? 'bg-slate-900/80 backdrop-blur-xl border-white/20' : 'bg-white/80 backdrop-blur-xl border-gray-200',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600'
  };

  const features = [
    {
      icon: Building2,
      title: 'Employee Management',
      description: 'Comprehensive employee data management with performance tracking and analytics'
    },
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'Enterprise-grade security with Google OAuth 2.0 and multi-factor authentication'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Real-time dashboards with ML-powered insights and predictive analytics'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamless team management with feedback systems and performance reviews'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Lightning-fast data processing with instant updates and notifications'
    }
  ];

  return (
    <div className={`min-h-screen ${themeClasses.background} flex relative overflow-hidden`}>
      {/* Professional background pattern */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute inset-0 ${isDarkMode ? 'bg-slate-800/10' : 'bg-white/30'}`} 
             style={{
               backgroundImage: `linear-gradient(45deg, ${isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} 25%, transparent 25%), 
                                linear-gradient(-45deg, ${isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} 25%, transparent 25%), 
                                linear-gradient(45deg, transparent 75%, ${isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} 75%), 
                                linear-gradient(-45deg, transparent 75%, ${isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} 75%)`,
               backgroundSize: '20px 20px',
               backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
             }}>
        </div>
      </div>

      {/* Left Side - Features */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-center p-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="mr-4"
            >
              <Brain size={48} className="text-blue-400" />
            </motion.div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
                Employee Dashboard
              </h1>
              <p className={`${themeClasses.textSecondary} text-lg mt-2`}>
                Advanced Employee Management System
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

          <div className="space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className={`${themeClasses.cardBg} border rounded-xl p-6`}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <feature.icon size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold ${themeClasses.text} mb-2`}>
                      {feature.title}
                    </h3>
                    <p className={themeClasses.textSecondary}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Side - Clerk Sign In */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 lg:hidden"
          >
            <div className="flex items-center justify-center mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="mr-3"
              >
                <Brain size={40} className="text-blue-400" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles size={32} className="text-yellow-400" />
              </motion.div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent mb-2">
              Employee Dashboard
            </h1>
            <p className={`${themeClasses.textSecondary}`}>
              Advanced Employee Management System
            </p>
          </motion.div>

          {/* Clerk Sign In Component */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center"
          >
            <SignIn 
              appearance={{
                elements: {
                  rootBox: "mx-auto",
                  card: `${themeClasses.cardBg} border shadow-2xl`,
                  headerTitle: `${themeClasses.text}`,
                  headerSubtitle: `${themeClasses.textSecondary}`,
                  socialButtonsBlockButton: `${isDarkMode ? 'border-slate-600 hover:bg-slate-700/50 text-white' : 'border-gray-300 hover:bg-gray-50 text-gray-900'}`,
                  formFieldInput: `${isDarkMode ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`,
                  formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
                  footerActionLink: "text-blue-500 hover:text-blue-600"
                },
                variables: {
                  colorPrimary: '#3B82F6',
                  colorBackground: isDarkMode ? '#1E293B' : '#FFFFFF',
                  colorText: isDarkMode ? '#FFFFFF' : '#1F2937',
                  colorTextSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
                  colorInputBackground: isDarkMode ? '#334155' : '#FFFFFF',
                  colorInputText: isDarkMode ? '#FFFFFF' : '#1F2937',
                  borderRadius: '12px'
                }
              }}
              redirectUrl="/dashboard"
              signUpUrl="/sign-up"
            />
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            <p className={`${themeClasses.textSecondary} text-sm`}>
              Secure login powered by Clerk with Google Authentication
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <Shield size={16} className="text-green-500" />
                <span className={`${themeClasses.textSecondary} text-xs`}>SSL Encrypted</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users size={16} className="text-blue-500" />
                <span className={`${themeClasses.textSecondary} text-xs`}>OAuth 2.0</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};