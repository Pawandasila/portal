'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState, LoginData, SignupData } from '@/types';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface AuthContextType extends AuthState {
  login: (data: LoginData) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

// Helper function to set cookie
const setCookie = (name: string, value: string, days: number = 7) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=strict`;
};

// Helper function to remove cookie
const removeCookie = (name: string) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem('dashboard_user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          // Set cookie for middleware
          setCookie('dashboard_user', storedUser);
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        localStorage.removeItem('dashboard_user');
        removeCookie('dashboard_user');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (data: LoginData): Promise<void> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo login logic - in real app, this would be an API call
      let userData: User | null = null;
      
      if (data.email === 'demo@example.com' && data.password === 'password123') {
        userData = {
          id: '1',
          email: data.email,
          name: 'Demo Admin',
          role: 'admin',
          avatar: '',
          bio: 'Demo admin account for testing the dashboard',
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date(),
        };
      } else if (data.email === 'teacher@example.com' && data.password === 'password123') {
        userData = {
          id: '2',
          email: data.email,
          name: 'Teacher Demo',
          role: 'teacher',
          avatar: '',
          bio: 'Demo teacher account',
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date(),
        };
      } else if (data.email === 'student@example.com' && data.password === 'password123') {
        userData = {
          id: '3',
          email: data.email,
          name: 'Student Demo',
          role: 'student',
          avatar: '',
          bio: 'Demo student account',
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date(),
        };
      } else {
        throw new Error('Invalid credentials');
      }
      
      if (userData) {
        const userJson = JSON.stringify(userData);
        setUser(userData);
        localStorage.setItem('dashboard_user', userJson);
        setCookie('dashboard_user', userJson);
        toast.success('Login successful!');
        router.push('/dashboard');
      }
    } catch (error) {
      toast.error('Invalid email or password');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: SignupData): Promise<void> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo signup logic - in real app, this would be an API call
      const userData: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: data.email,
        name: data.name,
        role: data.role,
        avatar: '',
        bio: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      const userJson = JSON.stringify(userData);
      setUser(userData);
      localStorage.setItem('dashboard_user', userJson);
      setCookie('dashboard_user', userJson);
      toast.success('Account created successfully!');
      router.push('/dashboard');
    } catch (error) {
      toast.error('Failed to create account');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dashboard_user');
    removeCookie('dashboard_user');
    toast.success('Logged out successfully');
    router.push('/auth/login');
  };

  const updateUser = async (data: Partial<User>): Promise<void> => {
    if (!user) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedUser = { ...user, ...data, updatedAt: new Date() };
      const userJson = JSON.stringify(updatedUser);
      setUser(updatedUser);
      localStorage.setItem('dashboard_user', userJson);
      setCookie('dashboard_user', userJson);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
