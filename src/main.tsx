import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import App from './App.tsx';
import { ThemeProvider } from './contexts/ThemeContext.tsx';
import { Toaster } from 'react-hot-toast';
import './index.css';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!clerkPubKey) {
  throw new Error("Missing Publishable Key")
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider 
      publishableKey={clerkPubKey}
      appearance={{
        baseTheme: undefined,
        variables: {
          colorPrimary: '#3B82F6',
          colorBackground: '#1E293B',
          colorText: '#FFFFFF',
          colorTextSecondary: '#9CA3AF',
          colorInputBackground: '#334155',
          colorInputText: '#FFFFFF',
          borderRadius: '12px'
        },
        elements: {
          formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
          socialButtonsBlockButton: 'border-slate-600 hover:bg-slate-700/50 text-white',
          formFieldInput: 'bg-slate-800 border-slate-600 text-white',
          footerActionLink: 'text-blue-500 hover:text-blue-600'
        }
      }}
    >
      <ThemeProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1F2937',
              color: '#F9FAFB',
              border: '1px solid #374151',
            },
          }}
        />
      </ThemeProvider>
    </ClerkProvider>
  </StrictMode>
);