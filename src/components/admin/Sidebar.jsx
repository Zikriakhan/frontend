// src/components/admin/Sidebar.jsx
import React from "react";
import { BookOpen, Layers, FileText, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: "courses", label: "Courses", icon: <BookOpen size={20} /> },
    { id: "modules", label: "Modules", icon: <Layers size={20} /> },
    { id: "topics", label: "Topics", icon: <FileText size={20} /> },
    {id : "MCQManager", label:"MCQManager", }
  ];

  const handleLogout = () => {
    // (Optional) Clear localStorage / tokens if needed
    localStorage.removeItem("adminToken");

    // Redirect to Home page
    navigate("/");
  };

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800 shadow-xl">
      <div className="flex flex-col h-full">

        {/* Header */}
        <div className="flex items-center justify-center h-16 border-b border-gray-800 bg-gray-900">
          <h2 className="text-2xl font-bold text-white tracking-wide">EduAdmin</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 text-left
                ${
                  activeSection === item.id
                    ? "bg-blue-600 text-white shadow-lg scale-[1.03]"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
            >
              <span className="mr-3">{item.icon}</span>
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Info */}
        <div className="px-4 pb-3 border-t border-gray-800">
          {/* <div className="flex items-center space-x-3 py-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <User size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Admin User</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div> */}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 mt-2 text-left rounded-xl 
              text-red-400 hover:bg-red-600/20 hover:text-red-300 transition-all duration-200"
          >
            <LogOut size={18} className="mr-3" />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default Sidebar;
