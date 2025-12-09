import React, { useState, useEffect } from "react";
import { Moon, Sun, ChevronRight, Filter, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import biologyAPI from "../src/api/api";

const CourseDashboard = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load courses from API on component mount
  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      setError("");
      
      console.log("🔄 Loading courses from API...");
      const response = await biologyAPI.getCourses();
      
      console.log("📦 Raw API response:", response);
      
      let coursesData = [];
      if (Array.isArray(response)) {
        coursesData = response;
      } else if (response && Array.isArray(response.courses)) {
        coursesData = response.courses;
      } else if (response && Array.isArray(response.data)) {
        coursesData = response.data;
      }
      
      console.log("✅ Processed courses:", coursesData);
      console.log("📊 Course IDs:", coursesData.map(c => c.id));
      console.log("🎯 Course count:", coursesData.length);
      
      // Ensure all courses have IDs
      const validatedCourses = coursesData.map((course, index) => {
        if (!course.id) {
          console.warn(`⚠️ Course ${index} missing ID, assigning:`, course.title);
          return {
            ...course,
            id: index + 1,
            _autoId: true
          };
        }
        return course;
      });
      
      setCourses(validatedCourses);
    } catch (err) {
      console.error('❌ Failed to load courses:', err);
      setError(err.message || 'Failed to load courses. Please try again.');
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCourse = (course) => {
    console.log("🎯 Course clicked:", course.title);
    console.log("🔢 Course ID:", course.id, "Type:", typeof course.id);
    
    // Always convert ID to string for navigation
    const courseId = String(course.id);
    console.log(`📍 Navigating to: /course/${courseId}`);
    
    navigate(`/course/${courseId}`);
  };

  const allCategories = [
    ...new Set(courses.map((c) => c.category).filter(Boolean) || []),
  ];
  
  const allLevels = [
    ...new Set(courses.map((c) => c.level || "Beginner") || []),
  ];

  const filteredCourses = courses.filter((course) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      (course.category && selectedCategories.includes(course.category));
    const levelMatch =
      selectedLevels.length === 0 || 
      selectedLevels.includes(course.level || "Beginner");
    const searchMatch = course.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    return categoryMatch && levelMatch && searchMatch;
  });

  const toggleFilter = (filterType, value) => {
    if (filterType === "category") {
      setSelectedCategories((prev) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value]
      );
    } else if (filterType === "level") {
      setSelectedLevels((prev) =>
        prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
      );
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-xl text-gray-600 dark:text-gray-400">
            Loading courses from server...
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Fetching the latest courses from our catalog
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">😔</div>
          <div className="text-xl text-gray-600 dark:text-gray-400 mb-2">
            Unable to load courses
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500 mb-4">
            {error}
          </div>
          <button
            onClick={loadCourses}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center h-auto md:h-16 py-4 md:py-0 gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Learning Catalog
            </h1>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Refresh and Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={loadCourses}
              disabled={loading}
              className={`p-2 rounded-lg transition-colors ${
                loading 
                  ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed' 
                  : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              title="Refresh courses"
            >
              <svg 
                className={`w-5 h-5 text-gray-600 dark:text-gray-400 ${loading ? 'animate-spin' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <motion.aside
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-64 bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700 h-fit"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Filters
            </h2>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </h3>
            <AnimatePresence>
              {allCategories.length > 0 ? (
                allCategories.map((category) => (
                  <motion.label
                    key={category}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-1 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleFilter("category", category)}
                      className="mr-2 accent-blue-500"
                    />
                    {category}
                  </motion.label>
                ))
              ) : (
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  No categories available
                </div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Level
            </h3>
            <AnimatePresence>
              {allLevels.length > 0 ? (
                allLevels.map((level) => (
                  <motion.label
                    key={level}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-1 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedLevels.includes(level)}
                      onChange={() => toggleFilter("level", level)}
                      className="mr-2 accent-blue-500"
                    />
                    {level}
                  </motion.label>
                ))
              ) : (
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  No levels available
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Clear Filters Button */}
          {(selectedCategories.length > 0 || selectedLevels.length > 0) && (
            <button
              onClick={() => {
                setSelectedCategories([]);
                setSelectedLevels([]);
              }}
              className="w-full mt-4 px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
            >
              Clear all filters
            </button>
          )}
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              Explore Courses
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Find courses that match your interests and skill level.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              Showing {filteredCourses.length} of {courses.length} courses
            </p>
          </motion.div>

          {filteredCourses.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-gray-500 dark:text-gray-400"
            >
              <div className="text-6xl mb-4">🔍</div>
              <div className="text-lg mb-2">No courses found</div>
              <div className="text-sm">
                {courses.length === 0 
                  ? "No courses available in the catalog" 
                  : "Try adjusting your search terms or filters"
                }
              </div>
              {(selectedCategories.length > 0 || selectedLevels.length > 0 || searchTerm) && (
                <button
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedLevels([]);
                    setSearchTerm("");
                  }}
                  className="mt-4 px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                >
                  Clear all filters and search
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence>
                {filteredCourses.map((course, index) => (
                  <motion.div
                    key={course.id || `course-${index}`}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.03, y: -5 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => handleSelectCourse(course)}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl">
                        {course.image ? (
                          <img 
                            src={course.image} 
                            alt={course.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        ) : (
                          <span>📚</span>
                        )}
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          (course.level || "Beginner") === "Beginner"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : (course.level || "Beginner") === "Intermediate"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}
                      >
                        {course.level || "Beginner"}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {course.title || "Untitled Course"}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                      {course.description || "No description available"}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span>
                        {course.modules?.length || 0} module
                        {(course.modules?.length || 0) !== 1 ? "s" : ""}
                      </span>
                      <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                        Start learning <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CourseDashboard;