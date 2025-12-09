// src/components/admin/EnhancedAddTopic.jsx
import React, { useState, useRef, useEffect } from 'react';
import biologyAPI from '../../api/api';

const AddTopic = ({ topics, setTopics, courses: propCourses, setCourses }) => {
  const [topicForm, setTopicForm] = useState({
    title: '',
    courseId: '',
    moduleId: '',
    content: {
      main: '',
      sections: [
        {
          title: '',
          content: '',
          video: '',
          image: ''
        }
      ]
    },
    isPublished: false,
    difficulty: 'beginner'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState('all');
  const [filterCourse, setFilterCourse] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [editingTopic, setEditingTopic] = useState(null);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [error, setError] = useState('');
  const [filteredModules, setFilteredModules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [courses, setLocalCourses] = useState([]);
  const [selectedCourseTopics, setSelectedCourseTopics] = useState([]);
  const [selectedModuleTopics, setSelectedModuleTopics] = useState([]);
  const fileInputRef = useRef(null);

  // Load courses if not passed as props
  useEffect(() => {
    if (!propCourses || propCourses.length === 0) {
      loadCourses();
    } else {
      setLocalCourses(propCourses);
    }
  }, [propCourses]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await biologyAPI.getCourses();
      
      let coursesData = [];
      if (Array.isArray(response)) {
        coursesData = response;
      } else if (response && Array.isArray(response.courses)) {
        coursesData = response.courses;
      } else if (response && Array.isArray(response.data)) {
        coursesData = response.data;
      }
      
      setLocalCourses(coursesData);
      if (setCourses) {
        setCourses(coursesData);
      }
    } catch (err) {
      console.error('Failed to load courses:', err);
      setError('Failed to load courses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Ensure topics and courses are always arrays
  const safeTopics = Array.isArray(topics) ? topics : [];
  const safeCourses = Array.isArray(courses) ? courses : [];

  // Extract all modules from courses
  const allModules = safeCourses.flatMap(course => 
    (course.modules || []).map(module => ({
      ...module,
      courseId: course.id,
      courseName: course.title,
      courseIcon: course.icon || '📚'
    }))
  );

  // Filter modules based on selected course
 useEffect(() => {
  if (topicForm.courseId) {
    const modulesForCourse = allModules.filter(
      module => module.courseId === topicForm.courseId
    );

    setFilteredModules(modulesForCourse);

    // Reset moduleId only if the currently selected one is invalid
    if (topicForm.moduleId) {
      const isValid = modulesForCourse.some(
        (m) => m.id === topicForm.moduleId
      );
      if (!isValid) {
        setTopicForm(prev => ({ ...prev, moduleId: "" }));
      }
    }
  } else {
    setFilteredModules([]);
    setTopicForm(prev => ({ ...prev, moduleId: "" }));
  }
}, [topicForm.courseId, allModules]); // ⛔ removed topicForm.moduleId


  // Enhanced topic filtering
  const filteredTopics = safeTopics
    .filter(topic => {
      const matchesSearch = searchTerm === '' || 
        topic.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.content?.main?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesModule = filterModule === 'all' || topic.moduleId === filterModule;
      
      const topicModule = allModules.find(module => module.id === topic.moduleId);
      const matchesCourse = filterCourse === 'all' || 
        (topicModule && topicModule.courseName === filterCourse);
      
      return matchesSearch && matchesModule && matchesCourse;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id);
        case 'oldest':
          return new Date(a.createdAt || a.id) - new Date(b.createdAt || b.id);
        case 'title':
          return (a.title || '').localeCompare(b.title || '');
        case 'module':
          return (a.moduleName || '').localeCompare(b.moduleName || '');
        default:
          return 0;
      }
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topicForm.title.trim() || !topicForm.courseId || !topicForm.moduleId) {
      setError('Topic title, course, and module selection are required');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const selectedModule = allModules.find(module => 
        module.id === topicForm.moduleId && module.courseId === topicForm.courseId
      );
      
      if (!selectedModule) {
        throw new Error('Selected module not found');
      }

      // Filter out empty sections
      const filteredSections = topicForm.content.sections.filter(section => 
        section.title.trim() || section.content.trim() || section.video.trim() || section.image.trim()
      );

      const topicData = {
        title: topicForm.title,
        content: {
          main: topicForm.content.main,
          sections: filteredSections.length > 0 ? filteredSections : []
        },
        completed: false,
        isPublished: topicForm.isPublished,
        difficulty: topicForm.difficulty
      };

      if (editingTopic) {
        // FIXED: Update existing topic via API
        const updatedTopic = await biologyAPI.updateTopic(
          topicForm.courseId,
          topicForm.moduleId,
          editingTopic.id,
          topicData
        );
        
        // Update local state
        const updatedTopics = safeTopics.map(topic => 
          topic.id === editingTopic.id 
            ? { 
                ...updatedTopic,
                moduleName: selectedModule?.title || 'Unknown Module',
                courseName: selectedModule?.courseName || 'Unknown Course'
              }
            : topic
        );
        setTopics(updatedTopics);
        setEditingTopic(null);
        
        // Show success message
        setError('Topic updated successfully!');
        setTimeout(() => setError(''), 3000);
      } else {
        // Create new topic via API
        const newTopic = await biologyAPI.createTopic(
          topicForm.courseId,
          topicForm.moduleId,
          topicData
        );
        
        // Update local state
        const newTopics = [{
          ...newTopic,
          moduleName: selectedModule?.title || 'Unknown Module',
          courseName: selectedModule?.courseName || 'Unknown Course'
        }, ...safeTopics];
        setTopics(newTopics);
        
        // Show success message
        setError('Topic created successfully!');
        setTimeout(() => setError(''), 3000);
      }

      // Reset form
      setTopicForm({ 
        title: '', 
        courseId: '', 
        moduleId: '', 
        content: {
          main: '',
          sections: [
            {
              title: '',
              content: '',
              video: '',
              image: ''
            }
          ]
        },
        isPublished: false,
        difficulty: 'beginner'
      });
      
    } catch (err) {
      console.error('Failed to save topic:', err);
      setError(err.message || 'Failed to save topic. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (topicId) => {
    if (!window.confirm('Are you sure you want to delete this topic? This action cannot be undone.')) {
      return;
    }

    try {
      const topicToDelete = safeTopics.find(t => t.id === topicId);
      if (topicToDelete) {
        const selectedModule = allModules.find(module => module.id === topicToDelete.moduleId);
        if (selectedModule) {
          // FIXED: Delete topic via API
          await biologyAPI.deleteTopic(
            selectedModule.courseId,
            topicToDelete.moduleId,
            topicId
          );
          
          // Update local state
          const updatedTopics = safeTopics.filter(topic => topic.id !== topicId);
          setTopics(updatedTopics);
          
          // Show success message
          setError('Topic deleted successfully!');
          setTimeout(() => setError(''), 3000);
        } else {
          throw new Error('Module not found for this topic');
        }
      } else {
        throw new Error('Topic not found');
      }
    } catch (err) {
      console.error('Failed to delete topic:', err);
      setError(err.message || 'Failed to delete topic. Please try again.');
    }
  };

  const handleEdit = (topic) => {
    // Find the course ID for this topic's module
    const topicModule = allModules.find(module => module.id === topic.moduleId);
    
    if (!topicModule) {
      setError('Cannot edit topic: Associated module not found');
      return;
    }
    
    setTopicForm({
      title: topic.title || '',
      courseId: topicModule.courseId || '',
      moduleId: topic.moduleId || '',
      content: {
        main: topic.content?.main || '',
        sections: topic.content?.sections?.length > 0 
          ? topic.content.sections 
          : [
              {
                title: '',
                content: '',
                video: '',
                image: ''
              }
            ]
      },
      isPublished: topic.isPublished || false,
      difficulty: topic.difficulty || 'beginner'
    });
    setEditingTopic(topic);
    setError('');
    
    // Scroll to form
    document.getElementById('topic-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTopic(null);
    setTopicForm({ 
      title: '', 
      courseId: '', 
      moduleId: '', 
      content: {
        main: '',
        sections: [
          {
            title: '',
            content: '',
            video: '',
            image: ''
          }
        ]
      },
      isPublished: false,
      difficulty: 'beginner'
    });
    setError('');
  };

  // Handle section changes
  const handleSectionChange = (index, field, value) => {
    const updatedSections = [...topicForm.content.sections];
    updatedSections[index] = {
      ...updatedSections[index],
      [field]: value
    };
    
    setTopicForm({
      ...topicForm,
      content: {
        ...topicForm.content,
        sections: updatedSections
      }
    });
  };

  // Add new section
  const addSection = () => {
    setTopicForm({
      ...topicForm,
      content: {
        ...topicForm.content,
        sections: [
          ...topicForm.content.sections,
          {
            title: '',
            content: '',
            video: '',
            image: ''
          }
        ]
      }
    });
  };

  // Remove section
  const removeSection = (index) => {
    if (topicForm.content.sections.length > 1) {
      const updatedSections = topicForm.content.sections.filter((_, i) => i !== index);
      setTopicForm({
        ...topicForm,
        content: {
          ...topicForm.content,
          sections: updatedSections
        }
      });
    }
  };

  const toggleAccordion = (topicId) => {
    setActiveAccordion(activeAccordion === topicId ? null : topicId);
  };

  const getModuleTopicCount = (moduleId) => {
    return safeTopics.filter(topic => topic.moduleId === moduleId).length;
  };

  const getCourseTopicCount = (courseId) => {
    const courseModules = allModules.filter(module => module.courseId === courseId);
    return safeTopics.filter(topic => courseModules.some(module => module.id === topic.moduleId)).length;
  };

  const getStatusColor = (isPublished) => {
    return isPublished 
      ? 'bg-green-100 text-green-800 border-green-200' 
      : 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const truncateContent = (content, maxLength = 120) => {
    if (!content) return 'No content provided';
    return content.length > maxLength ? content.substring(0, maxLength) + '...' : content;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  // Enhanced topic display with better data handling
  const renderTopicItem = (topic, index) => {
    // Find module and course info for this topic
    const topicModule = allModules.find(module => module.id === topic.moduleId);
    const moduleName = topic.moduleName || topicModule?.title || 'Unknown Module';
    const courseName = topic.courseName || topicModule?.courseName || 'Unknown Course';
    
    return (
      <div 
        key={topic.id}
        className="border-2 border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4 flex-1">
            {/* Topic ID Badge */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                <span className="text-white font-bold text-sm">
                  #{index + 1}
                </span>
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-bold text-gray-800 text-lg truncate">
                  {topic.title || 'Untitled Topic'}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(topic.difficulty)}`}>
                  {topic.difficulty || 'beginner'}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(topic.isPublished)}`}>
                  {topic.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {truncateContent(topic.content?.main)}
              </p>
              
              <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                <span className="flex items-center bg-purple-50 px-3 py-1 rounded-full">
                  <span className="mr-1">📑</span>
                  {moduleName}
                </span>
                <span className="flex items-center bg-blue-50 px-3 py-1 rounded-full">
                  <span className="mr-1">🎓</span>
                  {courseName}
                </span>
                {topic.content?.sections && topic.content.sections.length > 0 && (
                  <span className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                    <span className="mr-1">📚</span>
                    {topic.content.sections.length} sections
                  </span>
                )}
                <span className="flex items-center bg-gray-50 px-3 py-1 rounded-full">
                  <span className="mr-1">📅</span>
                  {formatDate(topic.createdAt)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2 ml-4">
            <button 
              onClick={() => handleEdit(topic)}
              className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110"
              title="Edit topic"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button 
              onClick={() => handleDelete(topic.id)}
              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
              title="Delete topic"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
            <button 
              onClick={() => toggleAccordion(topic.id)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-all duration-300 transform hover:scale-110"
              title="Toggle details"
            >
              <svg 
                className={`w-5 h-5 transform transition-transform duration-300 ${
                  activeAccordion === topic.id ? 'rotate-180' : ''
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

        {/* Accordion Content */}
        {activeAccordion === topic.id && (
          <div className="mt-4 pt-4 border-t border-gray-100 animate-slide-down">
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-800 mb-3">Topic Details</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <span className="font-medium text-gray-700">Course:</span>
                  <p className="text-gray-600">{courseName}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Module:</span>
                  <p className="text-gray-600">{moduleName}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Status:</span>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getStatusColor(topic.isPublished)}`}>
                    {topic.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Difficulty:</span>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getDifficultyColor(topic.difficulty)}`}>
                    {topic.difficulty || 'beginner'}
                  </span>
                </div>
              </div>
              
              {topic.content?.main && (
                <div className="mb-4">
                  <span className="font-medium text-gray-700">Main Content:</span>
                  <div className="bg-white p-3 rounded-lg mt-2 border">
                    <p className="text-gray-600 whitespace-pre-wrap text-sm">{topic.content.main}</p>
                  </div>
                </div>
              )}
              
              {topic.content?.sections && topic.content.sections.length > 0 && (
                <div>
                  <span className="font-medium text-gray-700">Sections ({topic.content.sections.length}):</span>
                  <div className="space-y-3 mt-2">
                    {topic.content.sections.map((section, index) => (
                      <div key={index} className="bg-white p-3 rounded-lg border">
                        <h5 className="font-medium text-gray-800 mb-2">{section.title || `Section ${index + 1}`}</h5>
                        {section.content && (
                          <p className="text-gray-600 text-sm mb-2">{section.content}</p>
                        )}
                        <div className="flex flex-wrap gap-2 text-xs">
                          {section.video && (
                            <span className="bg-red-50 text-red-700 px-2 py-1 rounded">Video</span>
                          )}
                          {section.image && (
                            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">Image</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Topic Management
            </h1>
            <p className="text-gray-600 text-lg">Create detailed learning topics with structured content</p>
            <div className="mt-2 text-sm text-gray-500">
              Available: {safeCourses.length} courses, {allModules.length} modules, {safeTopics.length} topics
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={loadCourses}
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
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
              <span className="text-white text-2xl">📝</span>
            </div>
          </div>
        </div>
      </div>

      {/* Success/Error Message */}
      {error && (
        <div className={`border rounded-2xl p-4 animate-fade-in ${
          error.includes('successfully') 
            ? 'bg-green-50 border-green-200 text-green-700' 
            : 'bg-red-50 border-red-200 text-red-700'
        }`}>
          <div className="flex items-center space-x-2">
            <span>{error.includes('successfully') ? '✅' : '⚠️'}</span>
            <p className="font-medium">{error}</p>
            <button
              onClick={() => setError('')}
              className="ml-auto hover:opacity-70"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Add/Edit Topic Form */}
        <div 
          id="topic-form"
          className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                <span className="text-white text-xl">📝</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingTopic ? 'Edit Topic' : 'Add New Topic'}
                </h2>
                <p className="text-gray-600">
                  {editingTopic ? 'Update topic content and details' : 'Create structured learning content'}
                </p>
              </div>
            </div>
            {editingTopic && (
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
                  Topic Title *
                </label>
                <input
                  type="text"
                  value={topicForm.title}
                  onChange={(e) => setTopicForm({...topicForm, title: e.target.value})}
                  placeholder="e.g., What is Biology?, Human Respiratory System"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 hover:border-gray-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Difficulty Level
                </label>
                <select
                  value={topicForm.difficulty}
                  onChange={(e) => setTopicForm({...topicForm, difficulty: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 hover:border-gray-300"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Two-step dropdown: Course -> Module */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Course *
                </label>
                {loading ? (
                  <div className="p-3 bg-gray-100 rounded-xl animate-pulse">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  </div>
                ) : safeCourses.length > 0 ? (
                  <div className="space-y-2">
                    <select
                      value={topicForm.courseId}
                      onChange={(e) => setTopicForm({...topicForm, courseId: e.target.value, moduleId: ''})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 hover:border-gray-300"
                      required
                    >
                      <option value="">Choose a course</option>
                      {safeCourses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.icon || '📚'} {course.title} ({getCourseTopicCount(course.id)} topics)
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                    <div className="flex items-center">
                      <span className="text-amber-500 mr-2">⚠️</span>
                      <div>
                        <p className="text-amber-800 font-medium">No courses available</p>
                        <p className="text-amber-700 text-sm mt-1">
                          Please create courses first before adding topics.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Module *
                </label>
                {loading ? (
                  <div className="p-3 bg-gray-100 rounded-xl animate-pulse">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  </div>
                ) : topicForm.courseId ? (
                  filteredModules.length > 0 ? (
                    <div className="space-y-2">
                      <select
                        value={topicForm.moduleId}
                        onChange={(e) => setTopicForm({...topicForm, moduleId: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 hover:border-gray-300"
                        required
                      >
                        <option value="">Choose a module</option>
                        {filteredModules.map(module => (
                          <option key={module.id} value={module.id}>
                            {module.courseIcon || '📑'} {module.title} ({getModuleTopicCount(module.id)} topics)
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                      <div className="flex items-center">
                        <span className="text-amber-500 mr-2">⚠️</span>
                        <div>
                          <p className="text-amber-800 font-medium">No modules available</p>
                          <p className="text-amber-700 text-sm mt-1">
                            Please create modules for this course first.
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                ) : (
                  <select
                    disabled
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-100 text-gray-500"
                  >
                    <option>Select a course first</option>
                  </select>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Main Content *
              </label>
              <textarea
                value={topicForm.content.main}
                onChange={(e) => setTopicForm({
                  ...topicForm,
                  content: { ...topicForm.content, main: e.target.value }
                })}
                placeholder="Enter the main content for this topic. This will be displayed as the primary description..."
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 hover:border-gray-300 resize-none"
                required
              />
            </div>

            {/* Sections */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-semibold text-gray-700">
                  Content Sections
                </label>
                <button
                  type="button"
                  onClick={addSection}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors text-sm"
                >
                  + Add Section
                </button>
              </div>

              <div className="space-y-6">
                {topicForm.content.sections.map((section, index) => (
                  <div key={index} className="border-2 border-gray-200 rounded-xl p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-800">Section {index + 1}</h4>
                      {topicForm.content.sections.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSection(index)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Section Title
                        </label>
                        <input
                          type="text"
                          value={section.title}
                          onChange={(e) => handleSectionChange(index, 'title', e.target.value)}
                          placeholder="e.g., Why Study Biology?, Structure of Respiratory System"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Section Content
                        </label>
                        <textarea
                          value={section.content}
                          onChange={(e) => handleSectionChange(index, 'content', e.target.value)}
                          placeholder="Enter detailed content for this section..."
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Video URL
                          </label>
                          <input
                            type="url"
                            value={section.video}
                            onChange={(e) => handleSectionChange(index, 'video', e.target.value)}
                            placeholder="https://youtube.com/embed/..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Image URL
                          </label>
                          <input
                            type="url"
                            value={section.image}
                            onChange={(e) => handleSectionChange(index, 'image', e.target.value)}
                            placeholder="https://images.unsplash.com/..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          />
                          {section.image && (
                            <div className="mt-2">
                              <img 
                                src={section.image} 
                                alt="Section preview" 
                                className="w-20 h-20 object-cover rounded-lg border"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={topicForm.isPublished}
                  onChange={(e) => setTopicForm({...topicForm, isPublished: e.target.checked})}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                />
                <label htmlFor="isPublished" className="ml-3 text-sm font-semibold text-gray-700">
                  Publish Topic
                </label>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting || safeCourses.length === 0 || !topicForm.courseId || !topicForm.moduleId}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isSubmitting || safeCourses.length === 0 || !topicForm.courseId || !topicForm.moduleId
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  {editingTopic ? 'Updating...' : 'Creating...'}
                </div>
              ) : safeCourses.length === 0 ? (
                'No Courses Available'
              ) : !topicForm.courseId ? (
                'Select Course'
              ) : !topicForm.moduleId ? (
                'Select Module'
              ) : editingTopic ? (
                'Update Topic'
              ) : (
                'Create Topic'
              )}
            </button>
          </form>
        </div>

        {/* Topics List */}
        <div className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
            <div className="flex items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Existing Topics
                </h2>
                <p className="text-gray-600">
                  {filteredTopics.length} of {safeTopics.length} topics
                  {loading && ' (Loading...)'}
                </p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 w-48"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </span>
              </div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Sort by Title</option>
                <option value="module">Sort by Module</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-16 animate-pulse">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Loading topics...
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                Fetching your topics from the server
              </p>
            </div>
          ) : filteredTopics.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {safeTopics.length === 0 ? 'No topics yet' : 'No topics found'}
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                {safeTopics.length === 0 
                  ? 'Create your first topic to start building your educational content' 
                  : 'Try adjusting your search terms or filters'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
              {filteredTopics.map((topic, index) => renderTopicItem(topic, index))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddTopic; 