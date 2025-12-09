# Auth System - Quick Reference

## Import & Use in 30 seconds

```jsx
// 1. Import the hook
import { useAuth } from './context/AuthContext';

// 2. Use it in your component
export default function MyComponent() {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    login, 
    logout, 
    signUp 
  } = useAuth();

  // 3. Use auth state
  if (isLoading) return <Loading />;
  if (!isAuthenticated) return <NeedLogin />;
  
  return <Dashboard user={user} />;
}
```

## Protect a Route

```jsx
import ProtectedRoute from './components/ProtectedRoute';

<Route 
  path="/course" 
  element={<ProtectedRoute><CourseDashboard /></ProtectedRoute>}
/>
```

## Core Functions

```js
// Login
const user = await login('email@example.com', 'password');

// Signup
await signUp('email@example.com', 'password', 'John Doe');

// Logout
await logout();

// Get current user
const currentUser = user; // Available from useAuth()

// Check if authenticated
if (isAuthenticated) { /* ... */ }

// Check loading state
if (isLoading) { /* ... */ }

// Get error
if (error) { /* ... */ }
```

## Auth State Properties

```js
const {
  user,              // User object { $id, name, email, ... }
  isAuthenticated,   // boolean
  isLoading,         // boolean - auth check in progress
  error,             // string - error message if any
  login,             // (email, password) => Promise
  signUp,            // (email, password, name) => Promise
  logout,            // () => Promise
  checkUserStatus    // () => Promise - refresh user data
} = useAuth();
```

## User Object Properties

```js
user = {
  $id,              // Unique user ID (string)
  name,             // User's display name
  email,            // User's email address
  labels,           // User labels/roles (array)
  preferences,      // User preferences (object)
  status,           // Account status (boolean)
  passwordUpdate,   // Last password update time
  $createdAt,       // Account creation timestamp
  $updatedAt        // Last update timestamp
}
```

## Common Patterns

### Check if Admin
```jsx
const isAdmin = user?.labels?.includes('admin');
```

### Redirect if Not Logged In
```jsx
import { Navigate } from 'react-router-dom';

if (!isAuthenticated) return <Navigate to="/login" />;
```

### Show User Name
```jsx
<h1>Welcome, {user?.name}!</h1>
```

### Handle Login Errors
```jsx
try {
  await login(email, password);
} catch (err) {
  setError(err.message);
}
```

### Save to LocalStorage
```jsx
useEffect(() => {
  if (user) {
    localStorage.setItem('userId', user.$id);
  }
}, [user]);
```

## File Locations

| What | File |
|------|------|
| Auth Context | `src/context/AuthContext.jsx` |
| Auth Functions | `src/auth.js` |
| Config | `src/AppWriteConfig.js` |
| Protected Route | `src/components/ProtectedRoute.jsx` |
| Router Setup | `src/CourseApp.jsx` |

## Routes

| Path | Protected | Use |
|------|-----------|-----|
| `/login` | No | Login page |
| `/signup` | No | Registration |
| `/course` | **Yes** | Dashboard |
| `/admin` | **Yes** | Admin panel |

## Dependencies

```json
{
  "appwrite": "^21.5.0",
  "react": "^19.1.1",
  "react-router-dom": "^7.9.4"
}
```

## Environment Variables

```env
VITE_APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=6932843d002f861cf358
VITE_APPWRITE_API_KEY=your_api_key_here
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find useAuth" | Make sure you're inside `<AuthProvider>` |
| Blank page | Check ProtectedRoute in CourseApp.jsx |
| 404 errors | Import paths must be relative |
| Session lost | Check browser storage settings |
| Login not working | Verify email/password in Appwrite console |

## Full Example Component

```jsx
import { useAuth } from './context/AuthContext';

export default function Profile() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  if (isLoading) {
    return <div>Loading profile...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please log in to view profile</div>;
  }

  return (
    <div>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

**That's it! You're ready to use the auth system.** 🚀
