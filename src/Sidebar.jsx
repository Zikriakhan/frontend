import React from 'react';
import { ChevronRight, ChevronDown, Check, BookOpen } from 'lucide-react';

const Sidebar = ({ 
  modules, 
  selectedTopic, 
  activeModuleTest,
  onToggleModule, 
  onTopicClick, 
  onModuleTestClick,
  calculateModuleProgress 
}) => {
  return (
    <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Course Outline</h2>
        </div>
      </div>

      <div className="p-2">
        {modules.map(module => {
          const progress = calculateModuleProgress(module.topics);
          return (
            <div key={module.id} className="mb-2">
              {/* Module Header */}
              <div
                onClick={() => onToggleModule(module.id)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                  progress === 100 
                    ? 'bg-green-50 hover:bg-green-100 dark:bg-green-900 dark:hover:bg-green-800' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center gap-2 flex-1">
                  {module.expanded ? (
                    <ChevronDown className={`w-4 h-4 ${progress === 100 ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`} />
                  ) : (
                    <ChevronRight className={`w-4 h-4 ${progress === 100 ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`} />
                  )}
                  <span className={`text-sm font-medium flex-1 ${
                    progress === 100 
                      ? 'text-green-700 dark:text-green-300' 
                      : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {module.title}
                  </span>
                  {progress === 100 && (
                    <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                  )}
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                  progress === 100 
                    ? 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-800' 
                    : 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900'
                }`}>
                  {progress}%
                </span>
              </div>

              {/* Topics */}
              {module.expanded && (
                <div className="ml-6 mt-1">
                  {module.topics.map(topic => (
                    <div
                      key={topic.id}
                      onClick={() => onTopicClick(module.id, topic.id)}
                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                        selectedTopic === topic.id
                          ? 'bg-blue-50 border-l-2 border-blue-500 dark:bg-blue-900 dark:border-blue-400'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          topic.completed
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                      >
                        {topic.completed && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <span
                        className={`text-sm ${
                          topic.completed
                            ? 'text-green-700 dark:text-green-300 font-medium'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {topic.title}
                      </span>
                    </div>
                  ))}
                  
                  {/* Test Button */}
                  <div
                    onClick={() => onModuleTestClick(module.id)}
                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all mt-2 ${
                      activeModuleTest === module.id
                        ? 'bg-purple-50 border-l-2 border-purple-500 dark:bg-purple-900 dark:border-purple-400'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex-shrink-0 w-5 h-5 rounded border-2 border-purple-500 dark:border-purple-400 flex items-center justify-center">
                      <BookOpen className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                    </div>
                    <span className="text-sm text-purple-700 dark:text-purple-300 font-medium">
                      Take Assessment Test
                    </span>
                  </div>
                </div>
              )}

              {/* Progress Bar */}
              {module.expanded && (
                <div className="ml-6 mt-2 mb-3">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        progress === 100 ? 'bg-green-600' : 'bg-blue-600'
                      }`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;