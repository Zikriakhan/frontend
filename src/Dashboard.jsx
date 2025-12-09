// Dashboard.jsx
import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';

const Dashboard = ({ modules, onUpdateModules, onClose }) => {
  const [editingModule, setEditingModule] = useState(null);
  const [editingTopic, setEditingTopic] = useState(null);
  const [editingTest, setEditingTest] = useState(null);
  
  // States for new content
  const [newModule, setNewModule] = useState({ title: '' });
  const [newTopic, setNewTopic] = useState({ 
    moduleId: '', 
    title: '', 
    content: { main: '', sections: [] } 
  });
  const [newQuestion, setNewQuestion] = useState({
    moduleId: '',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0
  });

  // Add new module
  const addModule = () => {
    if (!newModule.title.trim()) return;
    
    const updatedModules = [...modules, {
      id: Math.max(...modules.map(m => m.id), 0) + 1,
      title: newModule.title,
      topics: [],
      test: { title: `${newModule.title} Assessment`, questions: [] }
    }];
    
    onUpdateModules(updatedModules);
    setNewModule({ title: '' });
  };

  // Add new topic
  const addTopic = () => {
    if (!newTopic.moduleId || !newTopic.title.trim()) return;
    
    const updatedModules = modules.map(module => 
      module.id === parseInt(newTopic.moduleId) 
        ? {
            ...module,
            topics: [
              ...module.topics,
              {
                id: Math.max(...module.topics.map(t => t.id), 0) + 1,
                title: newTopic.title,
                completed: false,
                content: {
                  main: newTopic.content.main,
                  sections: newTopic.content.sections
                }
              }
            ]
          }
        : module
    );
    
    onUpdateModules(updatedModules);
    setNewTopic({ moduleId: '', title: '', content: { main: '', sections: [] } });
  };

  // Add new question
  const addQuestion = () => {
    if (!newQuestion.moduleId || !newQuestion.question.trim()) return;
    
    const updatedModules = modules.map(module => 
      module.id === parseInt(newQuestion.moduleId) 
        ? {
            ...module,
            test: {
              ...module.test,
              questions: [
                ...module.test.questions,
                {
                  id: Math.max(...module.test.questions.map(q => q.id), 0) + 1,
                  question: newQuestion.question,
                  options: newQuestion.options,
                  correctAnswer: newQuestion.correctAnswer
                }
              ]
            }
          }
        : module
    );
    
    onUpdateModules(updatedModules);
    setNewQuestion({
      moduleId: '',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    });
  };

  // Delete functions
  const deleteModule = (moduleId) => {
    const updatedModules = modules.filter(module => module.id !== moduleId);
    onUpdateModules(updatedModules);
  };

  const deleteTopic = (moduleId, topicId) => {
    const updatedModules = modules.map(module =>
      module.id === moduleId
        ? {
            ...module,
            topics: module.topics.filter(topic => topic.id !== topicId)
          }
        : module
    );
    onUpdateModules(updatedModules);
  };

  const deleteQuestion = (moduleId, questionId) => {
    const updatedModules = modules.map(module =>
      module.id === moduleId
        ? {
            ...module,
            test: {
              ...module.test,
              questions: module.test.questions.filter(q => q.id !== questionId)
            }
          }
        : module
    );
    onUpdateModules(updatedModules);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-6xl h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Course Management Dashboard</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-full">
          {/* Sidebar Navigation */}
          <div className="w-64 bg-gray-50 dark:bg-gray-900 p-4 border-r border-gray-200 dark:border-gray-700">
            <nav className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                Manage Modules
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                Manage Topics
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                Manage Questions
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              
              {/* Add New Module Section */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Add New Module</h3>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Module Title"
                    value={newModule.title}
                    onChange={(e) => setNewModule({ title: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={addModule}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Module
                  </button>
                </div>
              </div>

              {/* Add New Topic Section */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Add New Topic</h3>
                <div className="space-y-4">
                  <select
                    value={newTopic.moduleId}
                    onChange={(e) => setNewTopic({ ...newTopic, moduleId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  >
                    <option value="">Select Module</option>
                    {modules.map(module => (
                      <option key={module.id} value={module.id}>
                        {module.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Topic Title"
                    value={newTopic.title}
                    onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                  <textarea
                    placeholder="Topic Main Content"
                    value={newTopic.content.main}
                    onChange={(e) => setNewTopic({ 
                      ...newTopic, 
                      content: { ...newTopic.content, main: e.target.value } 
                    })}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={addTopic}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Topic
                  </button>
                </div>
              </div>

              {/* Add New Question Section */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Add New Question</h3>
                <div className="space-y-4">
                  <select
                    value={newQuestion.moduleId}
                    onChange={(e) => setNewQuestion({ ...newQuestion, moduleId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  >
                    <option value="">Select Module</option>
                    {modules.map(module => (
                      <option key={module.id} value={module.id}>
                        {module.title}
                      </option>
                    ))}
                  </select>
                  
                  <input
                    type="text"
                    placeholder="Question"
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                  
                  {newQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={newQuestion.correctAnswer === index}
                        onChange={() => setNewQuestion({ ...newQuestion, correctAnswer: index })}
                        className="w-4 h-4"
                      />
                      <input
                        type="text"
                        placeholder={`Option ${index + 1}`}
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...newQuestion.options];
                          newOptions[index] = e.target.value;
                          setNewQuestion({ ...newQuestion, options: newOptions });
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                  ))}
                  
                  <button
                    onClick={addQuestion}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Question
                  </button>
                </div>
              </div>

              {/* Existing Content Management */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Existing Content</h3>
                
                {modules.map(module => (
                  <div key={module.id} className="mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-semibold text-lg">{module.title}</h4>
                      <button
                        onClick={() => deleteModule(module.id)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Topics List */}
                    <div className="ml-4 mb-3">
                      <h5 className="font-medium mb-2">Topics:</h5>
                      {module.topics.map(topic => (
                        <div key={topic.id} className="flex justify-between items-center py-1">
                          <span className="text-sm">{topic.title}</span>
                          <button
                            onClick={() => deleteTopic(module.id, topic.id)}
                            className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    {/* Questions List */}
                    <div className="ml-4">
                      <h5 className="font-medium mb-2">Questions:</h5>
                      {module.test.questions.map(question => (
                        <div key={question.id} className="flex justify-between items-center py-1">
                          <span className="text-sm">{question.question}</span>
                          <button
                            onClick={() => deleteQuestion(module.id, question.id)}
                            className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;