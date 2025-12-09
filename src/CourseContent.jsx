import React, { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  BookOpen,
  Home,
  ChevronRight,
  Bell,
  Settings,
  User,
  CheckCircle,
  PlayCircle,
  Award,
  BarChart3,
  Download,
  Printer,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import biologyAPI from "../src/api/api"; // Adjust import path as needed
import { useAuth } from "./context/AuthContext";
import {
  saveUserProgress,
  getUserProgress,
  getLastAccessedPosition,
  markTopicComplete,
  markModuleComplete,
} from "./services/progressService";

const CourseContent = ({ selectedCourse, darkMode, setDarkMode, onBackToCourses }) => {
  const { user, isAuthenticated } = useAuth();
  const [modules, setModules] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [contentScrolled, setContentScrolled] = useState(false);
  const [activeModuleTest, setActiveModuleTest] = useState(null);
  const [testAnswers, setTestAnswers] = useState({});
  const [testSubmitted, setTestSubmitted] = useState({});
  const [testScores, setTestScores] = useState({});
  const [showCertificate, setShowCertificate] = useState(false);
  const [courseCompleted, setCourseCompleted] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progressData, setProgressData] = useState({});

  // Load saved progress from Appwrite when user/course changes or when admin is impersonating
  useEffect(() => {
    const impersonatedEmail = localStorage.getItem('adminImpersonateEmail');
    if ((isAuthenticated && user?.email && selectedCourse?.data?.id) || (impersonatedEmail && selectedCourse?.data?.id)) {
      loadSavedProgress();
    }
  }, [isAuthenticated, user?.email, selectedCourse?.data?.id]);

  const loadSavedProgress = async () => {
    try {
      const impersonatedEmail = localStorage.getItem('adminImpersonateEmail');
      let lastPosition = null;

      if (impersonatedEmail) {
        // Admin impersonation: fetch progress by email
        try {
          const progressByEmail = await getProgressByEmail(impersonatedEmail, selectedCourse.data.id);
          if (progressByEmail) {
            lastPosition = {
              completedModules: progressByEmail.completedModules || [],
              completedTopics: progressByEmail.completedTopics || [],
              lastAccessedModule: progressByEmail.lastAccessedModule,
              lastAccessedTopic: progressByEmail.lastAccessedTopic,
            };
            // set a visible student name
            setStudentName(impersonatedEmail);
          }
        } catch (err) {
          console.error('Error loading progress for impersonated email:', err);
        }
      } else {
        lastPosition = await getLastAccessedPosition(
          user.$id || user.email,
          selectedCourse.data.id
        );
      }
      if (lastPosition) {
        setProgressData({
          completedModules: lastPosition.completedModules || [],
          completedTopics: lastPosition.completedTopics || [],
          lastAccessedModule: lastPosition.lastAccessedModule,
          lastAccessedTopic: lastPosition.lastAccessedTopic,
        });
        console.log("Loaded saved progress:", lastPosition);
      }
    } catch (error) {
      console.error("Error loading saved progress:", error);
    }
  };

  // Initialize student name
  useEffect(() => {
    // Prefer authenticated user's name, then localStorage, then placeholder
    const savedName = localStorage.getItem('student_name');
    if (user && user.name) {
      setStudentName(user.name);
    } else if (savedName) {
      setStudentName(savedName);
    } else {
      setStudentName("Your Name");
    }
  }, []);

  // Update student name in localStorage when it changes
  useEffect(() => {
    if (studentName) {
      localStorage.setItem('student_name', studentName);
    }
  }, [studentName]);

  // Load course data and progress from API
  useEffect(() => {
    if (selectedCourse?.data?.id) {
      loadCourseData();
      loadProgressData();
    }
  }, [selectedCourse]);

  const loadCourseData = async () => {
    if (!selectedCourse?.data?.id) return;
    
    setLoading(true);
    setError(null);
    try {
      // Fetch modules from API
      const modulesResponse = await biologyAPI.getModules(selectedCourse.data.id);
      const courseModules = modulesResponse.data || [];

      // Fetch topics for each module
      const modulesWithTopics = await Promise.all(
        courseModules.map(async (module) => {
          try {
            const topicsResponse = await biologyAPI.getTopics(selectedCourse.data.id, module.id);
            const topics = topicsResponse.data || [];
            
            return {
              ...module,
              id: typeof module.id === 'string' ? parseInt(module.id) : module.id,
              expanded: false,
              topics: topics.map((topic) => ({
                ...topic,
                uniqueId: `${module.id}-${topic.id}`,
                originalId: topic.id,
                // Ensure completed status is boolean
                completed: Boolean(topic.completed)
              }))
            };
          } catch (error) {
            console.error(`Error loading topics for module ${module.id}:`, error);
            return {
              ...module,
              id: typeof module.id === 'string' ? parseInt(module.id) : module.id,
              expanded: false,
              topics: []
            };
          }
        })
      );

      setModules(modulesWithTopics);
      
      // Apply saved progress to modules (restore completed topics)
      if (progressData.completedTopics && progressData.completedTopics.length > 0) {
        const updatedModules = modulesWithTopics.map((module) => ({
          ...module,
          topics: module.topics.map((topic) => ({
            ...topic,
            completed: progressData.completedTopics.includes(String(topic.id)) || progressData.completedTopics.includes(topic.id) || topic.completed
          }))
        }));
        setModules(updatedModules);
        console.log("Applied saved progress to modules");
      }
      
      // Load test scores from localStorage as fallback
      const savedScores = localStorage.getItem(`test_scores_${selectedCourse.data.id}`);
      if (savedScores) {
        setTestScores(JSON.parse(savedScores));
      }

    } catch (error) {
      console.error('Error loading course data:', error);
      setError('Failed to load course data. Please try again.');
      // Fallback to local data if API fails
      initializeLocalData();
    } finally {
      setLoading(false);
    }
  };

  const loadProgressData = async () => {
    if (!selectedCourse?.data?.id) return;

    try {
      // Check if course was already completed
      const savedCompletion = localStorage.getItem(`course_completed_${selectedCourse.data.id}`);
      if (savedCompletion) {
        setCourseCompleted(JSON.parse(savedCompletion));
      }

      // Load test scores
      const savedScores = localStorage.getItem(`test_scores_${selectedCourse.data.id}`);
      if (savedScores) {
        setTestScores(JSON.parse(savedScores));
      }
    } catch (error) {
      console.error('Error loading progress data:', error);
    }
  };

  const initializeLocalData = () => {
    if (selectedCourse?.data?.modules) {
      const courseModules = selectedCourse.data.modules.map((module) => ({
        ...module,
        id: typeof module.id === 'string' ? parseInt(module.id) : module.id,
        expanded: false,
        topics: module.topics.map((topic) => ({
          ...topic,
          uniqueId: `${module.id}-${topic.id}`,
          originalId: topic.id,
          completed: Boolean(topic.completed)
        }))
      }));
      setModules(courseModules);
    }
  };

  // Save progress to API, Appwrite, and localStorage
  const saveProgress = async (courseId, moduleId, topicId, completed) => {
    try {
      // Update via API
      await biologyAPI.markTopicComplete(courseId, moduleId, topicId, completed);
      
      // Save to Appwrite if user is authenticated
      if (isAuthenticated && user?.$id) {
        await markTopicComplete(user.$id, courseId, moduleId, topicId);
      }
      
      // Also save to localStorage as backup
      const progressKey = `topic_progress_${courseId}_${moduleId}_${topicId}`;
      localStorage.setItem(progressKey, JSON.stringify({
        completed,
        timestamp: new Date().toISOString()
      }));
    } catch (error) {
      console.error('Error saving progress:', error);
      // Fallback to localStorage only
      const progressKey = `topic_progress_${courseId}_${moduleId}_${topicId}`;
      localStorage.setItem(progressKey, JSON.stringify({
        completed,
        timestamp: new Date().toISOString()
      }));
    }
  };

  // Check if all modules are completed whenever modules or test scores change
  useEffect(() => {
    if (selectedCourse?.data?.id && modules.length > 0) {
      const allCompleted = modules.every(module => {
        const allTopicsCompleted = module.topics.every(topic => topic.completed);
        const testPassed = testScores[module.id] >= 75;
        return allTopicsCompleted && testPassed;
      });
      
      if (allCompleted && !courseCompleted) {
        setCourseCompleted(true);
        localStorage.setItem(`course_completed_${selectedCourse.data.id}`, JSON.stringify(true));
        // Automatically show certificate when the course becomes complete
        setShowCertificate(true);
      }
    }
  }, [modules, testScores, selectedCourse, courseCompleted]);

  const handleBackToCourses = () => {
    if (onBackToCourses) {
      onBackToCourses();
    }
  };

  const toggleModule = (moduleId) => {
    setModules(
      modules.map((module) =>
        module.id === moduleId
          ? { ...module, expanded: !module.expanded }
          : module
      )
    );
  };

  const toggleTopicCompletion = async (moduleId, topicUniqueId) => {
    const module = modules.find(m => m.id === moduleId);
    const topic = module?.topics.find(t => t.uniqueId === topicUniqueId);
    
    if (!topic || !selectedCourse?.data?.id) return;

    const newCompletedStatus = !topic.completed;
    
    // Optimistic update
    setModules(
      modules.map((module) =>
        module.id === moduleId
          ? {
              ...module,
              topics: module.topics.map((topic) =>
                topic.uniqueId === topicUniqueId
                  ? { ...topic, completed: newCompletedStatus }
                  : topic
              ),
            }
          : module
      )
    );

    // Save to API
    try {
      await saveProgress(selectedCourse.data.id, moduleId, topic.originalId, newCompletedStatus);
    } catch (error) {
      console.error('Error updating topic completion:', error);
      // Revert on error
      setModules(
        modules.map((module) =>
          module.id === moduleId
            ? {
                ...module,
                topics: module.topics.map((topic) =>
                  topic.uniqueId === topicUniqueId
                    ? { ...topic, completed: !newCompletedStatus }
                    : topic
                ),
              }
            : module
        )
      );
    }
  };

  const handleTopicClick = (moduleId, topicUniqueId) => {
    setSelectedTopic(topicUniqueId);
    setActiveModuleTest(null);
    setShowCertificate(false);
    
    // Check if topic is already completed
    const module = modules.find(m => m.id === moduleId);
    const topic = module?.topics.find(t => t.uniqueId === topicUniqueId);
    
    if (topic?.completed) {
      setContentScrolled(true);
    } else {
      setContentScrolled(false);
    }
  };

  const handleModuleTestClick = (moduleId) => {
    setActiveModuleTest(moduleId);
    setSelectedTopic(null);
    setShowCertificate(false);
    if (!testAnswers[moduleId]) {
      setTestAnswers((prev) => ({
        ...prev,
        [moduleId]: {},
      }));
    }
  };

  const handleTestAnswer = (moduleId, questionId, answerIndex) => {
    setTestAnswers((prev) => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        [questionId]: answerIndex,
      },
    }));
  };

  const submitTest = async (moduleId) => {
    const module = modules.find((m) => m.id === moduleId);
    const userAnswers = testAnswers[moduleId] || {};
    let correct = 0;

    module.test.questions.forEach((question) => {
      if (userAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });

    const score = Math.round((correct / module.test.questions.length) * 100);
    
    // Update state
    setTestScores((prev) => ({
      ...prev,
      [moduleId]: score,
    }));
    setTestSubmitted((prev) => ({
      ...prev,
      [moduleId]: true,
    }));

    // Save score to localStorage
    localStorage.setItem(`test_scores_${selectedCourse.data.id}`, JSON.stringify({
      ...testScores,
      [moduleId]: score
    }));

    if (score >= 75) {
      // Mark all topics as completed via API
      try {
        await Promise.all(
          module.topics.map(topic =>
            saveProgress(selectedCourse.data.id, moduleId, topic.originalId, true)
          )
        );

        // Update local state
        setModules(
          modules.map((module) =>
            module.id === moduleId
              ? {
                  ...module,
                  topics: module.topics.map((topic) => ({
                    ...topic,
                    completed: true,
                  })),
                }
              : module
          )
        );
      } catch (error) {
        console.error('Error updating topics after test:', error);
      }
    }
  };

  const viewCertificate = () => {
    setShowCertificate(true);
    setSelectedTopic(null);
    setActiveModuleTest(null);
  };

  const closeCertificate = () => {
    setShowCertificate(false);
  };

  const printCertificate = () => {
    // Focus on certificate container and trigger print
    const certificateElement = document.querySelector('.certificate-container');
    if (certificateElement) {
      const printWindow = window.open('', '', 'height=600,width=800');
      printWindow.document.write(certificateElement.outerHTML);
      printWindow.document.write(`
        <style>
          body { margin: 20px; font-family: Arial, sans-serif; }
          .certificate-container { border: 4px solid #f59e0b; padding: 40px; }
          @media print {
            body { margin: 0; }
            .certificate-container { border: 4px solid #f59e0b; }
          }
        </style>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => printWindow.print(), 250);
    }
  };

  const downloadCertificate = async () => {
    try {
      setLoading(true);
      
      // Get certificate element
      const certificateElement = document.querySelector('.certificate-container');
      if (!certificateElement) {
        showNotification('Certificate element not found', 'error');
        return;
      }

      // Use html2pdf to generate PDF
      const element = certificateElement.cloneNode(true);
      
      // Add print-friendly styles
      element.style.padding = '40px';
      element.style.backgroundColor = '#ffffff';
      element.style.border = '4px solid #f59e0b';
      
      // Create PDF options
      const opt = {
        margin: 10,
        filename: `Certificate-${selectedCourse.data.title.replace(/\s+/g, '_')}-${studentName.replace(/\s+/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
      };

      // Dynamically import html2pdf
      const html2pdf = (await import('html2pdf.js')).default;
      
      // Generate and download PDF
      html2pdf().set(opt).from(element).save();
      
      showNotification('Certificate downloaded successfully!', 'success');
    } catch (error) {
      console.error('Error downloading certificate:', error);
      showNotification('Failed to download certificate. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const retakeTest = (moduleId) => {
    setTestAnswers((prev) => ({
      ...prev,
      [moduleId]: {},
    }));
    setTestSubmitted((prev) => ({
      ...prev,
      [moduleId]: false,
    }));
    setTestScores((prev) => ({
      ...prev,
      [moduleId]: null,
    }));
    setShowCertificate(false);
  };

  const getSelectedTopicData = () => {
    for (let module of modules) {
      const topic = module.topics.find((t) => t.uniqueId === selectedTopic);
      if (topic) {
        return { ...topic, moduleId: module.id };
      }
    }
    return null;
  };

  const getActiveModule = () => {
    return modules.find((m) => m.id === activeModuleTest);
  };

  const handleScroll = (e) => {
    const element = e.target;
    const scrollPercentage =
      (element.scrollTop / (element.scrollHeight - element.clientHeight)) * 100;

    if (scrollPercentage >= 90 && !contentScrolled && selectedTopic) {
      const topicData = getSelectedTopicData();
      if (topicData && topicData.moduleId) {
        const module = modules.find(m => m.id === topicData.moduleId);
        const topic = module?.topics.find(t => t.uniqueId === selectedTopic);
        
        // Only mark as complete if not already completed
        if (topic && !topic.completed) {
          setContentScrolled(true);
          toggleTopicCompletion(topicData.moduleId, selectedTopic);
        }
      }
    }
  };

  const calculateModuleProgress = (topics) => {
    const completed = topics.filter((t) => t.completed).length;
    const total = topics.length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const calculateCourseProgress = () => {
    if (!selectedCourse?.data?.id) return 0;

    let totalTopics = 0;
    let completedTopics = 0;

    modules.forEach((module) => {
      totalTopics += module.topics.length;
      completedTopics += module.topics.filter((t) => t.completed).length;
    });

    return totalTopics > 0
      ? Math.round((completedTopics / totalTopics) * 100)
      : 0;
  };

  const getCompletedModulesCount = () => {
    return modules.filter((module) => {
      const allTopicsCompleted = module.topics.every(topic => topic.completed);
      const testPassed = testScores[module.id] >= 75;
      return allTopicsCompleted && testPassed;
    }).length;
  };

  const getTotalCertificates = () => {
    return courseCompleted ? 1 : 0;
  };

  const isModuleFullyCompleted = (module) => {
    const allTopicsCompleted = module.topics.every(topic => topic.completed);
    const testPassed = testScores[module.id] >= 75;
    return allTopicsCompleted && testPassed;
  };

  const showNotification = (message, type = 'info') => {
    // Simple notification implementation
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
      type === 'success' ? 'bg-green-500 text-white' : 
      type === 'error' ? 'bg-red-500 text-white' : 
      'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      document.body.removeChild(notification);
    }, 3000);
  };

  const renderCertificate = () => {
    if (!courseCompleted) return null;

    const completedModulesCount = getCompletedModulesCount();
    const totalModules = modules.length;

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-lg border border-yellow-200 dark:border-yellow-700 p-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
            🎉 Course Completion Certificate
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Congratulations! You have successfully completed the entire course "{selectedCourse.data.title}" with all {totalModules} modules.
          </p>
        </div>

        {/* Certificate Design */}
        <div className="certificate-container bg-white dark:bg-gray-800 border-4 border-yellow-500 dark:border-yellow-600 rounded-xl p-8 text-center shadow-2xl">
          <div className="border-2 border-dashed border-yellow-400 dark:border-yellow-500 rounded-lg p-8">
            {/* Certificate Header */}
            <div className="mb-6">
              <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                Certificate of Completion
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                This certifies that
              </p>
            </div>

            {/* Student Name - Dynamic */}
            <div className="my-6">
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="text-3xl font-bold text-gray-800 dark:text-white mb-2 bg-transparent border-none text-center w-full focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
                placeholder="Enter your name"
              />
              <p className="text-gray-600 dark:text-gray-400">
                has successfully completed the entire course
              </p>
            </div>

            {/* Course Details */}
            <div className="my-6">
              <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                {selectedCourse.data.title}
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                Completed all {totalModules} modules with excellence
              </p>
              <div className="flex justify-center items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
                <div>
                  <strong>Modules Completed:</strong> {completedModulesCount}/{totalModules}
                </div>
                <div>
                  <strong>Date:</strong> {new Date().toLocaleDateString()}
                </div>
                <div>
                  <strong>Course ID:</strong> {selectedCourse.data.id}
                </div>
              </div>
            </div>

            {/* Module Completion Details */}
            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Modules Completed:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-left">
                {modules.map((module, index) => (
                  <div key={module.id} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {index + 1}. {module.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signatures */}
            <div className="mt-8 pt-6 border-t border-gray-300 dark:border-gray-600">
              <div className="flex justify-between items-center">
                <div className="text-center">
                  <div className="h-12 border-b-2 border-gray-400 dark:border-gray-500 w-32 mx-auto mb-2"></div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Instructor Signature</p>
                </div>
                <div className="text-center">
                  <div className="h-12 border-b-2 border-gray-400 dark:border-gray-500 w-32 mx-auto mb-2"></div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Actions */}
        <div className="flex justify-center gap-4">
          <button
            onClick={downloadCertificate}
            disabled={loading}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {loading ? 'Generating...' : 'Download PDF'}
          </button>
          <button
            onClick={printCertificate}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Print Certificate
          </button>
          <button
            onClick={closeCertificate}
            className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
          >
            Back to Course
          </button>
        </div>
      </div>
    );
  };

  const renderTopicContent = (topicData) => {
    if (!topicData || !topicData.content) return null;

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 rounded-lg border border-blue-200 dark:border-blue-700 p-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
            {topicData.title}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg">
            {topicData.content.main}
          </p>
        </div>

        <div className="prose max-w-none dark:prose-invert">
          {topicData.content.sections &&
            topicData.content.sections.map((section, index) => (
              <div key={index} className="mb-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {section.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {section.content}
                </p>
                
                {/* Image Section */}
                {section.image && (
                  <div className="mb-4">
                    <img 
                      src={section.image} 
                      alt={section.title}
                      className="rounded-lg shadow-md w-full max-w-2xl mx-auto"
                    />
                  </div>
                )}
                
                {/* Video Section */}
                {section.video && (
                  <div className="mb-4">
                    <div className="aspect-w-16 aspect-h-9">
                      <iframe
                        src={section.video.replace("watch?v=", "embed/")}
                        title={section.title}
                        className="w-full h-64 rounded-lg shadow-md"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}
              </div>
            ))}

          <div className="bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-500 dark:border-yellow-600 p-4 rounded mt-6">
            <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
              Key Takeaway
            </h4>
            
            <p className="text-yellow-800 dark:text-yellow-200 text-sm">
              This topic emphasizes practical applications. Consider how you can
              implement these concepts in your daily life.
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-900 border-l-4 border-green-500 dark:border-green-600 p-6 rounded mt-6">
            <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
              🎉 You've reached the end!
            </h3>
            <p className="text-green-800 dark:text-green-200">
              Excellent work reading through all the content! This topic will be
              automatically marked as complete with a green checkmark.
            </p>
          </div>

          <div className="h-20"></div>
        </div>
      </div>
    );
  };

  const renderTest = (module) => {
    const moduleTest = module.test;
    const userAnswers = testAnswers[module.id] || {};
    const submitted = testSubmitted[module.id];
    const score = testScores[module.id];
    const isModuleComplete = isModuleFullyCompleted(module);

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900 dark:to-indigo-900 rounded-lg border border-purple-200 dark:border-purple-700 p-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
            {moduleTest.title}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Test your knowledge of {module.title}. Answer all questions to
            complete the assessment.
            {!submitted && (
              <span className="block mt-2 text-sm font-semibold">
                Questions: {moduleTest.questions.length} | Passing Score: 75%
              </span>
            )}
          </p>
          {submitted && (
            <div
              className={`p-4 rounded-lg ${
                score >= 75
                  ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                  : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
              }`}
            >
              <p className="font-semibold">
                Your score: {score}% {score >= 75 ? "🎉" : "💪"}
              </p>
              <p className="text-sm mt-1">
                {score >= 75
                  ? "Excellent! You have successfully completed this module."
                  : "Keep studying and try again to improve your score."}
              </p>
              {/* Only show certificate button when ALL modules are completed */}
              {courseCompleted && (
                <div className="mt-3 p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                  <p className="text-yellow-800 dark:text-yellow-200 font-semibold">
                    🎊 Congratulations! You've completed the entire course!
                  </p>
                  <button
                    onClick={viewCertificate}
                    className="mt-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <Award className="w-4 h-4" />
                    View Course Certificate
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-6">
          {moduleTest.questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                {index + 1}. {question.question}
              </h3>
              <div className="space-y-3">
                {question.options.map((option, optionIndex) => {
                  const isSelected = userAnswers[question.id] === optionIndex;
                  const isCorrect = optionIndex === question.correctAnswer;
                  const showResults = submitted;

                  let optionStyle =
                    "p-3 rounded-lg border-2 cursor-pointer transition-all ";

                  if (showResults) {
                    if (isCorrect) {
                      optionStyle +=
                        "bg-green-100 dark:bg-green-900 border-green-500 dark:border-green-600 text-green-800 dark:text-green-200";
                    } else if (isSelected && !isCorrect) {
                      optionStyle +=
                        "bg-red-100 dark:bg-red-900 border-red-500 dark:border-red-600 text-red-800 dark:text-red-200";
                    } else {
                      optionStyle +=
                        "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300";
                    }
                  } else {
                    optionStyle += isSelected
                      ? "bg-blue-50 dark:bg-blue-900 border-blue-500 dark:border-blue-600 text-blue-800 dark:text-blue-200"
                      : "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500";
                  }

                  return (
                    <div
                      key={optionIndex}
                      className={optionStyle}
                      onClick={() =>
                        !submitted &&
                        handleTestAnswer(module.id, question.id, optionIndex)
                      }
                    >
                      <div className="flex items-center">
                        <div
                          className={`w-4 h-4 rounded-full border-2 mr-3 ${
                            showResults
                              ? isCorrect
                                ? "bg-green-500 border-green-500"
                                : isSelected
                                ? "bg-red-500 border-red-500"
                                : "border-gray-400"
                              : isSelected
                              ? "bg-blue-500 border-blue-500"
                              : "border-gray-400"
                          }`}
                        ></div>
                        {option}
                        {showResults && isCorrect && (
                          <span className="w-4 h-4 ml-2 text-green-600 dark:text-green-400">
                            ✓
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {!submitted ? (
          <div className="flex justify-center">
            <button
              onClick={() => submitTest(module.id)}
              disabled={
                Object.keys(userAnswers).length !== moduleTest.questions.length
              }
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
            >
              Submit Test ({Object.keys(userAnswers).length}/
              {moduleTest.questions.length})
            </button>
          </div>
        ) : (
          <div className="flex justify-center gap-4">
            <button
              onClick={() => retakeTest(module.id)}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
            >
              Retake Test
            </button>
            <button
              onClick={() => setActiveModuleTest(null)}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              Back to Topics
            </button>
          </div>
        )}
      </div>
    );
  };

  // Loading state
  if (loading && modules.length === 0) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading course content...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && modules.length === 0) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Error Loading Course</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={loadCourseData}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const courseProgress = calculateCourseProgress();
  const completedModules = getCompletedModulesCount();
  const totalCertificates = getTotalCertificates();
  const allModulesCompleted = completedModules === modules.length;

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header Section */}
      <div className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBackToCourses}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg font-semibold transition-colors"
              >
                <Home className="w-4 h-4" />
                <Link to={'/courses'}>Back to Courses</Link>
              </button>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                  {selectedCourse.data.title}
                </h1>
                {/* Only show certified badge when course is completed */}
                {courseCompleted && (
                  <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900 px-2 py-1 rounded-full">
                    <Award className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                    <span className="text-xs font-semibold text-yellow-700 dark:text-yellow-300">
                      Certified
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Only show certificate button in header when course is completed */}
              {courseCompleted && (
                <button
                  onClick={viewCertificate}
                  className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  View Certificate
                </button>
              )}
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of the component remains the same... */}
      {/* (The sidebar and main content area code remains unchanged from your original) */}
      
      {/* Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto mt-16">
        <div className="p-6">
          {/* Course Progress Overview */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white mb-6">
            <h2 className="text-lg font-bold mb-4">Course Progress</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Overall Progress</span>
                <span className="text-2xl font-bold">{courseProgress}%</span>
              </div>
              <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-white transition-all duration-300"
                  style={{ width: `${courseProgress}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-sm font-semibold">Modules</span>
                  </div>
                  <div className="text-lg font-bold">
                    {completedModules}/{modules.length}
                  </div>
                  <div className="text-xs text-blue-200">Completed</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-semibold">Certificate</span>
                  </div>
                  <div className="text-lg font-bold">{totalCertificates}</div>
                  <div className="text-xs text-blue-200">Earned</div>
                </div>
              </div>
            </div>

            {allModulesCompleted && !courseCompleted && (
              <div className="mt-4 p-3 bg-yellow-500 bg-opacity-20 rounded-lg border border-yellow-400">
                <p className="text-yellow-100 text-sm text-center">
                  Complete all module tests to get your certificate!
                </p>
              </div>
            )}

            {/* Only show certificate section when course is completed */}
            {courseCompleted && (
              <div className="mt-4 p-3 bg-green-500 bg-opacity-20 rounded-lg border border-green-400">
                <p className="text-green-100 text-sm text-center font-semibold">
                  🎉 Course Completed! Certificate Available
                </p>
                <button
                  onClick={viewCertificate}
                  className="w-full mt-2 px-3 py-2  bg-opacity-20 hover:bg-opacity-30 text-green rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Award className="w-4 h-4 " />
                  View Certificate
                </button>
              </div>
            )}
          </div>

          {/* Course Modules */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Course Modules ({completedModules}/{modules.length})
            </h3>
            <div className="space-y-3">
              {modules.map((module) => {
                const progress = calculateModuleProgress(module.topics);
                const completedCount = module.topics.filter(
                  (t) => t.completed
                ).length;
                const totalCount = module.topics.length;
                const isActive = progress > 0 && progress < 100;
                const isCompleted = isModuleFullyCompleted(module);
                const isLocked =
                  !isCompleted &&
                  !isActive &&
                  modules.findIndex((m) => m.id === module.id) > 0 &&
                  !isModuleFullyCompleted(modules[modules.findIndex((m) => m.id === module.id) - 1]);

                return (
                  <div
                    key={module.id}
                    className={`rounded-lg border transition-all ${
                      isCompleted
                        ? "bg-green-50 border-green-200 dark:bg-green-900 dark:border-green-700"
                        : isActive
                        ? "bg-blue-50 border-blue-200 dark:bg-blue-900 dark:border-blue-700"
                        : isLocked
                        ? "bg-gray-100 border-gray-300 dark:bg-gray-700 dark:border-gray-600 opacity-60"
                        : "bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700"
                    }`}
                  >
                    {/* Module Header */}
                    <div
                      onClick={() => !isLocked && toggleModule(module.id)}
                      className={`flex items-center justify-between p-4 ${
                        isLocked ? "cursor-not-allowed" : "cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            isCompleted
                              ? "bg-green-500"
                              : isActive
                              ? "bg-blue-500"
                              : isLocked
                              ? "bg-gray-400"
                              : "bg-gray-300"
                          }`}
                        >
                          {isLocked ? (
                            <span className="text-white text-sm">🔒</span>
                          ) : isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-white" />
                          ) : (
                            <PlayCircle className="w-5 h-5 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4
                            className={`font-semibold text-sm truncate ${
                              isCompleted
                                ? "text-green-800 dark:text-green-200"
                                : isActive
                                ? "text-blue-800 dark:text-blue-200"
                                : isLocked
                                ? "text-gray-500 dark:text-gray-400"
                                : "text-gray-700 dark:text-gray-300"
                            }`}
                          >
                            {module.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {completedCount}/{totalCount} lessons •{" "}
                            {module.duration}
                            {isCompleted && " • ✅ Complete"}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? "bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-400"
                            : isActive
                            ? "bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400"
                            : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        <span className="text-xs font-bold">{progress}%</span>
                      </div>
                    </div>

                    {/* Module Content */}
                    {module.expanded && !isLocked && (
                      <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-3">
                        {/* Topics */}
                        <div className="space-y-2 mb-4">
                          {module.topics.map((topic) => (
                            <div
                              key={topic.uniqueId}
                              onClick={() =>
                                handleTopicClick(module.id, topic.uniqueId)
                              }
                              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all ${
                                selectedTopic === topic.uniqueId
                                  ? "bg-blue-50 dark:bg-blue-800 border border-blue-200 dark:border-blue-600"
                                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
                              }`}
                            >
                              <div
                                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                  topic.completed
                                    ? "bg-green-500 border-green-500"
                                    : "border-gray-300 dark:border-gray-600"
                                }`}
                              >
                                {topic.completed && (
                                  <CheckCircle className="w-3 h-3 text-white" />
                                )}
                              </div>
                              <span
                                className={`text-sm flex-1 ${
                                  topic.completed
                                    ? "text-green-700 dark:text-green-300 font-medium"
                                    : selectedTopic === topic.uniqueId
                                    ? "text-blue-700 dark:text-blue-300 font-medium"
                                    : "text-gray-600 dark:text-gray-400"
                                }`}
                              >
                                {topic.title}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Final Test Button */}
                        <div
                          onClick={() => handleModuleTestClick(module.id)}
                          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                            activeModuleTest === module.id
                              ? "bg-purple-50 dark:bg-purple-900 border border-purple-200 dark:border-purple-700"
                              : "bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                          }`}
                        >
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center">
                            <Award className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                              Final Test
                            </span>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {module.test.questions.length} questions • 75% to
                              pass
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto mt-16" onScroll={handleScroll}>
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-gray-900 p-8">
              {/* Course Overview */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  {selectedCourse.data.title} - Course Overview
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                  {selectedCourse.data.description}
                </p>
              </div>

              {showCertificate ? (
                renderCertificate()
              ) : !activeModuleTest && !selectedTopic ? (
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 dark:bg-blue-900 rounded-xl p-6 text-center">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                        <BarChart3 className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {courseProgress}%
                      </div>
                      <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                        Overall Progress
                      </div>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900 rounded-xl p-6 text-center">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {completedModules}/{modules.length}
                      </div>
                      <div className="text-sm text-green-700 dark:text-green-300 font-medium">
                        Modules Completed
                      </div>
                    </div>

                    <div className="bg-purple-50 dark:bg-purple-900 rounded-xl p-6 text-center">
                      <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {totalCertificates}
                      </div>
                      <div className="text-sm text-purple-700 dark:text-purple-300 font-medium">
                        Certificate Earned
                      </div>
                    </div>
                  </div>

                  {/* Only show completion celebration when course is completed */}
                  {courseCompleted && (
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-xl border border-yellow-200 dark:border-yellow-700 p-6 text-center mb-8">
                      <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-yellow-700 dark:text-yellow-300 mb-3">
                        🎉 Course Completed!
                      </h3>
                      <p className="text-yellow-600 dark:text-yellow-400 mb-4 text-lg">
                        Congratulations! You've successfully completed all {modules.length} modules and earned your course certificate.
                      </p>
                      <button
                        onClick={viewCertificate}
                        className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 mx-auto"
                      >
                        <Award className="w-5 h-5" />
                        View Your Certificate
                      </button>
                    </div>
                  )}

                  <div className="text-center py-8">
                    <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                      {courseCompleted ? "What's Next?" : "Ready to Start Learning?"}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {courseCompleted 
                        ? "You've mastered this course! Consider exploring other courses to continue your learning journey."
                        : "Select a topic from the sidebar to begin your journey. Complete all modules and tests to earn your certificate."}
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-500 dark:border-blue-400 p-4 rounded-lg max-w-2xl mx-auto">
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                        How to complete this course:
                      </h4>
                      <ul className="text-blue-800 dark:text-blue-200 text-sm space-y-1 text-left">
                        <li>
                          • Work through each module in order - previous modules
                          must be completed to unlock next ones
                        </li>
                        <li>
                          • Read all topic content and scroll to the bottom to
                          mark as complete
                        </li>
                        <li>
                          • Take the final test for each module (75% passing score
                          required)
                        </li>
                        <li>• Complete ALL modules to earn your course certificate</li>
                        <li>• One certificate will be awarded for the entire course</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : activeModuleTest ? (
                renderTest(getActiveModule())
              ) : selectedTopic ? (
                renderTopicContent(getSelectedTopicData())
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseContent;