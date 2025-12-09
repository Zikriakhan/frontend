import { Client, Account, Databases, Storage } from "appwrite";

const appwriteConfig = {
  endpoint: import.meta.env.VITE_APPWRITE_ENDPOINT,
  projectId: import.meta.env.VITE_APPWRITE_PROJECT_ID,
};

// Basic validation: ensure Vite env vars are present. In Vite, client-side env vars
// must be prefixed with `VITE_` and defined in a `.env` file (not PowerShell $env lines).
if (!appwriteConfig.endpoint || !appwriteConfig.projectId) {
  console.error(
    '[AppWriteConfig] Missing Appwrite config. Ensure `.env` contains VITE_APPWRITE_ENDPOINT and VITE_APPWRITE_PROJECT_ID.'
  );
}

const client = new Client();
if (appwriteConfig.endpoint) client.setEndpoint(appwriteConfig.endpoint);
if (appwriteConfig.projectId) client.setProject(appwriteConfig.projectId);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export { appwriteConfig, client };