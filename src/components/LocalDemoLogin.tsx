import React from 'react';
import { Brain, ShieldCheck } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LocalDemoLoginProps {
  onSignIn: () => void;
}

export const LocalDemoLogin: React.FC<LocalDemoLoginProps> = ({ onSignIn }) => {
  const { isDarkMode } = useTheme();
  const textClass = isDarkMode ? 'text-white' : 'text-gray-900';
  const secondaryTextClass = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const cardClass = isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200';

  return (
    <main className={`min-h-screen ${isDarkMode ? 'bg-slate-900' : 'bg-gray-50'} flex items-center justify-center p-4`}>
      <section className={`${cardClass} border rounded-2xl shadow-xl max-w-md w-full p-8 text-center`}>
        <Brain size={42} className="text-blue-500 mx-auto mb-4" />
        <h1 className={`text-2xl font-bold ${textClass}`}>Employee Dashboard</h1>
        <p className={`${secondaryTextClass} mt-3`}>
          Clerk is not configured. Continue in local demo mode to try the dashboard.
        </p>
        <button
          type="button"
          onClick={onSignIn}
          className="mt-6 w-full rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-3"
        >
          Continue to local demo
        </button>
        <p className={`${secondaryTextClass} mt-4 flex items-center justify-center gap-2 text-xs`}>
          <ShieldCheck size={14} />
          Demo mode has no authentication; configure Clerk before deployment.
        </p>
      </section>
    </main>
  );
};
