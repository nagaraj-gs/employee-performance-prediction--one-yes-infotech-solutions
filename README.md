# Employee Dashboard - Powered by Clerk

A comprehensive Employee Management Dashboard with Clerk authentication, Google OAuth integration, UPI payment system, and advanced ML analytics.

## 🚀 Features

### Authentication
- **Clerk Authentication** with Google OAuth 2.0
- **Secure JWT token handling**
- **Multi-factor authentication support**
- **Social login providers**
- **Automatic session management**

### Employee Management
- **Complete Employee CRUD operations**
- **Performance tracking and analytics**
- **Department-wise organization**
- **Advanced search and filtering**
- **Real-time updates**

### Payment System
- **UPI Payment Integration** with major apps:
  - Google Pay
  - PhonePe
  - Paytm
  - BHIM
  - Amazon Pay
  - WhatsApp Pay
- **QR Code payments**
- **Secure payment processing**
- **Subscription management**

### Analytics & Reporting
- **Real-time Performance Dashboards**
- **ML-powered Predictions**
- **Employee Feedback System**
- **Comprehensive Reporting**
- **Interactive Charts and Visualizations**

## 🔧 Setup Instructions

### 1. Clerk Authentication Setup

1. **Create a Clerk Account**: https://clerk.com/
2. **Create a new application** in Clerk Dashboard
3. **Configure OAuth providers**:
   - Go to "User & Authentication" > "Social Connections"
   - Enable Google OAuth
   - Add your Google OAuth credentials
4. **Get your API keys**:
   - Copy the Publishable Key
   - Copy the Secret Key

### 2. Environment Configuration

The environment variables are already configured in `.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_cmlnaHQtc2F3Zmx5LTQ4LmNsZXJrLmFjY291bnRzLmRldiQ
CLERK_SECRET_KEY=sk_test_EC•••••y5W
```

### 3. Google OAuth Setup in Clerk

1. **Go to Clerk Dashboard** > Your App > "User & Authentication" > "Social Connections"
2. **Enable Google** provider
3. **Configure Google OAuth**:
   - Add your Google Client ID and Secret
   - Set authorized redirect URIs
4. **Test the integration**

### 4. UPI Payment Configuration

Update the UPI merchant details in the environment:

```env
VITE_UPI_MERCHANT_ID=your-upi-id@bank
VITE_UPI_MERCHANT_NAME=Employee Dashboard
```

## 🔒 Security Features

- **Clerk's enterprise-grade security**
- **OAuth 2.0 compliance**
- **JWT token validation**
- **Session management**
- **HTTPS enforcement**
- **XSS protection**

## 📱 Key Components

### Employee Management
- Add, edit, delete employees
- Performance tracking
- Department organization
- Search and filter capabilities

### Feedback System
- Employee performance feedback
- Rating system
- Comment management
- Analytics dashboard

### Payment Integration
- Multiple subscription plans
- UPI payment gateway
- Secure transaction processing
- Payment history

### Analytics Dashboard
- Real-time metrics
- ML predictions
- Performance trends
- Interactive charts

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📋 Important Notes

### Clerk Authentication
- Supports Google OAuth out of the box
- Automatic session management
- Secure token handling
- Multi-factor authentication ready

### Employee Data
- All employee data is stored locally
- Real-time updates across components
- Performance metrics tracking
- Comprehensive reporting

### Payment Processing
- UPI integration for Indian market
- Secure payment URLs
- Transaction verification
- Subscription management

## 🔧 Troubleshooting

### Clerk Auth Issues
- Verify Clerk keys are correctly set
- Check Google OAuth configuration
- Ensure proper redirect URLs

### Payment Issues
- Verify UPI ID format
- Test with different UPI apps
- Check merchant configuration

## 📞 Support

For technical support:
- Check Clerk documentation
- Verify environment variables
- Test with different browsers
- Check console for error messages