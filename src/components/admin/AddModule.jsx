// src/components/admin/EnhancedAddModule.jsx
import React, { useState, useRef, useEffect } from 'react';
import biologyAPI from '../../api/api'; // Import the API service

const AddModule = ({ modules, setModules, courses }) => {
  const [moduleForm, setModuleForm] = useState({
    title: '', // Changed from 'name' to 'title'
    courseId: '',
    description: '',
    duration: '',
    order: '',
    isPublished: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [editingModule, setEditingModule] = useState(null);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Ensure modules is always an array
  const safeModules = Array.isArray(modules) ? modules : [];

  // Filter and sort modules
  const filteredModules = safeModules
    .filter(module => {
      const matchesSearch = module.title?.toLowerCase().includes(searchTerm.toLowerCase()) || // Changed from name to title
                          module.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCourse = filterCourse === 'all' || module.courseId === parseInt(filterCourse);
      return matchesSearch && matchesCourse;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id);
        case 'oldest':
          return new Date(a.createdAt || a.id) - new Date(b.createdAt || b.id);
        case 'title':
          return (a.title || '').localeCompare(b.title || ''); // Changed from name to title
        case 'course':
          return (a.courseName || '').localeCompare(b.courseName || '');
        default:
          return 0;
      }
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!moduleForm.title.trim() || !moduleForm.courseId) return; // Changed from name to title

    setIsSubmitting(true);
    setError('');

    try {
      const selectedCourse = courses.find(course => course.id === parseInt(moduleForm.courseId));

      if (editingModule) {
        // Update existing module via API
        const updatedModule = await biologyAPI.updateModule(
          moduleForm.courseId, 
          editingModule.id, 
          {
            title: moduleForm.title, // Changed from name to title
            description: moduleForm.description,
            duration: moduleForm.duration,
            order: parseInt(moduleForm.order) || 1,
            isPublished: moduleForm.isPublished
          }
        );
        
        // Update local state
        setModules(safeModules.map(module => 
          module.id === editingModule.id 
            ? { 
                ...updatedModule,
                courseName: selectedCourse?.title || 'Unknown Course'
              }
            : module
        ));
        setEditingModule(null);
      } else {
        // Create new module via API
        const newModule = await biologyAPI.createModule(
          moduleForm.courseId, 
          {
            title: moduleForm.title, // Changed from name to title
            description: moduleForm.description,
            duration: moduleForm.duration,
            order: parseInt(moduleForm.order) || (safeModules.filter(m => m.courseId === parseInt(moduleForm.courseId)).length + 1),
            isPublished: moduleForm.isPublished
          }
        );
        
        // Update local state
        setModules([{
          ...newModule,
          courseName: selectedCourse?.title || 'Unknown Course',
          lessons: []
        }, ...safeModules]);
      }

      // Reset form
      setModuleForm({ 
        title: '', // Changed from name to title
        courseId: '', 
        description: '', 
        duration: '', 
        order: '', 
        isPublished: false 
      });
      
    } catch (err) {
      console.error('Failed to save module:', err);
      setError(err.message || 'Failed to save module. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (moduleId) => {
    if (!window.confirm('Are you sure you want to delete this module? This action cannot be undone.')) {
      return;
    }

    try {
      const moduleToDelete = safeModules.find(m => m.id === moduleId);
      if (moduleToDelete) {
        await biologyAPI.deleteModule(moduleToDelete.courseId, moduleId);
        // Update local state
        setModules(safeModules.filter(module => module.id !== moduleId));
      }
    } catch (err) {
      console.error('Failed to delete module:', err);
      setError(err.message || 'Failed to delete module. Please try again.');
    }
  };

  const handleEdit = (module) => {
    setModuleForm({
      title: module.title || '', // Changed from name to title
      courseId: module.courseId?.toString() || '',
      description: module.description || '',
      duration: module.duration || '',
      order: module.order?.toString() || '',
      isPublished: module.isPublished || false
    });
    setEditingModule(module);
    setError('');
    
    // Scroll to form
    document.getElementById('module-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingModule(null);
    setModuleForm({ 
      title: '', // Changed from name to title
      courseId: '', 
      description: '', 
      duration: '', 
      order: '', 
      isPublished: false 
    });
    setError('');
  };

  const toggleAccordion = (moduleId) => {
    setActiveAccordion(activeAccordion === moduleId ? null : moduleId);
  };

  const getCourseModuleCount = (courseId) => {
    return safeModules.filter(module => module.courseId === courseId).length;
  };

  const getStatusColor = (isPublished) => {
    return isPublished 
      ? 'bg-green-100 text-green-800 border-green-200' 
      : 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getDurationColor = (duration) => {
    if (!duration) return 'bg-gray-100 text-gray-600';
    const hours = parseInt(duration) || 0;
    if (hours >= 10) return 'bg-purple-100 text-purple-800';
    if (hours >= 5) return 'bg-blue-100 text-blue-800';
    return 'bg-green-100 text-green-800';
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
            <h1 className="text-3xl font-bold text-gray-800 mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Module Management
            </h1>
            <p className="text-gray-600 text-lg">Organize your courses into structured learning modules</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-700 transition-colors duration-300 flex items-center space-x-2"
            >
              <span>🔄</span>
              <span>Refresh</span>
            </button>
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
              <span className="text-white text-2xl">📑</span>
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
        {/* Add/Edit Module Form */}
        <div 
          id="module-form"
          className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                <span className="text-white text-xl">📑</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingModule ? 'Edit Module' : 'Add New Module'}
                </h2>
                <p className="text-gray-600">
                  {editingModule ? 'Update module details' : 'Create a new learning module'}
                </p>
              </div>
            </div>
            {editingModule && (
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
                  Module Title * {/* Changed from Name to Title */}
                </label>
                <input
                  type="text"
                  value={moduleForm.title} 
                  onChange={(e) => setModuleForm({...moduleForm, title: e.target.value})} 
                  placeholder="e.g., Introduction, Advanced Concepts, Project Setup"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 hover:border-gray-300"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Order in Course
                </label>
                <input
                  type="number"
                  value={moduleForm.order}
                  onChange={(e) => setModuleForm({...moduleForm, order: e.target.value})}
                  placeholder="e.g., 1, 2, 3..."
                  min="1"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 hover:border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Select Course *
              </label>
              <select
                value={moduleForm.courseId}
                onChange={(e) => setModuleForm({...moduleForm, courseId: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 hover:border-gray-300"
                required
              >
                <option value="">Choose a course</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.title} ({getCourseModuleCount(course.id)} modules)
                  </option>
                ))}
              </select>
              {courses.length === 0 && (
                <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-xl animate-pulse">
                  <p className="text-amber-800 text-sm flex items-center">
                    <span className="mr-2">⚠️</span>
                    No courses available. Please create a course first.
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Description
              </label>
              <textarea
                value={moduleForm.description}
                onChange={(e) => setModuleForm({...moduleForm, description: e.target.value})}
                placeholder="Describe what students will learn in this module, key topics covered, and learning objectives..."
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 hover:border-gray-300 resize-none"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Estimated Duration
                </label>
                <input
                  type="text"
                  value={moduleForm.duration}
                  onChange={(e) => setModuleForm({...moduleForm, duration: e.target.value})}
                  placeholder="e.g., 2 hours, 1 week, 30-45 mins"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 hover:border-gray-300"
                />
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isPublished"
                    checked={moduleForm.isPublished}
                    onChange={(e) => setModuleForm({...moduleForm, isPublished: e.target.checked})}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <label htmlFor="isPublished" className="ml-3 text-sm font-semibold text-gray-700">
                    Publish Module
                  </label>
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting || courses.length === 0}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isSubmitting || courses.length === 0
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  {editingModule ? 'Updating...' : 'Creating...'}
                </div>
              ) : courses.length === 0 ? (
                'No Courses Available'
              ) : editingModule ? (
                'Update Module'
              ) : (
                'Create Module'
              )}
            </button>
          </form>
        </div>

        {/* Modules List */}
        <div className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
            <div className="flex items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Existing Modules
                </h2>
                <p className="text-gray-600">
                  {filteredModules.length} of {safeModules.length} modules
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search modules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 w-48"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </span>
              </div>
              
              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
              >
                <option value="all">All Courses</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredModules.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📑</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {safeModules.length === 0 ? 'No modules yet' : 'No modules found'}
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                {safeModules.length === 0 
                  ? 'Create your first module to organize your course content' 
                  : 'Try adjusting your search terms or filters'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
              {filteredModules.map((module, index) => (
                <div 
                  key={module.id}
                  className="border-2 border-gray-100 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div 
                    className="p-6 cursor-pointer"
                    onClick={() => toggleAccordion(module.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                          <span className="text-purple-600 text-lg">📑</span>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-bold text-gray-800 text-lg">
                              {module.title || 'Untitled Module'} {/* Changed from name to title */}
                            </h3>
                            <div className="flex space-x-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(module.isPublished)}`}>
                                {module.isPublished ? 'Published' : 'Draft'}
                              </span>
                              {module.order && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                  Order: {module.order}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {module.description || 'No description provided'}
                          </p>
                          
                          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                            <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                              <span className="mr-2">🎓</span>
                              {module.courseName || 'Unknown Course'}
                            </span>
                            {module.duration && (
                              <span className={`flex items-center px-3 py-1 rounded-full ${getDurationColor(module.duration)}`}>
                                <span className="mr-2">⏱️</span>
                                {module.duration}
                              </span>
                            )}
                            <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                              <span className="mr-2">📅</span>
                              {formatDate(module.createdAt)}
                            </span>
                            {module.lessons && (
                              <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                                <span className="mr-2">📝</span>
                                {module.lessons.length} lessons
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 ml-4">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(module);
                          }}
                          className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                          title="Edit module"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(module.id);
                          }}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                          title="Delete module"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAccordion(module.id);
                          }}
                          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                          title="Toggle details"
                        >
                          <svg 
                            className={`w-5 h-5 transform transition-transform duration-300 ${
                              activeAccordion === module.id ? 'rotate-180' : ''
                            }`} 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Accordion Content */}
                  {activeAccordion === module.id && (
                    <div className="px-6 pb-6 border-t border-gray-100 pt-4 animate-slide-down">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800 mb-3">Module Details</h4>
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">Course:</span>
                            <p className="text-gray-600">{module.courseName || 'Unknown Course'}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Status:</span>
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getStatusColor(module.isPublished)}`}>
                              {module.isPublished ? 'Published' : 'Draft'}
                            </span>
                          </div>
                          {module.duration && (
                            <div>
                              <span className="font-medium text-gray-700">Duration:</span>
                              <p className="text-gray-600">{module.duration}</p>
                            </div>
                          )}
                          {module.order && (
                            <div>
                              <span className="font-medium text-gray-700">Order:</span>
                              <p className="text-gray-600">{module.order}</p>
                            </div>
                          )}
                        </div>
                        {module.description && (
                          <div className="mt-3">
                            <span className="font-medium text-gray-700">Description:</span>
                            <p className="text-gray-600 mt-1">{module.description}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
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
        
        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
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
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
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

export default AddModule;