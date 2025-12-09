# Appwrite Database Setup Guide - User Progress Tracking

## Prerequisites
- Appwrite project with Database ID: `6932a9b600284fa3d8ff`
- User authentication already set up

## Steps to Create User Progress Collection

### 1. Create Collection in Appwrite Console

**Database:** `zikria` (ID: `6932a9b600284fa3d8ff`)
**Collection Name:** `user_progress`
**Collection ID:** `user_progress`

### 2. Add Attributes to Collection

Create the following attributes:

```
Attribute Name: userId
Type: String
Required: Yes
Size: 255

Attribute Name: courseId
Type: String
Required: Yes
Size: 255

Attribute Name: completedModules
Type: String (or JSON if supported)
Required: No
Default: []
Note: Stores array of completed module IDs as JSON string

Attribute Name: completedTopics
Type: String (or JSON if supported)
Required: No
Default: []
Note: Stores array of completed topic IDs as JSON string

Attribute Name: lastAccessedModule
Type: String
Required: No
Size: 255

Attribute Name: lastAccessedTopic
Type: String
Required: No
Size: 255

Attribute Name: createdAt
Type: DateTime
Required: Yes
Default: Now

Attribute Name: lastUpdated
Type: DateTime
Required: Yes
Default: Now
```

### 3. Set Permissions

In the Collection's Permissions tab, set:

**Read:**
- `user:{userId}` (users can read their own progress)

**Create:**
- `users:` (any authenticated user can create)

**Update:**
- `user:{userId}` (users can update their own)

**Delete:**
- `user:{userId}` (users can delete their own)

### 4. Verify Collection

- Collection ID should be: `user_progress`
- Database ID should be: `6932a9b600284fa3d8ff`

## How Progress Tracking Works

1. **On Topic Completion:**
   - User marks topic complete in CourseContent
   - `markTopicComplete()` saves to Appwrite
   - Topic ID added to `completedTopics` array
   - `lastAccessedTopic` updated

2. **On Module Completion:**
   - When all topics in module are completed
   - `markModuleComplete()` saves to Appwrite
   - Module ID added to `completedModules` array
   - `lastAccessedModule` updated

3. **On User Login (Next Session):**
   - `getLastAccessedPosition()` retrieves saved progress
   - UI renders last accessed module/topic
   - User resumes from where they left off

4. **Completed Modules/Topics:**
   - Marked with checkmarks
   - Visual indicator shows progress
   - Persists across sessions

## Testing Progress Persistence

1. Log in with admin credentials (e.g., `admin` / `admin12345@`)
2. Open a course
3. Mark 2 modules and some topics as complete
4. Close app / logout
5. Log back in
6. Open same course
7. Should see modules/topics already marked as complete
8. Resume button/UI should show last accessed position

## Troubleshooting

**Issue:** Progress not saving
- Check browser console for API errors
- Verify Appwrite collection exists with correct ID
- Ensure user is authenticated (check `useAuth()`)
- Check localStorage fallback works as temporary solution

**Issue:** "Permission Denied" errors
- Verify collection permissions include `user:{userId}`
- Check that authenticated user can read/write their own documents

**Issue:** Data shows `[object Object]` or corrupt array
- Array attributes need to be stored as JSON strings
- `progressService.js` handles serialization

## Related Code

- Service: `src/services/progressService.js`
- Integration: `src/CourseContent.jsx` (uses progress service)
- Auth: `src/context/AuthContext.jsx` (provides user ID)

---

**Next:** After creating collection in Appwrite Console, the progress tracking will work automatically!
