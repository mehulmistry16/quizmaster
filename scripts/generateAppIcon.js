/**
 * Script to generate app icons for Android and iOS
 * This script creates icon images based on the QuizMaster logo design
 * 
 * Requirements: 
 * - Install canvas: npm install canvas --save-dev
 * - Or use an online tool like https://www.appicon.co/ or https://icon.kitchen/
 * 
 * For now, this script provides the design specifications.
 * You can use online tools or image editing software to create the icons.
 */

const fs = require('fs');
const path = require('path');

// Icon specifications based on the QuizMaster logo
const iconSpec = {
  // Main circle (dark background)
  backgroundColor: '#262626',
  // Question mark (white)
  textColor: '#FFFFFF',
  // Decorative circles
  accentColor1: '#4CAF50', // Green
  accentColor2: '#FF6B6B',  // Red
};

// Android icon sizes (in dp, need to multiply by density)
const androidSizes = {
  'mipmap-mdpi': 48,      // 1x
  'mipmap-hdpi': 72,      // 1.5x
  'mipmap-xhdpi': 96,     // 2x
  'mipmap-xxhdpi': 144,   // 3x
  'mipmap-xxxhdpi': 192,  // 4x
};

// iOS icon sizes
const iosSizes = [
  { size: 20, scale: 2 },  // 40x40
  { size: 20, scale: 3 },  // 60x60
  { size: 29, scale: 2 },  // 58x58
  { size: 29, scale: 3 },  // 87x87
  { size: 40, scale: 2 },  // 80x80
  { size: 40, scale: 3 },  // 120x120
  { size: 60, scale: 2 },  // 120x120
  { size: 60, scale: 3 },  // 180x180
  { size: 1024, scale: 1 }, // 1024x1024 (App Store)
];

console.log('App Icon Generation Guide');
console.log('========================');
console.log('\nIcon Design Specifications:');
console.log('- Background: Dark circle (#262626)');
console.log('- Question Mark: White, bold, italic');
console.log('- Decorative Elements: Green (#4CAF50) and Red (#FF6B6B) circles');
console.log('\nTo generate icons:');
console.log('1. Use an online tool like https://www.appicon.co/');
console.log('2. Or use ImageMagick/Canvas to programmatically generate');
console.log('3. Create a 1024x1024 base icon with the logo design');
console.log('\nAndroid icons needed:');
Object.entries(androidSizes).forEach(([folder, size]) => {
  console.log(`- ${folder}/ic_launcher.png: ${size}x${size}`);
  console.log(`- ${folder}/ic_launcher_round.png: ${size}x${size}`);
});
console.log('\niOS icons needed:');
iosSizes.forEach(({ size, scale }) => {
  const actualSize = size * scale;
  console.log(`- ${actualSize}x${actualSize} (@${scale}x)`);
});

