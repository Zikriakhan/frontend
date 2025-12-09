// src/components/admin/MCQManager.jsx
import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import { 
  Download, Upload, Plus, Trash2, Edit, Save, X, 
  FileSpreadsheet, CheckCircle, AlertCircle, BookOpen,
  ChevronDown, Search, RefreshCw, Eye, EyeOff, Loader2
} from 'lucide-react';
import biologyAPI from '../../api/api';

const MCQManager = ({ 
  initialTest = null, 
  onSave, 
  onCancel,
  courses: propCourses = [],
  onCoursesLoad
}) => {
  const [test, setTest] = useState({
    title: '',
    questions: [],
    courseId: '',
    moduleId: '',
    courseName: '',
    moduleName: ''
  });
  
  const [courses, setCourses] = useState([]);
  const [modules, setModules] = useState([]);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [showModuleDropdown, setShowModuleDropdown] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const [moduleSearch, setModuleSearch] = useState('');
  
  const [editingIndex, setEditingIndex] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);
  const [isLoadingModules, setIsLoadingModules] = useState(false);
  const [isLoadingExistingTest, setIsLoadingExistingTest] = useState(false);
  const [showExistingQuestions, setShowExistingQuestions] = useState(false);
  const [existingTest, setExistingTest] = useState(null);
  
  const fileInputRef = useRef(null);
  const courseDropdownRef = useRef(null);
  const moduleDropdownRef = useRef(null);

  // Initialize with existing test data and load courses
  useEffect(() => {
    if (initialTest) {
      setTest(initialTest);
    }
    
    loadCourses();
  }, [initialTest]);

  // Load courses from API
  const loadCourses = async () => {
    if (propCourses.length > 0) {
      setCourses(propCourses);
      return;
    }

    setIsLoadingCourses(true);
    setError('');
    try {
      const response = await biologyAPI.getCourses();
      let coursesData = [];
      
      if (response && Array.isArray(response.data)) {
        coursesData = response.data;
      } else if (Array.isArray(response)) {
        coursesData = response;
      } else if (response && Array.isArray(response.courses)) {
        coursesData = response.courses;
      }
      
      setCourses(coursesData);
      if (onCoursesLoad) {
        onCoursesLoad(coursesData);
      }
    } catch (err) {
      console.error('Failed to load courses:', err);
      setError('Failed to load courses. Please try again.');
    } finally {
      setIsLoadingCourses(false);
    }
  };

  // Load modules from selected course
  const loadModulesFromCourse = async (courseId) => {
    if (!courseId) return;

    setIsLoadingModules(true);
    try {
      const response = await biologyAPI.getModules(courseId);
      let modulesData = [];
      
      if (Array.isArray(response)) {
        modulesData = response;
      } else if (response && Array.isArray(response.modules)) {
        modulesData = response.modules;
      } else if (response && Array.isArray(response.data)) {
        modulesData = response.data;
      }
      
      // Add courseId to each module for reference
      const modulesWithCourse = modulesData.map(module => ({
        ...module,
        courseId: courseId
      }));
      
      setModules(modulesWithCourse);
      
      // Clear existing test when course changes
      setExistingTest(null);
      setShowExistingQuestions(false);
    } catch (err) {
      console.error('Failed to load modules:', err);
      setError('Failed to load modules for this course.');
    } finally {
      setIsLoadingModules(false);
    }
  };

  // Load existing test when module is selected
  const loadExistingTest = async (courseId, moduleId, courseName, moduleName) => {
    if (!courseId || !moduleId) return;
    
    setIsLoadingExistingTest(true);
    setError('');
    
    try {
      console.log(`Loading test for course ${courseId}, module ${moduleId}`);
      
      // Try to get the test directly
      try {
        const testResponse = await biologyAPI.getTest(courseId, moduleId);
        console.log('Test API response:', testResponse);
        
        if (testResponse && testResponse.success && testResponse.data && testResponse.data.questions) {
          setExistingTest({
            ...testResponse.data,
            courseId,
            moduleId,
            courseName,
            moduleName
          });
          setShowExistingQuestions(true);
          setSuccess(`Loaded ${testResponse.data.questions.length} existing questions`);
          setTimeout(() => setSuccess(''), 3000);
        } else {
          // If test endpoint doesn't exist or returns no data, try getting module
          const moduleResponse = await biologyAPI.getModule(courseId, moduleId);
          console.log('Module API response:', moduleResponse);
          
          if (moduleResponse && moduleResponse.success && moduleResponse.data && moduleResponse.data.test) {
            setExistingTest({
              ...moduleResponse.data.test,
              courseId,
              moduleId,
              courseName,
              moduleName
            });
            setShowExistingQuestions(true);
            setSuccess(`Loaded ${moduleResponse.data.test.questions?.length || 0} existing questions from module`);
            setTimeout(() => setSuccess(''), 3000);
          } else {
            setExistingTest(null);
            setShowExistingQuestions(false);
          }
        }
      } catch (testErr) {
        console.log('Test endpoint not available, trying module:', testErr);
        
        // Fallback to module endpoint
        const moduleResponse = await biologyAPI.getModule(courseId, moduleId);
        
        if (moduleResponse && moduleResponse.success && moduleResponse.data && moduleResponse.data.test) {
          setExistingTest({
            ...moduleResponse.data.test,
            courseId,
            moduleId,
            courseName,
            moduleName
          });
          setShowExistingQuestions(true);
          setSuccess(`Loaded ${moduleResponse.data.test.questions?.length || 0} existing questions from module`);
          setTimeout(() => setSuccess(''), 3000);
        } else {
          setExistingTest(null);
          setShowExistingQuestions(false);
          setSuccess('No existing test found. You can create a new one.');
          setTimeout(() => setSuccess(''), 3000);
        }
      }
    } catch (err) {
      console.error('Failed to load existing test:', err);
      setExistingTest(null);
      setShowExistingQuestions(false);
      setError('Could not load existing test. You can create a new one.');
      setTimeout(() => setError(''), 3000);
    } finally {
      setIsLoadingExistingTest(false);
    }
  };

  // Handle course selection
  const handleCourseSelect = async (course) => {
    setTest(prev => ({
      ...prev,
      courseId: course.id,
      courseName: course.title,
      moduleId: '',
      moduleName: ''
    }));
    setShowCourseDropdown(false);
    setCourseSearch('');
    setModuleSearch('');
    
    // Load modules for selected course
    await loadModulesFromCourse(course.id);
    
    // Clear existing test
    setExistingTest(null);
    setShowExistingQuestions(false);
  };

  // Handle module selection
  const handleModuleSelect = async (module) => {
    setTest(prev => ({
      ...prev,
      moduleId: module.id,
      moduleName: module.title
    }));
    setShowModuleDropdown(false);
    setModuleSearch('');
    
    // Load existing test for this module
    await loadExistingTest(test.courseId, module.id, test.courseName, module.title);
  };

  // Load existing questions into editor
  const loadExistingIntoEditor = () => {
    if (!existingTest || !existingTest.questions || existingTest.questions.length === 0) {
      setError('No existing questions to load');
      return;
    }

    setTest(prev => ({
      ...prev,
      title: existingTest.title || `${prev.courseName} - ${prev.moduleName} Assessment`,
      questions: [...existingTest.questions]
    }));
    
    setExistingTest(null);
    setShowExistingQuestions(false);
    setSuccess(`Loaded ${existingTest.questions.length} questions into editor`);
    setTimeout(() => setSuccess(''), 3000);
  };

  // Update existing question
  const updateExistingQuestion = async (questionId, updatedQuestion) => {
    if (!test.courseId || !test.moduleId) {
      setError('Please select a course and module first');
      return;
    }

    try {
      // Update question via API
      await biologyAPI.updateTestQuestion(
        test.courseId,
        test.moduleId,
        questionId,
        updatedQuestion
      );
      
      // Update local state
      setExistingTest(prev => ({
        ...prev,
        questions: prev.questions.map(q => 
          q.id === questionId ? { ...q, ...updatedQuestion } : q
        )
      }));
      
      setSuccess('Question updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to update question:', err);
      setError('Failed to update question');
    }
  };

  // Delete existing question
  const deleteExistingQuestion = async (questionId) => {
    if (!test.courseId || !test.moduleId) {
      setError('Please select a course and module first');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    try {
      // Delete question via API
      await biologyAPI.deleteTestQuestion(
        test.courseId,
        test.moduleId,
        questionId
      );
      
      // Update local state
      setExistingTest(prev => ({
        ...prev,
        questions: prev.questions.filter(q => q.id !== questionId)
      }));
      
      setSuccess('Question deleted successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to delete question:', err);
      setError('Failed to delete question');
    }
  };

  // Filter courses based on search
  const filteredCourses = courses.filter(course =>
    course.title?.toLowerCase().includes(courseSearch.toLowerCase()) ||
    course.description?.toLowerCase().includes(courseSearch.toLowerCase())
  );

  // Filter modules based on search
  const filteredModules = modules.filter(module =>
    module.title?.toLowerCase().includes(moduleSearch.toLowerCase()) ||
    module.description?.toLowerCase().includes(moduleSearch.toLowerCase())
  );

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (courseDropdownRef.current && !courseDropdownRef.current.contains(event.target)) {
        setShowCourseDropdown(false);
      }
      if (moduleDropdownRef.current && !moduleDropdownRef.current.contains(event.target)) {
        setShowModuleDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Validate question
  const validateQuestion = (question) => {
    if (!question.question.trim()) {
      return 'Question text is required';
    }
    
    if (question.options.some(opt => !opt.trim())) {
      return 'All four options are required';
    }
    
    if (question.correctAnswer < 0 || question.correctAnswer > 3) {
      return 'Please select a valid correct answer (0-3)';
    }
    
    return '';
  };

  // Add new question
  const handleAddQuestion = () => {
    const error = validateQuestion(newQuestion);
    if (error) {
      setError(error);
      return;
    }

    setTest(prev => ({
      ...prev,
      questions: [...prev.questions, {
        ...newQuestion,
        id: (prev.questions.length + 1).toString()
      }]
    }));

    // Reset new question form
    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    });
    setError('');
    setSuccess('Question added successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  // Edit question
  const handleEditQuestion = (index) => {
    const question = test.questions[index];
    setNewQuestion({
      question: question.question,
      options: [...question.options],
      correctAnswer: question.correctAnswer
    });
    setEditingIndex(index);
  };

  // Update question
  const handleUpdateQuestion = () => {
    const error = validateQuestion(newQuestion);
    if (error) {
      setError(error);
      return;
    }

    const updatedQuestions = [...test.questions];
    updatedQuestions[editingIndex] = {
      ...newQuestion,
      id: (editingIndex + 1).toString()
    };

    setTest(prev => ({
      ...prev,
      questions: updatedQuestions
    }));

    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    });
    setEditingIndex(null);
    setError('');
    setSuccess('Question updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  // Delete question
  const handleDeleteQuestion = (index) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      const updatedQuestions = test.questions.filter((_, i) => i !== index);
      // Reassign IDs
      const questionsWithNewIds = updatedQuestions.map((q, idx) => ({
        ...q,
        id: (idx + 1).toString()
      }));
      
      setTest(prev => ({
        ...prev,
        questions: questionsWithNewIds
      }));
      
      setSuccess('Question deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  // Handle option change
  const handleOptionChange = (index, value) => {
    const updatedOptions = [...newQuestion.options];
    updatedOptions[index] = value;
    setNewQuestion(prev => ({
      ...prev,
      options: updatedOptions
    }));
  };

  // Save test by updating only the test data
  const handleSaveTest = async () => {
    if (!test.courseId || !test.moduleId) {
      setError('Please select a course and module');
      return;
    }

    if (test.questions.length === 0) {
      setError('Please add at least one question');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Prepare test data
      const testData = {
        title: `${test.courseName} - ${test.moduleName} Assessment`,
        questions: test.questions.map((q, index) => ({
          id: (index + 1).toString(),
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer
        }))
      };

      console.log('Saving test data:', testData);

      // Option 1: Use the dedicated test endpoint
      try {
        const savedTestResponse = await biologyAPI.createOrUpdateTest(
          test.courseId,
          test.moduleId,
          testData
        );
        
        console.log('Test saved via test endpoint:', savedTestResponse);
        
        setSuccess('Test saved successfully!');
      } catch (testErr) {
        console.log('Test endpoint failed, trying module update:', testErr);
        
        // Option 2: If test endpoint fails, try updating the whole module
        const moduleResponse = await biologyAPI.getModule(test.courseId, test.moduleId);
        const moduleData = moduleResponse.data || moduleResponse;
        
        const updatedModule = {
          ...moduleData,
          test: testData
        };
        
        await biologyAPI.updateModule(
          test.courseId,
          test.moduleId,
          updatedModule
        );
        
        setSuccess('Test saved via module update!');
      }

      // Update local state
      setTest(prev => ({
        ...prev,
        title: testData.title,
        questions: testData.questions
      }));

      if (onSave) {
        await onSave({
          ...test,
          ...testData
        });
      }
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to save test:', err);
      setError(`Save failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Download Excel template
  const downloadTemplate = () => {
    const templateData = [
      ['Question', 'Option A', 'Option B', 'Option C', 'Option D', 'Correct Answer (0-3)'],
      ['What is biology?', 'Study of life', 'Study of rocks', 'Study of space', 'Study of numbers', 0],
      ['What is the powerhouse of the cell?', 'Mitochondria', 'Nucleus', 'Ribosome', 'Golgi apparatus', 0]
    ];

    const ws = XLSX.utils.aoa_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'MCQ Template');
    
    // Auto-size columns
    const wscols = [
      { wch: 50 }, // Question
      { wch: 30 }, // Option A
      { wch: 30 }, // Option B
      { wch: 30 }, // Option C
      { wch: 30 }, // Option D
      { wch: 20 }  // Correct Answer
    ];
    ws['!cols'] = wscols;
    
    XLSX.writeFile(wb, 'MCQ_Template.xlsx');
    
    setSuccess('Template downloaded successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  // Handle Excel file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    setUploadProgress(0);
    setError('');

    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        // Validate and process data
        const questions = [];
        let rowIndex = 1; // Skip header row
        
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i];
          if (!row || row.length < 6) continue;

          const question = row[0]?.toString().trim();
          const optionA = row[1]?.toString().trim();
          const optionB = row[2]?.toString().trim();
          const optionC = row[3]?.toString().trim();
          const optionD = row[4]?.toString().trim();
          const correctAnswer = parseInt(row[5]);

          if (!question || !optionA || !optionB || !optionC || !optionD) {
            console.warn(`Skipping row ${i + 1}: Incomplete data`);
            continue;
          }

          if (isNaN(correctAnswer) || correctAnswer < 0 || correctAnswer > 3) {
            console.warn(`Skipping row ${i + 1}: Invalid correct answer`);
            continue;
          }

          questions.push({
            id: (questions.length + 1).toString(),
            question,
            options: [optionA, optionB, optionC, optionD],
            correctAnswer
          });

          // Update progress
          setUploadProgress(Math.round((i / jsonData.length) * 100));
          rowIndex++;
        }

        if (questions.length === 0) {
          throw new Error('No valid questions found in the Excel file');
        }

        // Update test with new questions
        setTest(prev => ({
          ...prev,
          questions: [...prev.questions, ...questions]
        }));

        setSuccess(`Successfully imported ${questions.length} questions from Excel!`);
        setTimeout(() => setSuccess(''), 5000);
      } catch (err) {
        console.error('Error processing Excel file:', err);
        setError(`Error processing Excel file: ${err.message}`);
      } finally {
        setLoading(false);
        setUploadProgress(0);
        // Clear file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    };

    reader.onerror = () => {
      setError('Error reading file. Please try again.');
      setLoading(false);
      setUploadProgress(0);
    };

    reader.readAsArrayBuffer(file);
  };

  // Cancel edit
  const cancelEdit = () => {
    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    });
    setEditingIndex(null);
    setError('');
  };

  // Refresh courses and modules
  const handleRefreshCourses = async () => {
    setIsLoadingCourses(true);
    try {
      await loadCourses();
      if (test.courseId) {
        await loadModulesFromCourse(test.courseId);
      }
      setSuccess('Courses and modules refreshed successfully!');
    } catch (err) {
      setError('Failed to refresh data. Please try again.');
    } finally {
      setIsLoadingCourses(false);
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">MCQ Test Management</h2>
          <p className="text-gray-600">Create, edit and manage multiple choice questions</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleRefreshCourses}
            disabled={isLoadingCourses}
            className="px-3 py-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors flex items-center"
            title="Refresh courses and modules"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingCourses ? 'animate-spin' : ''}`} />
            <span className="ml-1">Refresh</span>
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Success/Error Messages */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl animate-slide-down">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
            <p className="text-red-700 whitespace-pre-line">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl animate-slide-down">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
            <p className="text-green-700">{success}</p>
          </div>
        </div>
      )}

      {/* Course and Module Selection */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Course Dropdown */}
        <div className="relative" ref={courseDropdownRef}>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Select Course *
          </label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCourseDropdown(!showCourseDropdown)}
              className={`w-full px-4 py-3 text-left border-2 rounded-xl flex items-center justify-between transition-all ${
                test.courseId 
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center min-w-0">
                <BookOpen className="w-5 h-5 mr-2 flex-shrink-0" />
                <span className="truncate">
                  {test.courseName || 'Select a course'}
                </span>
              </div>
              <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${
                showCourseDropdown ? 'transform rotate-180' : ''
              }`} />
            </button>

            {showCourseDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto">
                <div className="p-2 border-b">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={courseSearch}
                      onChange={(e) => setCourseSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
                
                {isLoadingCourses ? (
                  <div className="p-4 text-center">
                    <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-gray-500 text-sm mt-2">Loading courses...</p>
                  </div>
                ) : filteredCourses.length === 0 ? (
                  <div className="p-4 text-center text-gray-500">
                    {courseSearch ? 'No courses found' : 'No courses available'}
                  </div>
                ) : (
                  <div className="py-1">
                    {filteredCourses.map(course => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => handleCourseSelect(course)}
                        className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center transition-colors ${
                          test.courseId === course.id ? 'bg-indigo-50 text-indigo-700' : ''
                        }`}
                      >
                        <span className="text-lg mr-2 flex-shrink-0">{course.icon || '📚'}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{course.title}</div>
                          <div className="text-xs text-gray-500 truncate">
                            {course.description || 'No description'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Module Dropdown */}
        <div className="relative" ref={moduleDropdownRef}>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Select Module *
          </label>
          <div className="relative">
            <button
              type="button"
              onClick={() => test.courseId && setShowModuleDropdown(!showModuleDropdown)}
              disabled={!test.courseId}
              className={`w-full px-4 py-3 text-left border-2 rounded-xl flex items-center justify-between transition-all ${
                !test.courseId 
                  ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                  : test.moduleId
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center min-w-0">
                <span className="mr-2">📑</span>
                <span className="truncate">
                  {test.moduleName || (test.courseId ? 'Select a module' : 'Select course first')}
                </span>
              </div>
              <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${
                showModuleDropdown ? 'transform rotate-180' : ''
              }`} />
            </button>

            {showModuleDropdown && test.courseId && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto">
                <div className="p-2 border-b">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search modules..."
                      value={moduleSearch}
                      onChange={(e) => setModuleSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
                
                {isLoadingModules ? (
                  <div className="p-4 text-center">
                    <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-gray-500 text-sm mt-2">Loading modules...</p>
                  </div>
                ) : filteredModules.length === 0 ? (
                  <div className="p-4 text-center text-gray-500">
                    {moduleSearch ? 'No modules found' : 'No modules available for this course'}
                  </div>
                ) : (
                  <div className="py-1">
                    {filteredModules.map(module => (
                      <button
                        key={module.id}
                        type="button"
                        onClick={() => handleModuleSelect(module)}
                        className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center transition-colors ${
                          test.moduleId === module.id ? 'bg-indigo-50 text-indigo-700' : ''
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{module.title}</div>
                          <div className="text-xs text-gray-500 truncate">
                            {module.description || 'No description'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Existing Test Section */}
      {showExistingQuestions && existingTest && existingTest.questions && existingTest.questions.length > 0 && (
        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl animate-slide-down">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Eye className="w-5 h-5 text-yellow-600 mr-2" />
              <h3 className="font-semibold text-yellow-800">
                Existing Test Found ({existingTest.questions.length} questions)
              </h3>
            </div>
            <button
              onClick={() => setShowExistingQuestions(false)}
              className="text-yellow-600 hover:text-yellow-800"
            >
              <EyeOff className="w-5 h-5" />
            </button>
          </div>
          
          <div className="mb-4">
            <p className="text-yellow-700 text-sm mb-3">
              Found existing test for: <strong>{test.courseName}</strong> → <strong>{test.moduleName}</strong>
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={loadExistingIntoEditor}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors flex items-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Load into Editor ({existingTest.questions.length})
              </button>
              <button
                onClick={() => setShowExistingQuestions(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Keep Current Questions
              </button>
            </div>
          </div>

          {/* Display existing questions */}
          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {existingTest.questions.map((question, index) => (
              <div key={question.id || index} className="border border-yellow-200 rounded-lg p-3 bg-white">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded-full mr-2">
                        Q{index + 1}
                      </span>
                      <p className="text-sm font-medium text-gray-800">{question.question}</p>
                    </div>
                    
                    <div className="space-y-1 ml-6">
                      {question.options.map((option, optIndex) => (
                        <div key={optIndex} className={`flex items-center text-xs ${
                          optIndex === question.correctAnswer 
                            ? 'text-green-600 font-medium' 
                            : 'text-gray-600'
                        }`}>
                          <span className={`w-4 h-4 flex items-center justify-center rounded-full mr-2 ${
                            optIndex === question.correctAnswer 
                              ? 'bg-green-500 text-white' 
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {String.fromCharCode(65 + optIndex)}
                          </span>
                          <span className="truncate">{option}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-1 ml-2">
                    <button
                      onClick={() => {
                        // Load this single question into editor
                        setNewQuestion({
                          question: question.question,
                          options: [...question.options],
                          correctAnswer: question.correctAnswer
                        });
                        setShowExistingQuestions(false);
                        setSuccess('Question loaded into editor');
                        setTimeout(() => setSuccess(''), 2000);
                      }}
                      className="p-1 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded"
                      title="Edit this question"
                    >
                      <Edit className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => deleteExistingQuestion(question.id || index.toString())}
                      className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                      title="Delete this question"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Loading indicator for existing test */}
      {isLoadingExistingTest && (
        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-center justify-center">
            <Loader2 className="w-5 h-5 text-blue-500 animate-spin mr-2" />
            <p className="text-blue-700">Loading existing test questions...</p>
          </div>
        </div>
      )}

      {/* Excel Import Section */}
      <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h3 className="font-semibold text-blue-800 mb-4 flex items-center">
          <FileSpreadsheet className="w-5 h-5 mr-2" />
          Excel Import
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <button
              onClick={downloadTemplate}
              className="w-full px-4 py-3 bg-white border-2 border-blue-500 text-blue-600 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Template
            </button>
            <p className="text-xs text-blue-600 mt-2 text-center">
              Get Excel template with sample format
            </p>
          </div>
          
          <div>
            <div className="relative">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".xlsx,.xls,.csv"
                className="hidden"
                id="excel-upload"
              />
              <label
                htmlFor="excel-upload"
                className="w-full px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center cursor-pointer"
              >
                <Upload className="w-5 h-5 mr-2" />
                Import from Excel
              </label>
            </div>
            <p className="text-xs text-blue-600 mt-2 text-center">
              Upload Excel file with questions
            </p>
          </div>
        </div>

        {uploadProgress > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-blue-700 mb-1">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Question Form */}
      <div className="mb-8 p-4 bg-gray-50 border border-gray-200 rounded-xl">
        <h3 className="font-semibold text-gray-800 mb-4">
          {editingIndex !== null ? `Edit Question ${editingIndex + 1}` : 'Add New Question'}
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Question Text *
            </label>
            <textarea
              value={newQuestion.question}
              onChange={(e) => setNewQuestion(prev => ({ ...prev, question: e.target.value }))}
              placeholder="Enter your question here..."
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Options *
            </label>
            <div className="space-y-2">
              {newQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <span className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold flex-shrink-0 ${
                    index === newQuestion.correctAnswer 
                      ? 'bg-green-100 text-green-700 border-2 border-green-500' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setNewQuestion(prev => ({ ...prev, correctAnswer: index }))}
                    className={`px-3 py-1 rounded-lg text-sm font-medium flex-shrink-0 ${
                      index === newQuestion.correctAnswer 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {index === newQuestion.correctAnswer ? '✓ Correct' : 'Set Correct'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            {editingIndex !== null ? (
              <>
                <button
                  onClick={handleUpdateQuestion}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors flex items-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Update Question
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={handleAddQuestion}
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Question
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-800">
              Current Questions ({test.questions.length})
            </h3>
            {test.courseName && test.moduleName && (
              <p className="text-sm text-gray-500">
                For: {test.courseName} → {test.moduleName}
              </p>
            )}
          </div>
          <span className="text-sm text-gray-500">
            {test.questions.length} questions in editor
          </span>
        </div>

        {test.questions.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
            <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No questions yet. Add questions, import from Excel, or load existing test.</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {test.questions.map((question, index) => (
              <div key={question.id || index} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full mr-3">
                        Q{index + 1}
                      </span>
                      <h4 className="font-medium text-gray-800">{question.question}</h4>
                    </div>
                    
                    <div className="space-y-2 ml-8">
                      {question.options.map((option, optIndex) => (
                        <div key={optIndex} className={`flex items-center ${
                          optIndex === question.correctAnswer 
                            ? 'text-green-700 font-medium bg-green-50 px-3 py-2 rounded-lg' 
                            : 'text-gray-600'
                        }`}>
                          <span className={`w-6 h-6 flex items-center justify-center rounded-full mr-3 flex-shrink-0 ${
                            optIndex === question.correctAnswer 
                              ? 'bg-green-500 text-white' 
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {String.fromCharCode(65 + optIndex)}
                          </span>
                          <span className="flex-1">{option}</span>
                          {optIndex === question.correctAnswer && (
                            <span className="ml-2 text-green-500 text-sm flex-shrink-0">✓ Correct Answer</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4 flex-shrink-0">
                    <button
                      onClick={() => handleEditQuestion(index)}
                      className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit question"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteQuestion(index)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleSaveTest}
          disabled={loading || !test.courseId || !test.moduleId || test.questions.length === 0}
          className={`px-6 py-3 rounded-xl font-semibold text-white transition-colors flex items-center ${
            loading || !test.courseId || !test.moduleId || test.questions.length === 0
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Test to Module
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MCQManager;