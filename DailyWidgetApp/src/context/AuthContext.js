// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import apiService from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authToken, setAuthToken] = useState(null);

  // Load user from storage on app start
  useEffect(() => {
    loadUserFromStorage();
  }, []);

  const loadUserFromStorage = async () => {
    try {
      const [storedToken, storedUser] = await Promise.all([
        SecureStore.getItemAsync('authToken'),
        SecureStore.getItemAsync('user'),
      ]);

      if (storedToken && storedUser) {
        setAuthToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading user from storage:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveAuthData = async (token, userData) => {
    try {
      await SecureStore.setItemAsync('authToken', token);
      await SecureStore.setItemAsync('user', JSON.stringify(userData));
      setAuthToken(token);
      setUser(userData);
    } catch (error) {
      console.error('Error saving auth data:', error);
      throw error;
    }
  };

  const signup = async (userData) => {
    try {
      const response = await apiService.signup(userData);
      await saveAuthData(response.token, {
        userId: response.userId,
        email: response.email,
        username: response.username,
        fullName: response.fullName,
      });
      return response;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  const login = async (credentials) => {
    try {
      const response = await apiService.login(credentials);
      await saveAuthData(response.token, {
        userId: response.userId,
        email: response.email,
        username: response.username,
        fullName: response.fullName,
      });
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const googleSignIn = async (idToken) => {
    try {
      const response = await apiService.googleSignIn(idToken);
      await saveAuthData(response.token, {
        userId: response.userId,
        email: response.email,
        username: response.username,
        fullName: response.fullName,
      });
      return response;
    } catch (error) {
      console.error('Google sign-in error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync('authToken');
      await SecureStore.deleteItemAsync('user');
      setAuthToken(null);
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const value = {
    user,
    authToken,
    loading,
    isAuthenticated: !!user,
    signup,
    login,
    googleSignIn,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};