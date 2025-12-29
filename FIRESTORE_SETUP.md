# Firebase Firestore Setup Guide

## 📋 Collection Structure

### 1. Collection: `questions`

Each document should have the following structure:

```json
{
  "question": "What is the chemical symbol for water?",
  "options": ["H2O", "CO2", "O2", "NaCl"],
  "correctAnswer": 0,
  "category": "science",
  "difficulty": "Medium"
}
```

**Field Descriptions:**
- `question` (string): The question text
- `options` (array of strings): Array of 4 answer options
- `correctAnswer` (number): Index of the correct answer (0-3)
- `category` (string): Category ID (e.g., "science", "history", "sports", "movies", "geography")
- `difficulty` (string, optional): "Easy", "Medium", or "Hard"

**Example Documents:**

```json
// Document 1
{
  "question": "What is the chemical symbol for water?",
  "options": ["H2O", "CO2", "O2", "NaCl"],
  "correctAnswer": 0,
  "category": "science",
  "difficulty": "Medium"
}

// Document 2
{
  "question": "In which year did World War II end?",
  "options": ["1943", "1944", "1945", "1946"],
  "correctAnswer": 2,
  "category": "history",
  "difficulty": "Medium"
}
```

### 2. Collection: `quizResults`

Each document should have the following structure:

```json
{
  "userId": "user_firebase_uid",
  "category": "Science",
  "score": 8,
  "totalQuestions": 10,
  "percentage": 80,
  "date": "2024-01-15T10:30:00Z"
}
```

**Field Descriptions:**
- `userId` (string): Firebase Auth user ID
- `category` (string): Category name
- `score` (number): Number of correct answers
- `totalQuestions` (number): Total number of questions
- `percentage` (number): Score percentage (0-100)
- `date` (timestamp): Server timestamp when quiz was completed

## 🔒 Firestore Security Rules

Add these rules in Firebase Console > Firestore Database > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Questions - read only for authenticated users
    match /questions/{questionId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins can write via console
    }

    // Quiz Results - users can read/write their own results
    match /quizResults/{resultId} {
      allow read: if request.auth != null &&
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null &&
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if false;
    }
  }
}
```

## 📊 Firestore Indexes

If you get an error about missing index, create a composite index:

1. Go to Firebase Console > Firestore Database > Indexes
2. Click "Create Index"
3. Collection ID: `quizResults`
4. Fields to index:
   - `userId` (Ascending)
   - `date` (Descending)
5. Click "Create"

Or use the link provided in the error message.

## ✅ Verification Steps

1. **Check Questions Collection:**
   - Go to Firebase Console > Firestore Database
   - Verify `questions` collection exists
   - Check that documents have all required fields
   - Verify `category` field matches category IDs used in app

2. **Test Firestore Connection:**
   - Run the app
   - Select a category to start a quiz
   - Check console logs for:
     - "Fetching questions from Firestore for category: [category]"
     - "Found X questions in Firestore"
     - "Returning X questions from Firestore"

3. **Verify Quiz Results:**
   - Complete a quiz
   - Check console for: "Quiz result saved to Firestore successfully"
   - Verify in Firestore Console that `quizResults` collection has new document

## 🐛 Troubleshooting

### Questions not loading from Firestore?

1. **Check Collection Name:**
   - Ensure collection is named exactly `questions` (lowercase)

2. **Check Category Field:**
   - Verify `category` field in Firestore matches category IDs:
     - "science"
     - "history"
     - "sports"
     - "movies"
     - "geography"

3. **Check Field Types:**
   - `options` must be an array
   - `correctAnswer` must be a number (0-3)
   - `category` must be a string

4. **Check Security Rules:**
   - User must be authenticated
   - Rules must allow read access

5. **Check Console Logs:**
   - Look for error messages in console
   - App will fallback to sample questions if Firestore fails

### Quiz Results not saving?

1. **Check User Authentication:**
   - User must be logged in
   - `userId` must match authenticated user's UID

2. **Check Security Rules:**
   - Rules must allow create for authenticated users
   - `userId` in request must match `request.auth.uid`

3. **Check Network:**
   - Ensure device has internet connection
   - Results are saved locally as backup

### Index Error?

If you see: "The query requires an index..."

1. Click the link in the error message, OR
2. Manually create the index in Firebase Console:
   - Collection: `quizResults`
   - Fields: `userId` (Ascending), `date` (Descending)

## 📝 Notes

- The app will automatically fallback to sample questions if Firestore is unavailable
- Quiz results are saved both to Firestore and local storage (AsyncStorage)
- Questions are randomly shuffled each time they're fetched
- The app logs detailed information to help debug Firestore connections

