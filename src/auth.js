import { ID } from "appwrite";
import { account } from "./AppWriteConfig";

// Sign up with email and password
export const signUp = async (email, password, name) => {
  try {
    // First, try to logout any existing session to avoid "session is active" error
    try {
      await account.deleteSession("current");
    } catch (logoutError) {
      // It's okay if there's no session to delete
      console.debug("No active session to delete before signup");
    }

    // Now create the new account
    const response = await account.create(ID.unique(), email, password, name);
    return response;
  } catch (error) {
    console.error("Signup error:", error);
    throw error;
  }
};

// Login with email and password
export const login = async (email, password) => {
  try {
    // First, try to logout any existing session
    try {
      await account.deleteSession("current");
    } catch (logoutError) {
      // It's okay if there's no session to delete
      console.debug("No active session to delete before login");
    }

    // Now create a new session
    const response = await account.createEmailPasswordSession(email, password);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

// Get current user
export const getCurrentUser = async () => {
  try {
    return await account.get();
  } catch (error) {
    return null;
  }
};

// Logout
export const logout = async () => {
  try {
    await account.deleteSession("current");
    return true;
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
};