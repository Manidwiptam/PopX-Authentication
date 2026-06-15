import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  getProfile as getProfileRequest,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const user = await getProfileRequest();
        setCurrentUser(user);
      } catch {
        setCurrentUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (credentials) => {
    const { user } = await loginRequest(credentials);
    setCurrentUser(user);
    return user;
  };

  const register = async (payload) => {
    const { user } = await registerRequest(payload);
    setCurrentUser(user);
    return user;
  };

  const getProfile = async () => {
    const user = await getProfileRequest();
    setCurrentUser(user);
    return user;
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } catch {
      // Clear local session state even if the network request fails.
    }

    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isLoading,
      login,
      logout,
      register,
      getProfile
    }),
    [currentUser, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
