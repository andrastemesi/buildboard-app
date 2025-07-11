import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister } from '../api/auth';
import authStorage from '../utils/authStorage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuthState = async () => {
    const storedToken = await authStorage.getToken();
    if (storedToken) {
      setToken(storedToken);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      // You might want to fetch user data here as well
    }
    setLoading(false);
  };

  useEffect(() => {
    checkAuthState();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await apiLogin(email, password);
      const { access_token } = response.data;
      setToken(access_token);
      await authStorage.storeToken(access_token);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        throw new Error('Invalid email or password.');
      }
      if (error.response && error.response.status === 400) {
        throw new Error(error.response.data.message.join('\n'));
      }
      throw new Error('An unexpected error occurred.');
    }
  };

  const register = async (email, password) => {
    try {
      await apiRegister(email, password);
    } catch (error) {
      if (error.response && error.response.status === 409) {
        throw new Error('An account with this email already exists.');
      }
      if (error.response && error.response.status === 400) {
        throw new Error(error.response.data.message.join('\n'));
      }
      throw new Error('An unexpected error occurred.');
    }
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    await authStorage.removeToken();
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
