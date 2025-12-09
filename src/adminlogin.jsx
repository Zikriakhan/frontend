import React, { useState } from "react";
import { Lock, Mail, AlertCircle, CheckCircle, User, Shield, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function adminlogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Valid credentials for different user roles
  const validCredentials = {
    admin: { 
      email: "admin@example.com", 
      password: "password", 
      redirectTo: "/admin",
      role: "admin"
    },
    student: { 
      email: "muhammadjanzikria@gmail.com", 
      password: "admin", 
      redirectTo: "/course",
      role: "student"
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setUserRole("");

    // Check admin credentials
    if (email === validCredentials.admin.email && password === validCredentials.admin.password) {
      setSuccess(true);
      setUserRole("admin");
      
      // Store login status and user info
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userRole", "admin");
      
      // Redirect to admin dashboard after 1 second
      setTimeout(() => {
        navigate(validCredentials.admin.redirectTo);
      }, 1000);
    } 
    // Check student credentials
    else if (email === validCredentials.student.email && password === validCredentials.student.password) {
      setSuccess(true);
      setUserRole("student");
      
      // Store login status and user info
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userRole", "student");
      
      // Redirect to courses after 1 second
      setTimeout(() => {
        navigate(validCredentials.student.redirectTo);
      }, 1000);
    } 
    else {
      setError("Invalid email or password. Please try again.");
    }
  };

  // Quick login buttons for demo
  const handleQuickLogin = (role) => {
    setError("");
    setSuccess(false);
    
    if (role === 'admin') {
      setEmail(validCredentials.admin.email);
      setPassword(validCredentials.admin.password);
    } else if (role === 'student') {
      setEmail(validCredentials.student.email);
      setPassword(validCredentials.student.password);
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl w-full max-w-md p-8"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto bg-blue-600 text-white rounded-full flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Welcome Back</h2>
          <p className="text-gray-500 text-sm">Login to continue your learning journey</p>
        </div>

        {/* Quick Login Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={() => handleQuickLogin('admin')}
            className="flex items-center justify-center gap-2 p-2 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
          >
            <Shield className="w-4 h-4 text-red-600" />
            <span className="text-xs font-medium text-red-700">Admin Login</span>
          </button>
          <button
            onClick={() => handleQuickLogin('student')}
            className="flex items-center justify-center gap-2 p-2 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <User className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-700">Student Login</span>
          </button>
        </div>

        {/* Demo Credentials Info */}
     

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex items-center gap-2"
          >
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-700">{error}</p>
          </motion.div>
        )}

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border rounded-lg p-3 mb-4 flex items-center gap-2 ${
              userRole === 'admin' 
                ? 'bg-red-50 border-red-200' 
                : 'bg-green-50 border-green-200'
            }`}
          >
            <CheckCircle className={`w-5 h-5 ${
              userRole === 'admin' ? 'text-red-600' : 'text-green-600'
            }`} />
            <div>
              <p className={`text-sm font-medium ${
                userRole === 'admin' ? 'text-red-700' : 'text-green-700'
              }`}>
                Login successful! Redirecting to {userRole === 'admin' ? 'Admin Dashboard' : 'Courses'}...
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Logged in as: <span className="font-semibold capitalize">{userRole}</span>
              </p>
            </div>
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                error ? "border-red-300" : "border-gray-300"
              } focus:ring-2 focus:ring-blue-500 outline-none transition-colors`}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className={`w-full pl-10 pr-12 py-2 rounded-lg border ${
                error ? "border-red-300" : "border-gray-300"
              } focus:ring-2 focus:ring-blue-500 outline-none transition-colors`}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={success}
            className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${
              success
                ? userRole === 'admin'
                  ? "bg-red-600 text-white cursor-not-allowed"
                  : "bg-green-600 text-white cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg transform hover:scale-[1.02]"
            }`}
          >
            {success ? (
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {userRole === 'admin' ? 'Redirecting to Admin...' : 'Redirecting to Courses...'}
              </div>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* Password strength indicator (optional) */}
        {password.length > 0 && (
          <div className="mt-2">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-500">Password strength</span>
              <span className="text-xs text-gray-500">
                {password.length < 4 ? 'Weak' : password.length < 8 ? 'Medium' : 'Strong'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div 
                className={`h-1 rounded-full transition-all duration-300 ${
                  password.length < 4 
                    ? 'bg-red-500 w-1/3' 
                    : password.length < 8 
                    ? 'bg-yellow-500 w-2/3' 
                    : 'bg-green-500 w-full'
                }`}
              ></div>
            </div>
          </div>
        )}

        {/* Role-based info */}
        {!success && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              <strong>Admin:</strong> Full access to all features • 
              <strong> Student:</strong> Access to courses and learning materials
            </p>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium hover:underline">
            Sign Up
          </Link>
        </p>

        {/* Current User Info (for demo) */}
        {email && (
          <div className="mt-4 p-2 bg-gray-100 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              Currently entered: <strong>{email}</strong>
            </p>
          </div>
        )}

        {/* Password Visibility Hint */}
        <div className="mt-3 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
            <Eye className="w-3 h-3" />
            Click the eye icon to show/hide password
          </p>
        </div>
      </motion.div>
    </div>
  );
}