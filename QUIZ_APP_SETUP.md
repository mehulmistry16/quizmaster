# Quiz App Setup Guide

## 📋 Overview

This Quiz App includes:

- User authentication (Email/Password)
- Bottom Tab Navigation (Quiz & Profile)
- Quiz categories with questions
- Timer-based quiz sessions
- Score tracking and history
- Firebase Firestore integration

## 🚀 Setup Instructions

### 1. Firebase Firestore Setup

#### Create Firestore Collections:

**Collection: `questions`**

- Document structure:

```json
{
  "question": "What is the chemical symbol for water?",
  "options": ["H2O", "CO2", "O2", "NaCl"],
  "correctAnswer": 0,
  "category": "science",
  "difficulty": "Medium"
}
```

**Collection: `quizResults`**

- Document structure:

```json
{
  "userId": "user_id_here",
  "category": "Science",
  "score": 8,
  "totalQuestions": 10,
  "percentage": 80,
  "date": "timestamp"
}
```

### 2. Firestore Security Rules

Add these rules to your Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Questions - read only for authenticated users
    match /questions/{questionId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins can write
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

### 3. Add Sample Questions to Firestore

You can add questions manually through Firebase Console or use the sample questions provided in `src/services/quizService.ts`.

The app will work with sample questions if Firestore is not configured, but for production, add questions to Firestore.

## 📱 App Structure

### Navigation Flow:

1. **Auth Stack** (Unauthenticated)

   - Login Screen
   - Signup Screen

2. **App Stack** (Authenticated)
   - **Main Tabs:**
     - Home/Quiz Tab - Category selection
     - Profile Tab - User profile and history
   - **Quiz Screens:**
     - Quiz Screen - Questions with timer
     - Results Screen - Score and review
   - **Profile Screens:**
     - Update Profile Screen

### Key Features:

✅ **Home Screen:**

- Displays quiz categories
- Shows user stats (total quizzes, average score)
- Category selection

✅ **Quiz Screen:**

- 30-second timer per question
- Progress indicator
- Multiple choice options
- Skip and Next buttons
- Auto-submit on timeout

✅ **Results Screen:**

- Score percentage
- Correct/Wrong breakdown
- Review answers option
- Play again button

✅ **Profile Screen:**

- User information
- Quiz history
- Update profile option
- Logout

## 🔧 Configuration

### Categories Available:

- Science 🔬
- History 📜
- Sports ⚽
- Movies 🎬
- Geography 🌍

### Quiz Settings:

- Questions per quiz: 10
- Time per question: 30 seconds
- Scoring: 1 point per correct answer

## 📊 Data Storage

### Firebase Firestore:

- Questions database
- Quiz results
- User statistics

### AsyncStorage (Local):

- Quiz history (backup)
- User phone numbers
- Offline quiz data

## 🎯 Next Steps (Optional Enhancements):

1. **Leaderboard** - Global rankings
2. **Difficulty Levels** - Easy, Medium, Hard
3. **Image Questions** - Visual quiz questions
4. **Sound Effects** - Audio feedback
5. **Animations** - Smooth transitions
6. **Review Answers Screen** - Detailed answer review
7. **Daily Challenges** - Special quiz events
8. **Achievements** - Badges and rewards

## 🐛 Troubleshooting

### Questions not loading?

- Check Firebase Firestore connection
- Verify `questions` collection exists
- Check Firestore security rules
- App will fallback to sample questions if Firestore fails

### Quiz results not saving?

- Verify user is authenticated
- Check Firestore security rules for `quizResults`
- Check network connection
- Results are also saved locally as backup

### Navigation issues?

- Ensure all screens are registered in App.tsx
- Check navigation params are passed correctly

## 📝 Notes

- The app uses sample questions if Firestore is not configured
- All quiz results are saved both to Firestore and AsyncStorage
- Timer automatically moves to next question when time expires
- Score is calculated in real-time during the quiz

