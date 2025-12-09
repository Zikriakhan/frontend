import React from 'react';
import { Check } from 'lucide-react';

const ModuleTest = ({ 
  module, 
  userAnswers, 
  submitted, 
  score, 
  onAnswer, 
  onSubmit, 
  onRetake, 
  onBack 
}) => {
  const moduleTest = module.test;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900 dark:to-indigo-900 rounded-lg border border-purple-200 dark:border-purple-700 p-6">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
          {moduleTest.title}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Test your knowledge of {module.title}. Answer all questions to complete the assessment.
          {!submitted && (
            <span className="block mt-2 text-sm font-semibold">
              Questions: {moduleTest.questions.length} | Passing Score: 80%
            </span>
          )}
        </p>
        {submitted && (
          <div className={`p-4 rounded-lg ${
            score >= 80 
              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
              : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
          }`}>
            <p className="font-semibold">
              Your score: {score}% {score >= 80 ? '🎉' : '💪'}
            </p>
            <p className="text-sm mt-1">
              {score >= 80 
                ? 'Excellent! You have successfully completed this module.' 
                : 'Keep studying and try again to improve your score.'}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {moduleTest.questions.map((question, index) => (
          <div key={question.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              {index + 1}. {question.question}
            </h3>
            <div className="space-y-3">
              {question.options.map((option, optionIndex) => {
                const isSelected = userAnswers[question.id] === optionIndex;
                const isCorrect = optionIndex === question.correctAnswer;
                const showResults = submitted;

                let optionStyle = "p-3 rounded-lg border-2 cursor-pointer transition-all ";
                
                if (showResults) {
                  if (isCorrect) {
                    optionStyle += "bg-green-100 dark:bg-green-900 border-green-500 dark:border-green-600 text-green-800 dark:text-green-200";
                  } else if (isSelected && !isCorrect) {
                    optionStyle += "bg-red-100 dark:bg-red-900 border-red-500 dark:border-red-600 text-red-800 dark:text-red-200";
                  } else {
                    optionStyle += "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300";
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
                    onClick={() => !submitted && onAnswer(module.id, question.id, optionIndex)}
                  >
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                        showResults 
                          ? isCorrect 
                            ? 'bg-green-500 border-green-500' 
                            : isSelected 
                              ? 'bg-red-500 border-red-500' 
                              : 'border-gray-400'
                          : isSelected 
                            ? 'bg-blue-500 border-blue-500' 
                            : 'border-gray-400'
                      }`}></div>
                      {option}
                      {showResults && isCorrect && (
                        <Check className="w-4 h-4 ml-2 text-green-600 dark:text-green-400" />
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
            onClick={() => onSubmit(module.id)}
            disabled={Object.keys(userAnswers).length !== moduleTest.questions.length}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
          >
            Submit Test ({Object.keys(userAnswers).length}/{moduleTest.questions.length})
          </button>
        </div>
      ) : (
        <div className="flex justify-center gap-4">
          <button
            onClick={() => onRetake(module.id)}
            className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
          >
            Retake Test
          </button>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Back to Topics
          </button>
        </div>
      )}
    </div>
  );
};

export default ModuleTest;