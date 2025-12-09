import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, isLoading, isAdmin } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold text-gray-700">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If a role is required, verify it
  if (requiredRole === "admin" && !isAdmin) {
    // If user is authenticated but not admin, send to admin login or main page
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
