import React, { createContext, useContext, useState, useEffect } from "react";
import { login, signUp, logout, getCurrentUser } from "../auth";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already logged in
  useEffect(() => {
    checkUserStatus();
  }, []);

  const checkUserStatus = async () => {
    try {
      setIsLoading(true);
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setError(null);
    } catch (err) {
      console.log("No user logged in");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (email, password, name) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await signUp(email, password, name);
      
      // Auto login after signup
      await handleLogin(email, password);
      
      return response;
    } catch (err) {
      setError(err.message || "Signup failed");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (email, password) => {
    try {
      setIsLoading(true);
      setError(null);
      await login(email, password);
      
      // Get updated user data
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      
      return currentUser;
    } catch (err) {
      setError(err.message || "Login failed");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await logout();
      setUser(null);
    } catch (err) {
      setError(err.message || "Logout failed");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    isLoading,
    error,
    // isLocalAdmin is a fallback flag (set when using local/demo admin credentials)
    isLocalAdmin: (() => {
      try {
        return localStorage.getItem("isLocalAdmin") === "true";
      } catch (e) {
        return false;
      }
    })(),
    // isAdmin: true when user's email is listed in VITE_ADMIN_EMAILS OR local admin override
    isAdmin: (() => {
      try {
        const adminEnv = import.meta.env.VITE_ADMIN_EMAILS || "";
        const admins = adminEnv.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
        const emailIsAdmin = !!(user && user.email && admins.includes(String(user.email).toLowerCase()));
        const local = localStorage.getItem("isLocalAdmin") === "true";
        return emailIsAdmin || local;
      } catch (e) {
        return false;
      }
    })(),
    signUp: handleSignUp,
    login: handleLogin,
    logout: handleLogout,
    // consider local admin flag as authenticated for admin-only flows
    isAuthenticated: !!user || (localStorage.getItem("isLocalAdmin") === "true"),
    checkUserStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
