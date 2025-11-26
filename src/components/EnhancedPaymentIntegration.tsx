import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '@clerk/clerk-react';
import { CreditCard, Smartphone, DollarSign, CheckCircle, Crown, Zap, Users, Shield } from 'lucide-react';
import { UPIPaymentModal } from './UPIPaymentModal';
import { useTheme } from '../contexts/ThemeContext';
import toast from 'react-hot-toast';

interface PaymentPlan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
  recommended?: boolean;
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  color: string;
  description: string;
}

const paymentPlans: PaymentPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 999,
    originalPrice: 1499,
    features: [
      'Up to 5 ML Models',
      'Basic Analytics Dashboard',
      'Email Support',
      '10GB Storage',
      'Standard API Access',
      'Basic Reporting'
    ],
    icon: Users,
    color: '#3B82F6',
    description: 'Perfect for small teams getting started with ML analytics'
  },
  {
    id: 'pro',
    name: 'Pro Plan',
    price: 2999,
    originalPrice: 4499,
    features: [
      'Unlimited ML Models',
      'Advanced Analytics & Insights',
      'Priority Support (24/7)',
      '100GB Storage',
      'Custom Integrations',
      'Advanced Reporting',
      'Team Collaboration Tools',
      'API Rate Limit: 10,000/hour'
    ],
    popular: true,
    recommended: true,
    icon: Zap,
    color: '#10B981',
    description: 'Most popular choice for growing businesses and teams'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 9999,
    originalPrice: 14999,
    features: [
      'Everything in Pro',
      'Dedicated Account Manager',
      'Custom ML Model Development',
      'Unlimited Storage',
      'SLA Guarantee (99.9%)',
      'White-label Solutions',
      'Advanced Security Features',
      'Custom Deployment Options',
      'Unlimited API Access'
    ],
    icon: Crown,
    color: '#8B5CF6',
    description: 'Complete solution for large enterprises with custom needs'
  }
];

const paymentMethods = [
  {
    name: 'UPI Payment',
    description: 'Google Pay, PhonePe, Paytm, BHIM',
    icon: '💳',
    popular: true
  },
  {
    name: 'QR Code',
    description: 'Scan & Pay with any UPI app',
    icon: '📱',
    popular: false
  },
  {
    name: 'Bank Transfer',
    description: 'Direct bank account transfer',
    icon: '🏦',
    popular: false
  }
];

