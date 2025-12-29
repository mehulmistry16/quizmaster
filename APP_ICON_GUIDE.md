# App Icon Generation Guide

This guide explains how to create app icons for Android and iOS based on the QuizMaster logo design.

## Icon Design

The app icon should feature:

- **Main Circle**: Dark background (#262626) with a white question mark "?"
- **Question Mark**: White, bold, italic style
- **Decorative Elements**: Small green (#4CAF50) and red (#FF6B6B) circles positioned around the main circle
- **App Name**: "QuizMaster" text below (optional for icon)

## Quick Method: Online Tools

### Option 1: AppIcon.co

1. Go to https://www.appicon.co/
2. Upload a 1024x1024 PNG image of your logo
3. Download the generated icons for both Android and iOS
4. Extract and place them in the appropriate folders

### Option 2: Icon Kitchen

1. Go to https://icon.kitchen/
2. Upload your base icon (1024x1024)
3. Generate and download icons for both platforms

## Manual Method

### Step 1: Create Base Icon

Create a 1024x1024 PNG image with:

- Dark circular background (#262626)
- White question mark "?" in the center (bold, italic)
- Small decorative circles (green and red)

### Step 2: Android Icons

Place icons in these locations:

```
android/app/src/main/res/
├── mipmap-mdpi/
│   ├── ic_launcher.png (48x48)
│   └── ic_launcher_round.png (48x48)
├── mipmap-hdpi/
│   ├── ic_launcher.png (72x72)
│   └── ic_launcher_round.png (72x72)
├── mipmap-xhdpi/
│   ├── ic_launcher.png (96x96)
│   └── ic_launcher_round.png (96x96)
├── mipmap-xxhdpi/
│   ├── ic_launcher.png (144x144)
│   └── ic_launcher_round.png (144x144)
└── mipmap-xxxhdpi/
    ├── ic_launcher.png (192x192)
    └── ic_launcher_round.png (192x192)
```

### Step 3: iOS Icons

Place icons in:

```
ios/QuizMaster/Images.xcassets/AppIcon.appiconset/
```

Required sizes:

- 40x40 (@2x = 80x80)
- 40x40 (@3x = 120x120)
- 60x60 (@2x = 120x120)
- 60x60 (@3x = 180x180)
- 1024x1024 (App Store)

Update `Contents.json` to reference these files.

## Using ImageMagick (Command Line)

If you have ImageMagick installed, you can resize your base icon:

```bash
# Example: Resize base icon to Android sizes
convert base_icon_1024.png -resize 48x48 android/app/src/main/res/mipmap-mdpi/ic_launcher.png
convert base_icon_1024.png -resize 72x72 android/app/src/main/res/mipmap-hdpi/ic_launcher.png
# ... and so on
```

## Design Reference

The logo component in `src/components/AppLogo.tsx` shows the exact design:

- Main circle with question mark
- Decorative colored circles
- Dark background color

Use this as a reference when creating your icon images.
