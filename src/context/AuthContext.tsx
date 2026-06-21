import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { currentUser } from '@/data/mockData';
import { login as apiLogin, register as apiRegister, forgotPassword as apiForgot } from '@/services/mockApi';
import { User } from '@/types';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('cybershield_user');
    const storedToken = localStorage.getItem('cybershield_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      login: async (email, password) => {
        const result = await apiLogin(email, password);
        setUser(result.user);
        setToken(result.token);
      },
      register: async (name, email, password) => {
        const result = await apiRegister(name, email, password);
        setUser(result.user);
        setToken(result.token);
      },
      forgotPassword: async (email) => {
        await apiForgot(email);
      },
      logout: () => {
        localStorage.removeItem('cybershield_user');
        localStorage.removeItem('cybershield_token');
        setUser(null);
        setToken(null);
      },
    }),
    [token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function useDemoUser() {
  return currentUser;
}
