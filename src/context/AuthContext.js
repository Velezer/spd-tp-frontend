import React, { createContext, useContext, useState, useEffect } from "react";
import AuthClient from "../client/AuthClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check token on mount
  useEffect(() => {
    const savedToken = AuthClient.getToken();
    const savedUser = AuthClient.getUser();
    
    if (savedToken) {
      setToken(savedToken);
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const register = async (name, email, password) => {
    try {
      const response = await AuthClient.register(name, email, password);
      const { token, user } = response.data;
      
      AuthClient.saveToken(token);
      AuthClient.saveUser(user);
      
      setToken(token);
      setUser(user);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed"
      };
    }
  };

  const login = async (email, password) => {
    try {
      const response = await AuthClient.login(email, password);
      const { token, user } = response.data;
      
      AuthClient.saveToken(token);
      AuthClient.saveUser(user);
      
      setToken(token);
      setUser(user);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed"
      };
    }
  };

  const logout = () => {
    AuthClient.logout();
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!token
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
