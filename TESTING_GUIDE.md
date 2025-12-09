# Testing the Authentication System

## Quick Start

### 1. **Create a Test User**

Go to `/signup` and create a new account:
- Enter a full name
- Enter an email address
- Create a password (minimum 8 characters)
- Confirm your password
- Click "Sign Up"

You'll be automatically logged in and redirected to the courses page.

### 2. **Login**

Go to `/login` and enter:
- The email you just created
- The password you set

You'll be redirected to `/course` after successful login.

### 3. **Access Protected Routes**

Once logged in, you can access:
- `/course` - View all courses
- `/course/:courseId` - View specific course content
- `/admin` - Admin dashboard (if you have admin access)

If you try to access these routes without logging in, you'll be redirected to `/login`.

### 4. **Logout**

Use the logout button in the app to sign out. Your session will be cleared.

## File Structure

```
src/
├── context/
│   └── AuthContext.jsx          # Global auth state & functions
├── components/
│   └── ProtectedRoute.jsx        # Route protection wrapper
├── auth.js                       # Appwrite auth functions
├── AppWriteConfig.js             # Appwrite client setup
├── appwrite.js                   # Exports for easy imports
├── Login.jsx                     # Login component
├── Signup.jsx                    # Signup component
└── CourseApp.jsx                 # Main router with AuthProvider
```

## Using the Auth Hook in Your Components

```jsx
import { useAuth } from './context/AuthContext';

export default function MyComponent() {
  const { 
    user,                 // Current logged-in user object
    isAuthenticated,      // Boolean - is user logged in?
    isLoading,           // Boolean - auth check in progress?
    error,               // Error message if any
    login,               // Function to login
    signUp,              // Function to signup
    logout,              // Function to logout
    checkUserStatus      // Function to refresh user status
  } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please log in first</div>;
  }

  return <div>Hello, {user.name}!</div>;
}
```

## API Methods

### signup(email, password, name)
```jsx
const { signUp } = useAuth();

try {
  await signUp('user@example.com', 'password123', 'John Doe');
  // User is now logged in
} catch (error) {
  console.error('Signup failed:', error);
}
```

### login(email, password)
```jsx
const { login } = useAuth();

try {
  const user = await login('user@example.com', 'password123');
  console.log('Logged in as:', user.name);
} catch (error) {
  console.error('Login failed:', error);
}
```

### logout()
```jsx
const { logout } = useAuth();

try {
  await logout();
  // User is now logged out
} catch (error) {
  console.error('Logout failed:', error);
}
```

## Testing Scenarios

### ✅ Successful Registration
1. Go to `/signup`
2. Fill in all fields
3. Click "Sign Up"
4. Should see success message and redirect to `/course`

### ✅ Successful Login
1. Go to `/login`
2. Enter registered email and password
3. Click "Login"
4. Should see success message and redirect to `/course`

### ✅ Protected Route Access
1. Log out (clear localStorage)
2. Try to visit `/course` directly
3. Should redirect to `/login`

### ✅ Password Validation
1. Go to `/signup`
2. Try entering password less than 8 characters
3. Form should show error

### ✅ Password Mismatch
1. Go to `/signup`
2. Enter different passwords in password fields
3. Should show error message

## Troubleshooting

### "Email already registered"
- The email is already in use. Try a different email address.

### "Invalid credentials"
- Check that your email and password are correct.

### "Session expired"
- Log in again. Sessions may expire after a certain period.

### "Failed to connect to Appwrite"
- Check that `VITE_APPWRITE_ENDPOINT` and `VITE_APPWRITE_PROJECT_ID` are correct in `.env`
- Verify your internet connection

## Database Integration

To integrate user data with your courses:

```jsx
import { useAuth } from './context/AuthContext';
import { databases } from './appwrite';

function CourseComponent() {
  const { user } = useAuth();

  useEffect(() => {
    // Save user progress to database
    async function saveProgress() {
      await databases.updateDocument(
        'db-id',
        'collection-id',
        'doc-id',
        { userId: user.$id, progress: 50 }
      );
    }
    saveProgress();
  }, [user]);

  return <div>Course</div>;
}
```

---

**Happy testing!** 🎉
