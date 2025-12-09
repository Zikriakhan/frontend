import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import CourseDashboard from './CourseDashboard';
import CourseContent from './CourseContent';
import biologyAPI from './api/api'; // Import your API service
import EduAILanding from './EduAILanding';
import Login from './Login';
import Signup from './Signup';
import AdminDashboard from './components/admin/Dashboard';
import AdminLogin from './components/admin/AdminLogin';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Dark Mode Hook
const useDarkMode = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return [darkMode, setDarkMode];
};

// Course Content Wrapper with Router Params
const CourseContentWrapper = () => {
  const { courseId } = useParams();
  const [darkMode, setDarkMode] = useDarkMode();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        setError('');
        
        console.log("🔍 Fetching course with ID:", courseId);
        
        // OPTION 1: Get individual course by ID
        try {
          const course = await biologyAPI.getCourse(courseId);
          console.log("✅ Course fetched successfully:", course);
          setSelectedCourse(course);
        } catch (individualError) {
          console.log("⚠️ Individual course fetch failed, trying to fetch all courses");
          
          // OPTION 2: Fetch all courses and find the matching one
          const response = await biologyAPI.getCourses();
          console.log("📚 All courses response:", response);
          
          let coursesData = [];
          if (Array.isArray(response)) {
            coursesData = response;
          } else if (response && Array.isArray(response.courses)) {
            coursesData = response.courses;
          } else if (response && Array.isArray(response.data)) {
            coursesData = response.data;
          }
          
          console.log("📊 Processed courses data:", coursesData);
          
          // Find course by ID (compare as strings)
          const foundCourse = coursesData.find(course => {
            const urlId = String(courseId);
            const dbId = String(course.id || course._id || course.courseId);
            console.log(`🔍 Comparing: URL="${urlId}" vs DB="${dbId}" - Match: ${urlId === dbId}`);
            return urlId === dbId;
          });
          
          if (foundCourse) {
            console.log("✅ Course found in all courses:", foundCourse);
            setSelectedCourse(foundCourse);
          } else {
            console.log("❌ Course not found in all courses");
            setError(`Course with ID ${courseId} not found`);
          }
        }
      } catch (err) {
        console.error('❌ Failed to load course:', err);
        setError(err.message || 'Failed to load course. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-xl text-gray-600 dark:text-gray-400">
            Loading course content...
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            ID: {courseId}
          </div>
        </div>
      </div>
    );
  }
  
  if (error || !selectedCourse) {
    console.log("❌ Course not found or error occurred:", error);
    return <Navigate to="/course" replace />;
  }

  return (
    <CourseContent 
      selectedCourse={selectedCourse}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  );
};

// Dashboard Wrapper
const DashboardWrapper = () => {
  const [darkMode, setDarkMode] = useDarkMode();
  
  return (
    <CourseDashboard 
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  );
};

// Admin Dashboard Wrapper
const AdminDashboardWrapper = () => {
  const [darkMode, setDarkMode] = useDarkMode();
  
  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'dark' : ''}`}>
      <AdminDashboard 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    </div>
  );
};

// (Using centralized ProtectedRoute component imported above)

// Main App Component
const CourseApp = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
          <Routes>
            {/* Redirect root to landing page */}
            <Route path="/" element={<EduAILanding />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin login (separate) */}
            <Route path="/adminlogin" element={<AdminLogin />} />

            {/* Courses Dashboard (protected) */}
            <Route path="/course" element={<ProtectedRoute><DashboardWrapper /></ProtectedRoute>} />

            {/* Individual Course Content (protected) */}
            <Route path="/course/:courseId" element={<ProtectedRoute><CourseContentWrapper /></ProtectedRoute>} />

            {/* Admin Dashboard (protected + admin role) */}
            <Route path="/admin/*" element={<ProtectedRoute requiredRole="admin"><AdminDashboardWrapper /></ProtectedRoute>} />

            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default CourseApp;