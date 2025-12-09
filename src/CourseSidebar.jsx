  // import React, { useState, useEffect } from 'react';
  // import { Moon, Sun, BookOpen, Home, ChevronRight } from 'lucide-react';
  // import { courseData } from './CourseData';

  // const CourseSidebar = () => {
  //   const [darkMode, setDarkMode] = useState(() => {
  //     const saved = localStorage.getItem('darkMode');
  //     if (saved !== null) {
  //       return JSON.parse(saved);
  //     }
  //     return window.matchMedia('(prefers-color-scheme: dark)').matches;
  //   });

  //   const [currentView, setCurrentView] = useState('course-list'); // 'course-list' or 'course-detail'
  //   const [selectedCourse, setSelectedCourse] = useState(null);
  //   const [modules, setModules] = useState([]);
  //   const [selectedTopic, setSelectedTopic] = useState(null);
  //   const [contentScrolled, setContentScrolled] = useState(false);
  //   const [activeModuleTest, setActiveModuleTest] = useState(null);
  //   const [testAnswers, setTestAnswers] = useState({});
  //   const [testSubmitted, setTestSubmitted] = useState({});
  //   const [testScores, setTestScores] = useState({});

  //   // Initialize dark mode
  //   useEffect(() => {
  //     localStorage.setItem('darkMode', JSON.stringify(darkMode));
  //     if (darkMode) {
  //       document.documentElement.classList.add('dark');
  //     } else {
  //       document.documentElement.classList.remove('dark');
  //     }
  //   }, [darkMode]);

  //   const selectCourse = (course) => {
  //     setSelectedCourse(course);
  //     const courseModules = course.modules.map(module => ({ ...module, expanded: true }));
  //     setModules(courseModules);
  //     setCurrentView('course-detail');
  //     setSelectedTopic(null);
  //     setActiveModuleTest(null);
  //   };

  //   const goBackToCourses = () => {
  //     setCurrentView('course-list');
  //     setSelectedCourse(null);
  //     setModules([]);
  //     setSelectedTopic(null);
  //     setActiveModuleTest(null);
  //   };

  //   const toggleModule = (moduleId) => {
  //     setModules(modules.map(module => 
  //       module.id === moduleId 
  //         ? { ...module, expanded: !module.expanded }
  //         : module
  //     ));
  //   };

  //   const toggleTopicCompletion = (moduleId, topicId) => {
  //     setModules(modules.map(module => 
  //       module.id === moduleId 
  //         ? {
  //             ...module,
  //             topics: module.topics.map(topic =>
  //               topic.id === topicId
  //                 ? { ...topic, completed: !topic.completed }
  //                 : topic
  //             )
  //           }
  //         : module
  //     ));
  //   };

  //   const handleTopicClick = (moduleId, topicId) => {
  //     setSelectedTopic(topicId);
  //     setActiveModuleTest(null);
  //     setContentScrolled(false);
  //   };

  //   const handleModuleTestClick = (moduleId) => {
  //     setActiveModuleTest(moduleId);
  //     setSelectedTopic(null);
  //     if (!testAnswers[moduleId]) {
  //       setTestAnswers(prev => ({
  //         ...prev,
  //         [moduleId]: {}
  //       }));
  //     }
  //   };

  //   const handleTestAnswer = (moduleId, questionId, answerIndex) => {
  //     setTestAnswers(prev => ({
  //       ...prev,
  //       [moduleId]: {
  //         ...prev[moduleId],
  //         [questionId]: answerIndex
  //       }
  //     }));
  //   };

  //   const submitTest = (moduleId) => {
  //     const module = modules.find(m => m.id === moduleId);
  //     const userAnswers = testAnswers[moduleId] || {};
  //     let correct = 0;
      
  //     module.test.questions.forEach(question => {
  //       if (userAnswers[question.id] === question.correctAnswer) {
  //         correct++;
  //       }
  //     });

  //     const score = Math.round((correct / module.test.questions.length) * 100);
  //     setTestScores(prev => ({
  //       ...prev,
  //       [moduleId]: score
  //     }));
  //     setTestSubmitted(prev => ({
  //       ...prev,
  //       [moduleId]: true
  //     }));

  //     if (score === 100) {
  //       setModules(modules.map(module => 
  //         module.id === moduleId 
  //           ? {
  //               ...module,
  //               topics: module.topics.map(topic => ({ ...topic, completed: true }))
  //             }
  //           : module
  //       ));
  //     }
  //   };

  //   const retakeTest = (moduleId) => {
  //     setTestAnswers(prev => ({
  //       ...prev,
  //       [moduleId]: {}
  //     }));
  //     setTestSubmitted(prev => ({
  //       ...prev,
  //       [moduleId]: false
  //     }));
  //     setTestScores(prev => ({
  //       ...prev,
  //       [moduleId]: null
  //     }));
  //   };

  //   const getSelectedTopicData = () => {
  //     for (let module of modules) {
  //       const topic = module.topics.find(t => t.id === selectedTopic);
  //       if (topic) return topic;
  //     }
  //     return null;
  //   };

  //   const getActiveModule = () => {
  //     return modules.find(m => m.id === activeModuleTest);
  //   };

  //   const handleScroll = (e) => {
  //     const element = e.target;
  //     const scrollPercentage = (element.scrollTop / (element.scrollHeight - element.clientHeight)) * 100;
      
  //     if (scrollPercentage >= 90 && !contentScrolled && selectedTopic) {
  //       setContentScrolled(true);
  //       const moduleId = modules.find(m => m.topics.some(t => t.id === selectedTopic))?.id;
  //       if (moduleId) {
  //         toggleTopicCompletion(moduleId, selectedTopic);
  //       }
  //     }
  //   };

  //   const calculateModuleProgress = (topics) => {
  //     const completed = topics.filter(t => t.completed).length;
  //     const total = topics.length;
  //     return Math.round((completed / total) * 100);
  //   };

  //   const calculateCourseProgress = () => {
  //     if (!selectedCourse) return 0;
      
  //     let totalTopics = 0;
  //     let completedTopics = 0;
      
  //     selectedCourse.modules.forEach(module => {
  //       totalTopics += module.topics.length;
  //       const moduleInState = modules.find(m => m.id === module.id);
  //       if (moduleInState) {
  //         completedTopics += moduleInState.topics.filter(t => t.completed).length;
  //       }
  //     });
      
  //     return totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  //   };

  //   const renderCourseList = () => {
  //     return (
  //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  //         {courseData.courses.map(course => (
  //           <div
  //             key={course.id}
  //             onClick={() => selectCourse(course)}
  //             className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900 p-6 cursor-pointer hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
  //           >
  //             <div className="flex items-center justify-between mb-4">
  //               <div className="text-3xl">{course.icon}</div>
  //               <span className="text-xs font-semibold px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
  //                 {course.category}
  //               </span>
  //             </div>
  //             <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
  //               {course.title}
  //             </h3>
  //             <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
  //               {course.description}
  //             </p>
  //             <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
  //               <span>
  //                 {course.modules.length} module{course.modules.length !== 1 ? 's' : ''}
  //               </span>
  //               <span className="flex items-center gap-1">
  //                 Start learning <ChevronRight className="w-4 h-4" />
  //               </span>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     );
  //   };

  //   const renderTopicContent = (topicData) => {
  //     if (!topicData || !topicData.content) return null;

  //     return (
  //       <div className="space-y-6">
  //         <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 rounded-lg border border-blue-200 dark:border-blue-700 p-6">
  //           <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
  //             {topicData.title}
  //           </h2>
  //           <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg">
  //             {topicData.content.main}
  //           </p>
  //         </div>

  //         <div className="prose max-w-none dark:prose-invert">
  //           {topicData.content.sections && topicData.content.sections.map((section, index) => (
  //             <div key={index} className="mb-6">
  //               <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
  //                 {section.title}
  //               </h3>
  //               <p className="text-gray-700 dark:text-gray-300 mb-4">
  //                 {section.content}
  //               </p>
  //             </div>
  //           ))}

  //           <div className="bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-500 dark:border-yellow-600 p-4 rounded mt-6">
  //             <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">Key Takeaway</h4>
  //             <p className="text-yellow-800 dark:text-yellow-200 text-sm">
  //               This topic emphasizes practical applications. Consider how you can implement these concepts in your daily life.
  //             </p>
  //           </div>

  //           <div className="bg-green-50 dark:bg-green-900 border-l-4 border-green-500 dark:border-green-600 p-6 rounded mt-6">
  //             <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">🎉 You've reached the end!</h3>
  //             <p className="text-green-800 dark:text-green-200">
  //               Excellent work reading through all the content! This topic will be automatically marked as complete with a green checkmark.
  //             </p>
  //           </div>

  //           <div className="h-20"></div>
  //         </div>
  //       </div>
  //     );
  //   };

  //   const renderTest = (module) => {
  //     const moduleTest = module.test;
  //     const userAnswers = testAnswers[module.id] || {};
  //     const submitted = testSubmitted[module.id];
  //     const score = testScores[module.id];

  //     return (
  //       <div className="space-y-6">
  //         <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900 dark:to-indigo-900 rounded-lg border border-purple-200 dark:border-purple-700 p-6">
  //           <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
  //             {moduleTest.title}
  //           </h2>
  //           <p className="text-gray-700 dark:text-gray-300 mb-4">
  //             Test your knowledge of {module.title}. Answer all questions to complete the assessment.
  //             {!submitted && (
  //               <span className="block mt-2 text-sm font-semibold">
  //                 Questions: {moduleTest.questions.length} | Passing Score: 80%
  //               </span>
  //             )}
  //           </p>
  //           {submitted && (
  //             <div className={`p-4 rounded-lg ${
  //               score >= 80 
  //                 ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
  //                 : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
  //             }`}>
  //               <p className="font-semibold">
  //                 Your score: {score}% {score >= 80 ? '🎉' : '💪'}
  //               </p>
  //               <p className="text-sm mt-1">
  //                 {score >= 80 
  //                   ? 'Excellent! You have successfully completed this module.' 
  //                   : 'Keep studying and try again to improve your score.'}
  //               </p>
  //             </div>
  //           )}
  //         </div>

  //         <div className="space-y-6">
  //           {moduleTest.questions.map((question, index) => (
  //             <div key={question.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
  //               <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
  //                 {index + 1}. {question.question}
  //               </h3>
  //               <div className="space-y-3">
  //                 {question.options.map((option, optionIndex) => {
  //                   const isSelected = userAnswers[question.id] === optionIndex;
  //                   const isCorrect = optionIndex === question.correctAnswer;
  //                   const showResults = submitted;

  //                   let optionStyle = "p-3 rounded-lg border-2 cursor-pointer transition-all ";
                    
  //                   if (showResults) {
  //                     if (isCorrect) {
  //                       optionStyle += "bg-green-100 dark:bg-green-900 border-green-500 dark:border-green-600 text-green-800 dark:text-green-200";
  //                     } else if (isSelected && !isCorrect) {
  //                       optionStyle += "bg-red-100 dark:bg-red-900 border-red-500 dark:border-red-600 text-red-800 dark:text-red-200";
  //                     } else {
  //                       optionStyle += "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300";
  //                     }
  //                   } else {
  //                     optionStyle += isSelected 
  //                       ? "bg-blue-50 dark:bg-blue-900 border-blue-500 dark:border-blue-600 text-blue-800 dark:text-blue-200" 
  //                       : "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500";
  //                   }

  //                   return (
  //                     <div
  //                       key={optionIndex}
  //                       className={optionStyle}
  //                       onClick={() => !submitted && handleTestAnswer(module.id, question.id, optionIndex)}
  //                     >
  //                       <div className="flex items-center">
  //                         <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
  //                           showResults 
  //                             ? isCorrect 
  //                               ? 'bg-green-500 border-green-500' 
  //                               : isSelected 
  //                                 ? 'bg-red-500 border-red-500' 
  //                                 : 'border-gray-400'
  //                             : isSelected 
  //                               ? 'bg-blue-500 border-blue-500' 
  //                               : 'border-gray-400'
  //                         }`}></div>
  //                         {option}
  //                         {showResults && isCorrect && (
  //                           <span className="w-4 h-4 ml-2 text-green-600 dark:text-green-400">✓</span>
  //                         )}
  //                       </div>
  //                     </div>
  //                   );
  //                 })}
  //               </div>
  //             </div>
  //           ))}
  //         </div>

  //         {!submitted ? (
  //           <div className="flex justify-center">
  //             <button
  //               onClick={() => submitTest(module.id)}
  //               disabled={Object.keys(userAnswers).length !== moduleTest.questions.length}
  //               className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
  //             >
  //               Submit Test ({Object.keys(userAnswers).length}/{moduleTest.questions.length})
  //             </button>
  //           </div>
  //         ) : (
  //           <div className="flex justify-center gap-4">
  //             <button
  //               onClick={() => retakeTest(module.id)}
  //               className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
  //             >
  //               Retake Test
  //             </button>
  //             <button
  //               onClick={() => setActiveModuleTest(null)}
  //               className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
  //             >
  //               Back to Topics
  //             </button>
  //           </div>
  //         )}
  //       </div>
  //     );
  //   };

  //   const renderCourseDetail = () => {
  //     const courseProgress = calculateCourseProgress();

  //     return (
  //       <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
  //         {/* Sidebar */}
  //         <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
  //           <div className="p-4 border-b border-gray-200 dark:border-gray-700">
  //             <div className="flex items-center justify-between mb-3">
  //               <div className="flex items-center gap-2">
  //                 <button
  //                   onClick={goBackToCourses}
  //                   className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
  //                 >
  //                   <Home className="w-5 h-5 text-gray-600 dark:text-gray-400" />
  //                 </button>
  //                 <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
  //                 <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Course Outline</h2>
  //               </div>
  //               <button
  //                 onClick={() => setDarkMode(!darkMode)}
  //                 className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
  //               >
  //                 {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-gray-600" />}
  //               </button>
  //             </div>
              
  //             {/* Course Header */}
  //             <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-lg p-4">
  //               <div className="flex items-center gap-3 mb-2">
  //                 <span className="text-2xl">{selectedCourse.icon}</span>
  //                 <div>
  //                   <h3 className="font-semibold text-gray-800 dark:text-white text-sm">
  //                     {selectedCourse.title}
  //                   </h3>
  //                   <p className="text-xs text-gray-600 dark:text-gray-400">
  //                     {selectedCourse.category}
  //                   </p>
  //                 </div>
  //               </div>
  //               <div className="flex items-center justify-between text-xs">
  //                 <span className="text-gray-600 dark:text-gray-400">Progress</span>
  //                 <span className="font-semibold text-blue-600 dark:text-blue-400">{courseProgress}%</span>
  //               </div>
  //               <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-1">
  //                 <div
  //                   className="h-1.5 rounded-full bg-blue-600 transition-all duration-300"
  //                   style={{ width: `${courseProgress}%` }}
  //                 ></div>
  //               </div>
  //             </div>
  //           </div>

  //           <div className="p-2">
  //             {modules.map(module => {
  //               const progress = calculateModuleProgress(module.topics);
  //               return (
  //                 <div key={module.id} className="mb-2">
  //                   {/* Module Header */}
  //                   <div
  //                     onClick={() => toggleModule(module.id)}
  //                     className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
  //                       progress === 100 
  //                         ? 'bg-green-50 hover:bg-green-100 dark:bg-green-900 dark:hover:bg-green-800' 
  //                         : 'hover:bg-gray-50 dark:hover:bg-gray-700'
  //                     }`}
  //                   >
  //                     <div className="flex items-center gap-2 flex-1">
  //                       {module.expanded ? (
  //                         <span className={`w-4 h-4 ${progress === 100 ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>▼</span>
  //                       ) : (
  //                         <span className={`w-4 h-4 ${progress === 100 ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>▶</span>
  //                       )}
  //                       <span className={`text-sm font-medium flex-1 ${
  //                         progress === 100 
  //                           ? 'text-green-700 dark:text-green-300' 
  //                           : 'text-gray-700 dark:text-gray-300'
  //                       }`}>
  //                         {module.title}
  //                       </span>
  //                       {progress === 100 && (
  //                         <span className="w-5 h-5 text-green-600 dark:text-green-400">✓</span>
  //                       )}
  //                     </div>
  //                     <span className={`text-xs font-semibold px-2 py-1 rounded ${
  //                       progress === 100 
  //                         ? 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-800' 
  //                         : 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900'
  //                     }`}>
  //                       {progress}%
  //                     </span>
  //                   </div>

  //                   {/* Topics */}
  //                   {module.expanded && (
  //                     <div className="ml-6 mt-1">
  //                       {module.topics.map(topic => (
  //                         <div
  //                           key={topic.id}
  //                           onClick={() => handleTopicClick(module.id, topic.id)}
  //                           className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
  //                             selectedTopic === topic.id
  //                               ? 'bg-blue-50 border-l-2 border-blue-500 dark:bg-blue-900 dark:border-blue-400'
  //                               : 'hover:bg-gray-50 dark:hover:bg-gray-700'
  //                           }`}
  //                         >
  //                           <div
  //                             className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
  //                               topic.completed
  //                                 ? 'bg-green-500 border-green-500'
  //                                 : 'border-gray-300 dark:border-gray-600'
  //                             }`}
  //                           >
  //                             {topic.completed && (
  //                               <span className="text-white text-xs">✓</span>
  //                             )}
  //                           </div>
  //                           <span
  //                             className={`text-sm ${
  //                               topic.completed
  //                                 ? 'text-green-700 dark:text-green-300 font-medium'
  //                                 : 'text-gray-600 dark:text-gray-400'
  //                             }`}
  //                           >
  //                             {topic.title}
  //                           </span>
  //                         </div>
  //                       ))}
                        
  //                       {/* Test Button */}
  //                       <div
  //                         onClick={() => handleModuleTestClick(module.id)}
  //                         className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all mt-2 ${
  //                           activeModuleTest === module.id
  //                             ? 'bg-purple-50 border-l-2 border-purple-500 dark:bg-purple-900 dark:border-purple-400'
  //                             : 'hover:bg-gray-50 dark:hover:bg-gray-700'
  //                         }`}
  //                       >
  //                         <div className="flex-shrink-0 w-5 h-5 rounded border-2 border-purple-500 dark:border-purple-400 flex items-center justify-center">
  //                           <BookOpen className="w-3 h-3 text-purple-600 dark:text-purple-400" />
  //                         </div>
  //                         <span className="text-sm text-purple-700 dark:text-purple-300 font-medium">
  //                           Take Assessment Test
  //                         </span>
  //                       </div>
  //                     </div>
  //                   )}

  //                   {/* Progress Bar */}
  //                   {module.expanded && (
  //                     <div className="ml-6 mt-2 mb-3">
  //                       <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
  //                         <div
  //                           className={`h-1.5 rounded-full transition-all duration-300 ${
  //                             progress === 100 ? 'bg-green-600' : 'bg-blue-600'
  //                           }`}
  //                           style={{ width: `${progress}%` }}
  //                         ></div>
  //                       </div>
  //                     </div>
  //                   )}
  //                 </div>
  //               );
  //             })}
  //           </div>
  //         </div>

  //         {/* Main Content Area */}
  //         <div className="flex-1 overflow-y-auto" onScroll={handleScroll}>
  //           <div className="p-8">
  //             <div className="max-w-4xl mx-auto">
  //               <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900 p-8">
  //                 <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
  //                   {selectedCourse.title}
  //                 </h1>
  //                 <p className="text-gray-600 dark:text-gray-400 mb-6">
  //                   {activeModuleTest 
  //                     ? "Test your knowledge with these assessment questions." 
  //                     : selectedTopic
  //                     ? "Read through the content below. Scroll down to the bottom to automatically mark this topic as complete!"
  //                     : selectedCourse.description}
  //                 </p>
                  
  //                 {!activeModuleTest && !selectedTopic && (
  //                   <div className="bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-500 dark:border-blue-400 p-4 rounded mb-6">
  //                     <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">How to use this course:</h3>
  //                     <ul className="text-blue-800 dark:text-blue-200 text-sm space-y-1">
  //                       <li>• Click on a module title to expand/collapse topics</li>
  //                       <li>• Click on any topic to view its content</li>
  //                       <li>• Scroll down to read all the content</li>
  //                       <li>• When you reach the bottom, topic automatically marks as complete</li>
  //                       <li>• Take assessment tests at the end of each module</li>
  //                       <li>• Complete all topics and tests to finish the course</li>
  //                     </ul>
  //                   </div>
  //                 )}

  //                 {activeModuleTest ? (
  //                   renderTest(getActiveModule())
  //                 ) : selectedTopic ? (
  //                   renderTopicContent(getSelectedTopicData())
  //                 ) : (
  //                   <div className="text-center py-12 text-gray-500 dark:text-gray-400">
  //                     <div className="text-6xl mb-4">{selectedCourse.icon}</div>
  //                     <p className="text-lg">Select a topic from the sidebar to begin learning</p>
  //                     <p className="text-sm mt-2">Course Progress: {courseProgress}%</p>
  //                   </div>
  //                 )}
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     );
  //   };

  //   return (
  //     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
  //       {currentView === 'course-list' ? renderCourseList() : renderCourseDetail()}
  //     </div>
  //   );
  // };

  // export default CourseSidebar;