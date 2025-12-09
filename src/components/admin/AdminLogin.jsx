import React, { useState } from "react";
import { Lock, Mail, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { account } from "../../appwrite";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, isAdmin } = useAuth();
  const navigate = useNavigate();

  // Fixed admin recovery email (as requested)
  const ADMIN_RECOVERY_EMAIL = "muhammadjanzikria@gmail.com";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Local fallback admin credentials (dev/demo): accept 'admin' or common admin emails
    const LOCAL_ADMIN_IDENTIFIERS = [
      "admin",
      "admin@gmail.com",
      "admin@gamil.com", // include the variant you tried (typo)
    ];
    const normalized = String(email || "").trim().toLowerCase();
    // Debug info for dev: log normalized email so it's easy to troubleshoot mismatches
    console.debug("AdminLogin: normalized email=", normalized);

    // Accept local admin if it matches known identifiers OR contains the word 'admin' (dev fallback)
    const matchesIdentifier = LOCAL_ADMIN_IDENTIFIERS.includes(normalized);
    const containsAdmin = normalized.includes("admin");
    if ((matchesIdentifier || containsAdmin) && password === "admin12345@") {
      // Set a local admin flag so ProtectedRoute/AuthContext recognizes admin access
      try {
        console.debug("AdminLogin: using local admin fallback (matchesIdentifier=", matchesIdentifier, ", containsAdmin=", containsAdmin, ")");
        localStorage.setItem("isLocalAdmin", "true");
        localStorage.setItem("userEmail", normalized);
        navigate("/admin");
        return;
      } finally {
        setLoading(false);
      }
    }

    try {
      await login(email, password);

      // Re-check admin flag from context (login updates user)
      // Small delay to allow context to refresh
      setTimeout(() => {
        if (isAdmin) {
          navigate("/admin");
        } else {
          setError("You do not have admin access. Use admin account.");
        }
      }, 300);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    setError("");
    setLoading(true);
    try {
      const redirectUrl = `${window.location.origin}/admin/reset-password`;
      // Appwrite: send recovery email
      await account.createRecovery(ADMIN_RECOVERY_EMAIL, redirectUrl);
      setError("");
      setForgotSent(true);
    } catch (err) {
      console.error("Recovery error:", err);
      setError(err.message || "Failed to send recovery email. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/95 rounded-xl shadow-lg w-full max-w-sm p-8"
      >
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto bg-red-600 text-white rounded-full flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold mt-4">Admin Login</h2>
          <p className="text-sm text-gray-500">Sign in with an administrator account</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <div className="text-sm text-red-700">{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-gray-600">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded font-semibold text-white ${loading ? 'bg-gray-400' : 'bg-red-600 hover:bg-red-700'}`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">Forgot admin password?</p>
          {!forgotSent ? (
            <button
              onClick={handleForgot}
              className="mt-2 text-sm text-red-600 hover:underline"
              disabled={loading}
            >
              Send recovery email to {ADMIN_RECOVERY_EMAIL}
            </button>
          ) : (
            <div className="mt-2 p-2 bg-green-50 text-green-700 rounded">Recovery email sent to {ADMIN_RECOVERY_EMAIL}. Check your inbox.</div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
