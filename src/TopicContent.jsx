import React from 'react';

const TopicContent = ({ topicData }) => {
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
        {topicData.content.sections && topicData.content.sections.map((section, index) => (
          <div key={index} className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
              {section.title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {section.content}
            </p>
          </div>
        ))}

        <div className="bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-500 dark:border-yellow-600 p-4 rounded mt-6">
          <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">Key Takeaway</h4>
          <p className="text-yellow-800 dark:text-yellow-200 text-sm">
            This topic emphasizes practical applications of cybersecurity principles. 
            Consider how you can implement these concepts in your daily digital life.
          </p>
        </div>

        <div className="bg-green-50 dark:bg-green-900 border-l-4 border-green-500 dark:border-green-600 p-6 rounded mt-6">
          <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">🎉 You've reached the end!</h3>
          <p className="text-green-800 dark:text-green-200">
            Excellent work reading through all the content! This topic will be automatically marked as complete with a green checkmark.
          </p>
        </div>

        <div className="h-20"></div>
      </div>
    </div>
  );
};

export default TopicContent;