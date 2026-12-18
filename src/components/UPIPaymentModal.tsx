import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Smartphone, QrCode, Copy, Check } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import toast from 'react-hot-toast';

interface UPIPaymentModalProps {
  isVisible: boolean;
  onClose: () => void;
  amount: number;
  description: string;
  onPaymentSuccess?: (transactionId: string) => void;
}

interface UPIApp {
  name: string;
  id: string;
  icon: string;
  color: string;
}

const upiApps: UPIApp[] = [
  { name: 'Google Pay', id: 'googlepay', icon: '💳', color: '#4285F4' },
  { name: 'PhonePe', id: 'phonepe', icon: '📱', color: '#5F259F' },
  { name: 'Paytm', id: 'paytm', icon: '💰', color: '#00BAF2' },
  { name: 'BHIM', id: 'bhim', icon: '🏦', color: '#FF6B35' },
  { name: 'Amazon Pay', id: 'amazonpay', icon: '🛒', color: '#FF9900' },
  { name: 'WhatsApp Pay', id: 'whatsapp', icon: '💬', color: '#25D366' }
];

export const UPIPaymentModal: React.FC<UPIPaymentModalProps> = ({
  isVisible,
  onClose,
  amount,
  description,
  onPaymentSuccess
}) => {
  const { isDarkMode } = useTheme();
  const [selectedMethod, setSelectedMethod] = useState<'qr' | 'upi' | 'manual'>('qr');
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  // Demo UPI ID - replace with your actual UPI ID
  const merchantUpiId = 'merchant@paytm';
  
  // Generate UPI payment URL
  const generateUPIUrl = (app: string) => {
    const params = new URLSearchParams({
      pa: merchantUpiId,
      pn: 'ML Analytics Hub',
      am: amount.toString(),
      cu: 'INR',
      tn: description
    });
    
    const baseUrls: { [key: string]: string } = {
      googlepay: 'tez://upi/pay',
      phonepe: 'phonepe://pay',
      paytm: 'paytmmp://pay',
      bhim: 'bhim://pay',
      amazonpay: 'amazonpay://pay',
      whatsapp: 'whatsapp://pay'
    };
    
    return `${baseUrls[app] || 'upi://pay'}?${params.toString()}`;
  };

  const themeClasses = {
    background: isDarkMode ? 'bg-slate-900/95 backdrop-blur-sm border-white/20' : 'bg-white/95 backdrop-blur-sm border-gray-200',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    input: isDarkMode ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600',
    card: isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-gray-50 border-gray-200'
  };

  const handleUPIAppClick = (app: UPIApp) => {
    const upiUrl = generateUPIUrl(app.id);
    window.open(upiUrl, '_blank');
    
    // Simulate payment processing
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const transactionId = `TXN${Date.now()}`;
      onPaymentSuccess?.(transactionId);
      toast.success('Payment initiated successfully!');
      onClose();
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleManualUPIPayment = () => {
    if (!upiId.trim()) {
      toast.error('Please enter a valid UPI ID');
      return;
    }
    
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      const transactionId = `TXN${Date.now()}`;
      onPaymentSuccess?.(transactionId);
      toast.success('Payment completed successfully!');
      onClose();
    }, 2000);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className={`${themeClasses.background} border rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className={`text-2xl font-bold ${themeClasses.text}`}>UPI Payment</h2>
              <p className={`${themeClasses.textSecondary} text-sm`}>Pay securely with UPI</p>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg ${themeClasses.textSecondary} hover:bg-gray-500/20 transition-colors`}
            >
              <X size={20} />
            </button>
          </div>

          {/* Payment Details */}
          <div className={`${themeClasses.card} border rounded-lg p-4 mb-6`}>
            <div className="flex justify-between items-center mb-2">
              <span className={themeClasses.textSecondary}>Amount:</span>
              <span className={`${themeClasses.text} text-xl font-bold`}>₹{amount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className={themeClasses.textSecondary}>Description:</span>
              <span className={themeClasses.text}>{description}</span>
            </div>
          </div>

          {/* Payment Method Tabs */}
          <div className="flex space-x-2 mb-6">
            {([
              { id: 'qr', label: 'QR Code', icon: QrCode },
              { id: 'upi', label: 'UPI Apps', icon: Smartphone },
              { id: 'manual', label: 'Manual', icon: CreditCard }
            ] as const).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSelectedMethod(id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg font-medium transition-all ${
                  selectedMethod === id
                    ? 'bg-blue-500 text-white'
                    : `${themeClasses.textSecondary} hover:bg-blue-500/20`
                }`}
              >
                <Icon size={16} />
                <span className="text-sm">{label}</span>
              </button>
            ))}
          </div>

          {/* Payment Content */}
          <div className="mb-6">
            {selectedMethod === 'qr' && (
              <div className="text-center">
                <div className={`${themeClasses.card} border rounded-lg p-6 mb-4`}>
                  <div className="w-48 h-48 mx-auto bg-white rounded-lg flex items-center justify-center mb-4">
                    <div className="text-6xl">📱</div>
                  </div>
                  <p className={`${themeClasses.textSecondary} text-sm`}>
                    Scan this QR code with any UPI app
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={merchantUpiId}
                    readOnly
                    className={`flex-1 px-3 py-2 ${themeClasses.input} border rounded-lg text-sm`}
                  />
                  <button
                    onClick={() => copyToClipboard(merchantUpiId)}
                    className={`p-2 ${themeClasses.button} text-white rounded-lg`}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            )}

            {selectedMethod === 'upi' && (
              <div className="grid grid-cols-2 gap-3">
                {upiApps.map((app) => (
                  <motion.button
                    key={app.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleUPIAppClick(app)}
                    disabled={isProcessing}
                    className={`${themeClasses.card} border rounded-lg p-4 flex flex-col items-center space-y-2 hover:shadow-lg transition-all ${
                      isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    style={{ borderColor: app.color + '40' }}
                  >
                    <div className="text-2xl">{app.icon}</div>
                    <span className={`${themeClasses.text} text-sm font-medium`}>{app.name}</span>
                  </motion.button>
                ))}
              </div>
            )}

            {selectedMethod === 'manual' && (
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                    Enter UPI ID
                  </label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className={`w-full px-3 py-2 ${themeClasses.input} border rounded-lg focus:outline-none focus:border-blue-500`}
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleManualUPIPayment}
                  disabled={isProcessing}
                  className={`w-full ${themeClasses.button} text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isProcessing ? 'Processing...' : `Pay ₹${amount}`}
                </motion.button>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className={`${themeClasses.card} border border-green-500/30 rounded-lg p-3`}>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p className={`${themeClasses.textSecondary} text-xs`}>
                🔒 Secure payment powered by UPI. Your payment information is encrypted and protected.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};