export const EnhancedPaymentIntegration: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { user, isLoaded } = useUser();
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlan | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [userSubscription, setUserSubscription] = useState<{
    plan: string;
    status: 'active' | 'inactive' | 'trial';
    transactionId?: string;
  }>({ plan: 'trial', status: 'trial' });

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border-slate-700' : 'bg-white border-gray-200 shadow-sm',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    card: isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-gray-50 border-gray-200',
    button: isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
  };

  const handlePayment = (plan: PaymentPlan) => {
    if (!isLoaded || !user) {
      toast.error('Please login to continue with payment');
      return;
    }
    
    setSelectedPlan(plan);
    setShowUPIModal(true);
  };

  const handlePaymentSuccess = (transactionId: string) => {
    if (selectedPlan) {
      setUserSubscription({
        plan: selectedPlan.id,
        status: 'active',
        transactionId
      });
      toast.success(`Welcome to ${selectedPlan.name}! Your subscription is now active.`);
    }
  };

  const getDiscountedPrice = (plan: PaymentPlan) => {
    if (billingCycle === 'yearly') {
      return Math.floor(plan.price * 10); // 10 months price for yearly
    }
    return plan.price;
  };

  const getSavings = (plan: PaymentPlan) => {
    if (billingCycle === 'yearly') {
      return plan.price * 2; // 2 months free
    }
    return 0;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className={`text-4xl font-bold ${themeClasses.text} mb-4`}>
            Choose Your Perfect Plan
          </h2>
          <p className={`${themeClasses.textSecondary} text-xl max-w-2xl mx-auto`}>
            Unlock the full potential of ML Analytics Hub with our comprehensive plans designed for every business size
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center mb-8"
        >
          <div className={`${themeClasses.background} border rounded-xl p-2 flex items-center space-x-2`}>
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : `${themeClasses.textSecondary} hover:text-blue-500`
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 relative ${
                billingCycle === 'yearly'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : `${themeClasses.textSecondary} hover:text-blue-500`
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Payment Methods Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <h3 className={`text-xl font-semibold ${themeClasses.text} mb-4 flex items-center space-x-2`}>
          <Shield className="text-green-500" size={24} />
          <span>Secure Payment Methods</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`${themeClasses.card} border rounded-lg p-4 text-center relative ${
                method.popular ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              {method.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-3xl mb-2">{method.icon}</div>
              <h4 className={`${themeClasses.text} font-medium mb-1`}>{method.name}</h4>
              <p className={`${themeClasses.textSecondary} text-sm`}>{method.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <Shield size={16} className="text-green-500" />
            <span className={themeClasses.textSecondary}>256-bit SSL Encryption</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-500" />
            <span className={themeClasses.textSecondary}>PCI DSS Compliant</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield size={16} className="text-green-500" />
            <span className={themeClasses.textSecondary}>Bank-grade Security</span>
          </div>
        </div>
      </motion.div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {paymentPlans.map((plan, index) => {
          const Icon = plan.icon;
          const discountedPrice = getDiscountedPrice(plan);
          const savings = getSavings(plan);
          
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`${themeClasses.background} border rounded-2xl p-8 relative ${
                plan.popular ? 'ring-2 ring-blue-500 shadow-2xl' : 'shadow-lg'
              } ${plan.recommended ? 'transform scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {plan.recommended && (
                <div className="absolute -top-4 right-4">
                  <span className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Recommended
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="flex items-center justify-center mb-4">
                  <div 
                    className="p-4 rounded-2xl"
                    style={{ backgroundColor: `${plan.color}20` }}
                  >
                    <Icon size={32} style={{ color: plan.color }} />
                  </div>
                </div>
                
                <h3 className={`text-2xl font-bold ${themeClasses.text} mb-2`}>
                  {plan.name}
                </h3>
                
                <p className={`${themeClasses.textSecondary} text-sm mb-4`}>
                  {plan.description}
                </p>
                
                <div className="flex items-center justify-center space-x-2 mb-2">
                  {plan.originalPrice && (
                    <span className={`text-lg ${themeClasses.textSecondary} line-through`}>
                      ₹{plan.originalPrice}
                    </span>
                  )}
                  <span className={`text-4xl font-bold ${themeClasses.text}`}>
                    ₹{discountedPrice}
                  </span>
                  <span className={`${themeClasses.textSecondary} text-sm`}>
                    /{billingCycle === 'yearly' ? 'year' : 'month'}
                  </span>
                </div>
                
                {savings > 0 && (
                  <div className="text-green-500 text-sm font-medium">
                    Save ₹{savings} per year!
                  </div>
                )}
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className={`${themeClasses.textSecondary} text-sm`}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePayment(plan)}
                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg'
                    : plan.recommended
                    ? 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white shadow-lg'
                    : `${isDarkMode ? 'bg-slate-700 hover:bg-slate-600 border border-slate-600' : 'bg-gray-200 hover:bg-gray-300 border border-gray-300'} ${themeClasses.text}`
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <CreditCard size={18} />
                  <span>
                    {userSubscription.plan === plan.id ? 'Current Plan' : 'Choose Plan'}
                  </span>
                </div>
              </motion.button>

              {userSubscription.plan === plan.id && (
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center space-x-1 text-green-500 text-sm font-medium">
                    <CheckCircle size={14} />
                    <span>Active Subscription</span>
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Features Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className={`${themeClasses.background} border rounded-xl p-6`}
      >
        <h3 className={`text-2xl font-semibold ${themeClasses.text} mb-6 text-center`}>
          Why Choose ML Analytics Hub?
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Shield,
              title: 'Enterprise Security',
              description: 'Bank-grade security with OAuth 2.0 and end-to-end encryption'
            },
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Real-time processing with sub-second response times'
            },
            {
              icon: Users,
              title: 'Team Collaboration',
              description: 'Seamless team management and collaboration tools'
            },
            {
              icon: CreditCard,
              title: 'Flexible Billing',
              description: 'Monthly or yearly billing with no hidden fees'
            }
          ].map((feature, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <feature.icon size={24} className="text-blue-400" />
                </div>
              </div>
              <h4 className={`${themeClasses.text} font-semibold mb-2`}>{feature.title}</h4>
              <p className={`${themeClasses.textSecondary} text-sm`}>{feature.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* UPI Payment Modal */}
      {selectedPlan && (
        <UPIPaymentModal
          isVisible={showUPIModal}
          onClose={() => {
            setShowUPIModal(false);
            setSelectedPlan(null);
          }}
          amount={getDiscountedPrice(selectedPlan)}
          description={`${selectedPlan.name} - ML Analytics Hub (${billingCycle})`}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};