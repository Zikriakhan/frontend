// api.js - Client-side API service only
const API_BASE_URL = 'http://localhost:5000/api';

class BiologyCourseAPI {
  
  async fetchAPI(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (config.body && !(config.body instanceof FormData)) {
      config.body = JSON.stringify(config.body);
    }

    console.log('API Request:', {
      url,
      method: config.method,
      body: config.body
    });

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      console.log('API Response:', {
        status: response.status,
        data
      });

      if (!response.ok) {
        throw new Error(data.message || `API request failed: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Error:', {
        endpoint,
        error: error.message,
        url
      });
      throw error;
    }
  }

  // Course methods
  async getCourses() {
    return this.fetchAPI('/courses');
  }

  async getCourse(courseId) {
    return this.fetchAPI(`/courses/${courseId}`);
  }

  async createCourse(courseData) {
    return this.fetchAPI('/courses', {
      method: 'POST',
      body: courseData,
    });
  }

  async updateCourse(courseId, courseData) {
    return this.fetchAPI(`/courses/${courseId}`, {
      method: 'PUT',
      body: courseData,
    });
  }

  async deleteCourse(courseId) {
    return this.fetchAPI(`/courses/${courseId}`, {
      method: 'DELETE',
    });
  }

  // Module methods
  async getModules(courseId) {
    return this.fetchAPI(`/courses/${courseId}/modules`);
  }

  async getModule(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}`);
  }

  async createModule(courseId, moduleData) {
    return this.fetchAPI(`/courses/${courseId}/modules`, {
      method: 'POST',
      body: moduleData,
    });
  }

  async updateModule(courseId, moduleId, moduleData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}`, {
      method: 'PUT',
      body: moduleData,
    });
  }

  async deleteModule(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}`, {
      method: 'DELETE',
    });
  }

  // Topic methods
  async getTopics(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/topics`);
  }

  async getTopic(courseId, moduleId, topicId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/topics/${topicId}`);
  }

  async createTopic(courseId, moduleId, topicData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/topics`, {
      method: 'POST',
      body: topicData,
    });
  }

  async updateTopic(courseId, moduleId, topicId, topicData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/topics/${topicId}`, {
      method: 'PUT',
      body: topicData,
    });
  }

  async deleteTopic(courseId, moduleId, topicId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/topics/${topicId}`, {
      method: 'DELETE',
    });
  }

  async markTopicComplete(courseId, moduleId, topicId, completed = true) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/topics/${topicId}/complete`, {
      method: 'PUT',
      body: { completed },
    });
  }

  // Test/Assessment methods
  async getTest(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test`, {
      method: 'GET',
    });
  }

  async createOrUpdateTest(courseId, moduleId, testData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test`, {
      method: 'POST',
      body: testData,
    });
  }

  async updateModuleTest(courseId, moduleId, testData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}`, {
      method: 'PUT',
      body: { test: testData },
    });
  }

  async deleteTest(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test`, {
      method: 'DELETE',
    });
  }

  async submitTest(courseId, moduleId, answers) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test/submit`, {
      method: 'POST',
      body: { answers },
    });
  }

  async addTestQuestion(courseId, moduleId, questionData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test/questions`, {
      method: 'POST',
      body: questionData,
    });
    // Add to your biologyAPI.updateModule call
console.log('Sending to updateModule:', {
  courseId: test.courseId,
  moduleId: test.moduleId,
  data: updatedModuleData
});
  }

  async updateTestQuestion(courseId, moduleId, questionId, questionData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test/questions/${questionId}`, {
      method: 'PUT',
      body: questionData,
    });
  }

  async deleteTestQuestion(courseId, moduleId, questionId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test/questions/${questionId}`, {
      method: 'DELETE',
    });
  }

  async getTestQuestions(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/test/questions`, {
      method: 'GET',
    });
  }

  // Progress tracking methods
  async getProgress(courseId, userId = null) {
    const endpoint = userId 
      ? `/courses/${courseId}/progress/${userId}`
      : `/courses/${courseId}/progress`;
    return this.fetchAPI(endpoint);
  }

  async updateProgress(courseId, moduleId, progressData) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/progress`, {
      method: 'PUT',
      body: progressData,
    });
  }

  // Certificate methods
  async generateCertificate(courseId, userId = null) {
    const endpoint = userId
      ? `/courses/${courseId}/certificate/${userId}`
      : `/courses/${courseId}/certificate`;
    return this.fetchAPI(endpoint, {
      method: 'POST',
    });
  }

  async getCertificate(courseId, certificateId) {
    return this.fetchAPI(`/courses/${courseId}/certificates/${certificateId}`);
  }

  // User methods
  async getUserProgress(userId) {
    return this.fetchAPI(`/users/${userId}/progress`);
  }

  async updateUserProfile(userId, profileData) {
    return this.fetchAPI(`/users/${userId}/profile`, {
      method: 'PUT',
      body: profileData,
    });
  }

  // Analytics methods
  async getCourseAnalytics(courseId) {
    return this.fetchAPI(`/courses/${courseId}/analytics`);
  }

  async getModuleAnalytics(courseId, moduleId) {
    return this.fetchAPI(`/courses/${courseId}/modules/${moduleId}/analytics`);
  }

  // Search method
  async search(query) {
    return this.fetchAPI(`/search?q=${encodeURIComponent(query)}`);
  }
  

  // Health check
  async healthCheck() {
    return this.fetchAPI('/health');
  }

  // Upload methods
  async uploadFile(file, endpoint = '/upload') {
    const formData = new FormData();
    formData.append('file', file);

    return this.fetchAPI(endpoint, {
      method: 'POST',
      headers: {},
      body: formData,
    });
    
  }
  
}


// Create and export singleton instance
const biologyAPI = new BiologyCourseAPI();

export default biologyAPI;