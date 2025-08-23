import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister } from '../api/auth';
import { getUserProfile, updateUserProfile, changePassword } from '../api/user';
import authStorage from '../utils/authStorage';
import apiClient from '../api/client';
import { setLogoutHandler, clearLogoutHandler } from '../utils/authEvents';

const AuthContext = createContext();

// Callback registry for profile updates
let profileUpdateCallbacks = [];

export const registerProfileUpdateCallback = (callback) => {
  profileUpdateCallbacks.push(callback);
  // Return unregister function
  return () => {
    profileUpdateCallbacks = profileUpdateCallbacks.filter(cb => cb !== callback);
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = async () => {
    try {
      const userData = await getUserProfile();
      setUser(userData);
    } catch (error) {
      // If profile fetch fails, clear the token
      await logout();
    }
  };

  const checkAuthState = async () => {
    const storedToken = await authStorage.getToken();
    if (storedToken) {
      setToken(storedToken);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      await fetchUserProfile();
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
      // Fetch user profile after successful login
      await fetchUserProfile();
    } catch (error) {
      if (error.response && error.response.status === 401) {
        throw new Error('Invalid email or password.');
      }
      if (error.response && error.response.status === 400) {
        throw new Error(error.response.data.message[0]);
      }
      throw new Error('An unexpected error occurred.');
    }
  };

  const register = async (email, password) => {
    try {
      await apiRegister(email, password);
      // Automatically log in the user after successful registration
      await login(email, password);
    } catch (error) {
      if (error.response && error.response.status === 409) {
        throw new Error('An account with this email already exists.');
      }
      if (error.response && error.response.status === 400) {
        throw new Error(error.response.data.message[0]);
      }
      throw new Error('An unexpected error occurred.');
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const updatedUser = await updateUserProfile(profileData);
      setUser(updatedUser);
      
      // Notify all registered callbacks about the profile update
      profileUpdateCallbacks.forEach(callback => {
        try {
          callback(updatedUser.id, updatedUser);
        } catch (error) {
        }
      });
      
      return updatedUser;
    } catch (error) {
      if (error.response && error.response.status === 409) {
        throw new Error('Username is already taken.');
      }
      if (error.response && error.response.status === 400) {
        throw new Error('Invalid profile data.');
      }
      throw new Error('Failed to update profile.');
    }
  };

  const updatePassword = async (currentPassword, newPassword) => {
    try {
      await changePassword(currentPassword, newPassword);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        throw new Error('Current password is incorrect.');
      }
      if (error.response && error.response.status === 400) {
        throw new Error('Invalid password data.');
      }
      throw new Error('Failed to change password.');
    }
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    await authStorage.removeToken();
    delete apiClient.defaults.headers.common['Authorization'];
  };

  // Set global reference for API client
  useEffect(() => {
    setLogoutHandler(logout);
    return () => {
      clearLogoutHandler();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      login, 
      register, 
      logout, 
      updateProfile, 
      updatePassword,
      refreshProfile: fetchUserProfile,
      loading, 
      isAuthenticated: !!token 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
