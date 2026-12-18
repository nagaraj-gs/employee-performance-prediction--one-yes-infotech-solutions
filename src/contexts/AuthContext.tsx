import React, { createContext, useContext, useState } from 'react';
import { useClerk, useUser } from '@clerk/clerk-react';

export interface DashboardUser {
  fullName: string | null;
  firstName: string | null;
  imageUrl: string;
  primaryEmailAddress: { emailAddress: string } | null;
}

interface AuthContextValue {
  user: DashboardUser | null;
  isLoaded: boolean;
  isSignedIn: boolean;
  isDemoMode: boolean;
  signIn: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const ClerkAuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { user, isLoaded, isSignedIn } = useUser();
  const { signOut } = useClerk();

  const dashboardUser: DashboardUser | null = user
    ? {
        fullName: user.fullName,
        firstName: user.firstName,
        imageUrl: user.imageUrl,
        primaryEmailAddress: user.primaryEmailAddress
          ? { emailAddress: user.primaryEmailAddress.emailAddress }
          : null,
      }
    : null;

  return (
    <AuthContext.Provider
      value={{
        user: dashboardUser,
        isLoaded,
        isSignedIn: Boolean(isSignedIn),
        isDemoMode: false,
        signIn: () => undefined,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const LocalDemoAuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [isSignedIn, setIsSignedIn] = useState(true);
  const signOut = async () => setIsSignedIn(false);

  return (
    <AuthContext.Provider
      value={{
        user: isSignedIn
          ? {
              fullName: 'Local Demo User',
              firstName: 'Demo User',
              imageUrl: '',
              primaryEmailAddress: { emailAddress: 'local-demo@localhost' },
            }
          : null,
        isLoaded: true,
        isSignedIn,
        isDemoMode: true,
        signIn: () => setIsSignedIn(true),
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useDashboardAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useDashboardAuth must be used within an authentication provider.');
  }
  return context;
}
