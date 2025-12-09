// src/components/admin/Header.jsx
import React from "react";
import { User } from "lucide-react";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200"
    >
      <div className="flex items-center justify-between h-16 px-6">

        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-600 -mt-1">
            Manage your learning content
          </p>
        </motion.div>

        {/* Actions Section */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="flex items-center space-x-6"
        >

          {/* Profile Info */}
          <div className="flex items-center space-x-3">

            {/* Text */}
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                Admin User
              </p>
              <p className="text-xs text-gray-500">
                admin@example.com
              </p>
            </div>

            {/* Animated Profile Icon */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center 
                         shadow-md cursor-pointer hover:bg-blue-700 transition"
            >
              <User size={20} className="text-white" />
            </motion.div>
          </div>

        </motion.div>

      </div>
    </motion.header>
  );
};

export default Header;
