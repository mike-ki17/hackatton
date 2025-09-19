import React, { createContext, useContext } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { 
    user: auth0User, 
    isAuthenticated, 
    isLoading, 
    loginWithRedirect, 
    logout: auth0Logout 
  } = useAuth0();

  // Transform Auth0 user to our User type
  const user: User | null = auth0User && isAuthenticated ? {
    id: auth0User.sub || '',
    email: auth0User.email || '',
    full_name: auth0User.name || auth0User.email?.split('@')[0] || '',
    role: auth0User['https://dev-jdy12gnn584dh6x1.us.auth0.com/roles']?.[0] || 'user', // Adjust this based on your Auth0 app metadata
    created_at: auth0User.created_at || new Date().toISOString(),
    updated_at: auth0User.updated_at || new Date().toISOString(),
  } : null;

  const login = async (email: string, _password: string) => {
    // Auth0 handles login through redirect, so we just trigger the redirect
    await loginWithRedirect({
      authorizationParams: {
        login_hint: email,
      },
    });
  };

  const register = async (email: string, _password: string, _fullName: string, _role: 'admin' | 'user' = 'user') => {
    // Auth0 handles registration through redirect
    await loginWithRedirect({
      authorizationParams: {
        screen_hint: 'signup',
        login_hint: email,
      },
    });
  };

  const logout = () => {
    auth0Logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  };

  const value: AuthContextType = {
    user: user,
    login,
    register,
    logout,
    loading: isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};