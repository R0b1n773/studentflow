'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  const verifyToken = useCallback(async (tokenToVerify: string) => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${tokenToVerify}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        // Token invalid, clear it
        localStorage.removeItem('authToken');
        setToken(null);
      }
    } catch (error) {
      console.error('Token verification failed:', error);
      localStorage.removeItem('authToken');
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Load token from localStorage on mount
    const savedToken = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    if (savedToken) {
      setToken(savedToken);
      // Verify token by fetching user data
      verifyToken(savedToken);
    } else {
      setLoading(false);
    }
  }, [verifyToken]);

  const register = useCallback(
    async (email: string, password: string, name: string) => {
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password, name }),
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('authToken', data.token);
          setToken(data.token);
          setUser(data.user);
          router.push('/dashboard');
          return { success: true };
        } else {
          const error = await response.json();
          return { success: false, error: error.error };
        }
      } catch (error) {
        console.error('Registration failed:', error);
        return { success: false, error: 'Registration failed' };
      }
    },
    [router]
  );

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('authToken', data.token);
          setToken(data.token);
          setUser(data.user);
          router.push('/dashboard');
          return { success: true };
        } else {
          const error = await response.json();
          return { success: false, error: error.error };
        }
      } catch (error) {
        console.error('Login failed:', error);
        return { success: false, error: 'Login failed' };
      }
    },
    [router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem('authToken');
    setToken(null);
    setUser(null);
    router.push('/');
  }, [router]);

  return {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    register,
    login,
    logout,
  };
}

