import { databases } from "../AppWriteConfig";
import { useAuth } from "../context/AuthContext";

// Constants for Appwrite collections
const DB_ID = "6932a9b600284fa3d8ff"; // Your database ID
const COLLECTION_ID = "user_progress"; // Collection to store progress

/**
 * Save user's course progress (completed modules/topics)
 * @param {string} userId - User ID from Appwrite auth
 * @param {string} courseId - Course ID
 * @param {array} completedModules - Array of completed module IDs
 * @param {array} completedTopics - Array of completed topic IDs
 * @param {string} lastAccessedModule - ID of last accessed module
 * @param {string} lastAccessedTopic - ID of last accessed topic
 */
export const saveUserProgress = async (
  userId,
  courseId,
  userEmail = null,
  completedModules = [],
  completedTopics = [],
  lastAccessedModule = null,
  lastAccessedTopic = null
) => {
  try {
    // Try to update existing progress record
    const existingProgress = await getUserProgress(userId, courseId);

    if (existingProgress) {
      // Update existing
      await databases.updateDocument(
        DB_ID,
        COLLECTION_ID,
        existingProgress.$id,
        {
          completedModules,
          completedTopics,
          lastAccessedModule,
          lastAccessedTopic,
          lastUpdated: new Date().toISOString(),
        }
      );
      return existingProgress.$id;
    }
  } catch (error) {
    console.log("No existing progress found, creating new record");
  }

  // Create new progress record
  try {
    const response = await databases.createDocument(
      DB_ID,
      COLLECTION_ID,
      "unique()",
      {
        userId,
        userEmail,
        courseId,
        completedModules,
        completedTopics,
        lastAccessedModule,
        lastAccessedTopic,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      }
    );
    return response.$id;
  } catch (error) {
    console.error("Error saving user progress:", error);
    throw error;
  }
};

/**
 * Get user's course progress
 * @param {string} userId - User ID from Appwrite auth
 * @param {string} courseId - Course ID
 * @returns {object} Progress data or null
 */
export const getUserProgress = async (userId, courseId) => {
  try {
    const response = await databases.listDocuments(
      DB_ID,
      COLLECTION_ID,
      [
        // Query for this user and course
      ]
    );

    // Filter manually since queries might not be set up
    const userProgress = response.documents.find(
      (doc) => (doc.userId === userId || doc.userEmail === userId) && doc.courseId === courseId
    );

    return userProgress || null;
  } catch (error) {
    console.error("Error fetching user progress:", error);
    return null;
  }
};

/**
 * Get user progress by email (useful for admin impersonation)
 * @param {string} email - user's email
 * @param {string} courseId - course id
 */
export const getProgressByEmail = async (email, courseId) => {
  try {
    const response = await databases.listDocuments(DB_ID, COLLECTION_ID);
    const userProgress = response.documents.find(
      (doc) => (doc.userEmail && String(doc.userEmail).toLowerCase() === String(email).toLowerCase()) && doc.courseId === courseId
    );
    return userProgress || null;
  } catch (error) {
    console.error('Error fetching progress by email:', error);
    return null;
  }
};

/**
 * Mark a module as completed
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @param {string} moduleId - Module ID to mark complete
 */
export const markModuleComplete = async (userId, courseId, moduleId) => {
  try {
    const progress = await getUserProgress(userId, courseId);
    if (!progress) {
      await saveUserProgress(userId, courseId, [moduleId], [], moduleId, null);
      return;
    }

    const completedModules = [...new Set([...progress.completedModules, moduleId])];
    await databases.updateDocument(
      DB_ID,
      COLLECTION_ID,
      progress.$id,
      {
        completedModules,
        lastAccessedModule: moduleId,
        lastUpdated: new Date().toISOString(),
      }
    );
  } catch (error) {
    console.error("Error marking module complete:", error);
  }
};

/**
 * Mark a topic as completed within a module
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @param {string} moduleId - Module ID (for context)
 * @param {string} topicId - Topic ID to mark complete
 */
export const markTopicComplete = async (
  userId,
  courseId,
  moduleId,
  topicId
) => {
  try {
    const progress = await getUserProgress(userId, courseId);
    if (!progress) {
      await saveUserProgress(userId, courseId, [], [topicId], moduleId, topicId);
      return;
    }

    const completedTopics = [...new Set([...progress.completedTopics, topicId])];
    await databases.updateDocument(
      DB_ID,
      COLLECTION_ID,
      progress.$id,
      {
        completedTopics,
        lastAccessedModule: moduleId,
        lastAccessedTopic: topicId,
        lastUpdated: new Date().toISOString(),
      }
    );
  } catch (error) {
    console.error("Error marking topic complete:", error);
  }
};

/**
 * Get the last accessed position in a course
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 * @returns {object} { lastAccessedModule, lastAccessedTopic } or null
 */
export const getLastAccessedPosition = async (userId, courseId) => {
  try {
    const progress = await getUserProgress(userId, courseId);
    if (!progress) return null;

    return {
      lastAccessedModule: progress.lastAccessedModule,
      lastAccessedTopic: progress.lastAccessedTopic,
      completedModules: progress.completedModules || [],
      completedTopics: progress.completedTopics || [],
    };
  } catch (error) {
    console.error("Error fetching last accessed position:", error);
    return null;
  }
};

/**
 * Clear user's progress (for reset/testing)
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 */
export const clearUserProgress = async (userId, courseId) => {
  try {
    const progress = await getUserProgress(userId, courseId);
    if (progress) {
      await databases.deleteDocument(DB_ID, COLLECTION_ID, progress.$id);
    }
  } catch (error) {
    console.error("Error clearing user progress:", error);
  }
};
