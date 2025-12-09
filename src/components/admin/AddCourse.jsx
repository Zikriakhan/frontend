// src/components/admin/AddCourse.jsx
import React, { useState, useRef, useEffect } from 'react';
import biologyAPI from '../../api/api'; // Import the API service

const AddCourse = ({ courses, setCourses }) => {
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    image: '',
    category: '',
    price: '',
    duration: null,
    level: 'beginner'
  });
  

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [editingCourse, setEditingCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  // Ensure courses is always an array
  const safeCourses = Array.isArray(courses) ? courses : [];

  // Generate simple numeric display IDs
  const coursesWithDisplayIds = safeCourses.map((course, index) => ({
    ...course,
    displayId: index + 1 // Simple 1, 2, 3, 4 numbering
  }));

  // Load courses from API on component mount
  useEffect(() => {
    loadCoursesFromAPI();
  }, []);

  const loadCoursesFromAPI = async () => {
    try {
      setLoading(true);
      const response = await biologyAPI.getCourses();
      
      // Handle different response structures
      let coursesData = [];
      if (Array.isArray(response)) {
        coursesData = response;
      } else if (response && Array.isArray(response.courses)) {
        coursesData = response.courses;
      } else if (response && Array.isArray(response.data)) {
        coursesData = response.data;
      }
      
      setCourses(coursesData);
    } catch (err) {
      console.error('Failed to load courses:', err);
      setError('Failed to load courses. Please try again.');
      // Set empty array as fallback
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort courses - using coursesWithDisplayIds instead of safeCourses
  const filteredCourses = coursesWithDisplayIds
    .filter(course => 
      course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id);
        case 'oldest':
          return new Date(a.createdAt || a.id) - new Date(b.createdAt || b.id);
        case 'title':
          return (a.title || '').localeCompare(b.title || '');
        default:
          return 0;
      }
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!courseForm.title.trim()) return;

    setIsSubmitting(true);
    setError('');

    try {
      if (editingCourse) {
        // Update existing course via API
        const updatedCourse = await biologyAPI.updateCourse(editingCourse.id, courseForm);
        
        // Update local state
        setCourses(safeCourses.map(course => 
          course.id === editingCourse.id ? updatedCourse : course
        ));
        setEditingCourse(null);
      } else {
        // Create new course via API
        const newCourse = await biologyAPI.createCourse({
          ...courseForm,
          price: courseForm.price ? parseFloat(courseForm.price) : 0,
          students: 0,
          rating: 0
        });
        
        // Update local state
        setCourses([newCourse, ...safeCourses]);
      }

      // Reset form
      setCourseForm({ 
        title: '', 
        description: '', 
        image: '', 
        category: '', 
        price: '', 
        duration: '', 
        level: 'beginner' 
      });
      
    } catch (err) {
      console.error('Failed to save course:', err);
      setError(err.message || 'Failed to save course. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) {
      return;
    }

    try {
      await biologyAPI.deleteCourse(courseId);
      // Update local state
      setCourses(safeCourses.filter(course => course.id !== courseId));
    } catch (err) {
      console.error('Failed to delete course:', err);
      setError(err.message || 'Failed to delete course. Please try again.');
    }
  };

  const handleEdit = (course) => {
    setCourseForm({
      title: course.title || '',
      description: course.description || '',
      image: course.image || '',
      category: course.category || '',
      price: course.price?.toString() || '',
      duration: course.duration || '',
      level: course.level || 'beginner'
    });
    setEditingCourse(course);
    setError('');
    
    // Scroll to form
    document.getElementById('course-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingCourse(null);
    setCourseForm({ 
      title: '', 
      description: '', 
      image: '', 
      category: '', 
      price: '', 
      duration: '', 
      level: 'beginner' 
    });
    setError('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCourseForm({...courseForm, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Course Management
            </h1>
            <p className="text-gray-600 text-lg">Create, edit, and manage your educational courses</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={loadCoursesFromAPI}
              disabled={loading}
              className={`px-4 py-2 rounded-xl font-semibold transition-colors duration-300 flex items-center space-x-2 ${
                loading 
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>🔄</span>
              )}
              <span>Refresh</span>
            </button>
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
              <span className="text-white text-2xl">🎓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 animate-fade-in">
          <div className="flex items-center space-x-2 text-red-700">
            <span>⚠️</span>
            <p className="font-medium">{error}</p>
            <button
              onClick={() => setError('')}
              className="ml-auto text-red-500 hover:text-red-700"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Add/Edit Course Form */}
        <div 
          id="course-form"
          className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                <span className="text-white text-xl">📚</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingCourse ? 'Edit Course' : 'Add New Course'}
                </h2>
                <p className="text-gray-600">
                  {editingCourse ? 'Update course details' : 'Create a new educational course'}
                </p>
              </div>
            </div>
            {editingCourse && (
              <button
                onClick={handleCancelEdit}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Course Title *
                </label>
                <input
                  type="text"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                  placeholder="e.g., React Masterclass, Advanced JavaScript"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Category
                </label>
                <input
                  type="text"
                  value={courseForm.category}
                  onChange={(e) => setCourseForm({...courseForm, category: e.target.value})}
                  placeholder="e.g., Web Development, Data Science"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Description
              </label>
              <textarea
                value={courseForm.description}
                onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                placeholder="Describe what students will learn in this course, prerequisites, and learning outcomes..."
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 resize-none"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Price (PKR)
                </label>
                <input
                  type="number"
                  value={courseForm.price}
                  onChange={(e) => setCourseForm({...courseForm, price: e.target.value})}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Duration
                </label>
                <input
                  type="text"
                  value={courseForm.duration}
                  onChange={(e) => setCourseForm({...courseForm, duration: e.target.value})}
                  placeholder="e.g., 8 weeks, 40 hours"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Level
                </label>
                <select
                  value={courseForm.level}
                  onChange={(e) => setCourseForm({...courseForm, level: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Course Image
              </label>
              <div className="space-y-3">
                <input
                  type="url"
                  value={courseForm.image}
                  onChange={(e) => setCourseForm({...courseForm, image: e.target.value})}
                  placeholder="https://example.com/course-image.jpg"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300"
                />
                <div className="flex items-center space-x-4">
                  <span className="text-gray-500 text-sm">Or</span>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
                  >
                    Upload Image
                  </button>
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isSubmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  {editingCourse ? 'Updating...' : 'Creating...'}
                </div>
              ) : (
                editingCourse ? 'Update Course' : 'Create Course'
              )}
            </button>
          </form>
        </div>

        {/* Courses List */}
        <div className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
            <div className="flex items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Existing Courses
                </h2>
                <p className="text-gray-600">
                  {filteredCourses.length} of {coursesWithDisplayIds.length} courses
                  {loading && ' (Loading...)'}
                </p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 w-48"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </span>
              </div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Sort by Title</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-16 animate-pulse">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Loading courses...
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                Fetching your courses from the server
              </p>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {coursesWithDisplayIds.length === 0 ? 'No courses yet' : 'No courses found'}
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                {coursesWithDisplayIds.length === 0 
                  ? 'Create your first course to start building your educational platform' 
                  : 'Try adjusting your search terms or filters'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4  overflow-y-auto pr-2 custom-scrollbar">
              {filteredCourses.map((course, index) => (
                <div 
                  key={course.id}
                  className="border-2 border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      {/* Course ID Badge */}
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                          <span className="text-white font-bold text-sm">
                            #{course.displayId}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-bold text-gray-800 text-lg truncate">
                            {course.title || 'Untitled Course'}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                            {course.level || 'beginner'}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {course.description || 'No description provided'}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                          {course.category && (
                            <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                              <span className="mr-1">🏷️</span>
                              {course.category}
                            </span>
                          )}
                          {course.duration && (
                            <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                              <span className="mr-1">⏱️</span>
                              {course.duration}
                            </span>
                          )}
                          {course.price && course.price > 0 && (
                            <span className="flex items-center font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                              <span className="mr-1">💲</span>
                              PKR {course.price}
                            </span>
                          )}
                          <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                            <span className="mr-1">📅</span>
                            {formatDate(course.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <button 
                        onClick={() => handleEdit(course)}
                        className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                        title="Edit course"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleDelete(course.id)}
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                        title="Delete course"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add custom styles for animations */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-slide-up {
          animation: slideUp 0.5s ease-out;
          animation-fill-mode: both;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default AddCourse;