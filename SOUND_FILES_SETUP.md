# Sound Files Setup

This app uses sound effects for quiz interactions. To enable sounds, you need to add sound files to your project.

## Required Sound Files

1. **correct.mp3** - Plays when a correct answer is selected
2. **incorrect.mp3** - Plays when an incorrect answer is selected
3. **celebration.mp3** - Plays when the quiz is completed

## Adding Sound Files

### For Android:

1. Create the following directory structure:
   ```
   android/app/src/main/res/raw/
   ```

2. Place your sound files in the `raw` folder:
   - `correct.mp3`
   - `incorrect.mp3`
   - `celebration.mp3`

### For iOS:

1. Open your project in Xcode
2. Right-click on your project in the Project Navigator
3. Select "Add Files to [YourProjectName]..."
4. Navigate to your sound files and add them
5. Make sure "Copy items if needed" is checked
6. Select "Create groups" (not "Create folder references")
7. Click "Add"

## Sound File Recommendations

- **Format**: MP3 or WAV
- **Duration**: 
  - Correct/Incorrect: 0.5-1 second
  - Celebration: 2-3 seconds
- **Volume**: Keep at moderate levels to avoid startling users

## Testing

After adding sound files, rebuild your app:
- Android: `cd android && ./gradlew clean && cd .. && npx react-native run-android`
- iOS: `cd ios && pod install && cd .. && npx react-native run-ios`

## Note

If sound files are not found, the app will continue to work but without sound effects. Check the console logs for any sound loading errors.


