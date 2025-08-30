// Firebase Configuration Validator
// This script checks if your Firebase configuration is properly set up

console.log('🔥 Firebase Configuration Validator');
console.log('===================================');
console.log('');

// Check if the firebase config file exists and has proper structure
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfigPath = path.join(__dirname, 'src', 'lib', 'firebase.ts');

try {
  const firebaseConfigContent = fs.readFileSync(firebaseConfigPath, 'utf8');
  
  console.log('✅ Firebase configuration file found');
  
  // Check for placeholder values
  const hasPlaceholderApiKey = firebaseConfigContent.includes('AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
  const hasPlaceholderAppId = firebaseConfigContent.includes('1:444929101063:web:XXXXXXXXXXXXXXXXXXXX');
  
  if (hasPlaceholderApiKey || hasPlaceholderAppId) {
    console.log('⚠️  WARNING: Firebase configuration contains placeholder values!');
    console.log('');
    console.log('📋 You need to update src/lib/firebase.ts with your actual Firebase configuration:');
    console.log('');
    console.log('1. Go to Firebase Console: https://console.firebase.google.com/project/bcombuddyshelladmin-01/settings/general');
    console.log('2. Scroll down to "Your apps" section');
    console.log('3. Click "Add app" → "Web"');
    console.log('4. Register the app and copy the configuration');
    console.log('5. Replace the placeholder values in src/lib/firebase.ts');
    console.log('');
    console.log('Example configuration:');
    console.log('const firebaseConfig = {');
    console.log('  apiKey: "AIzaSyB...", // Your actual API key');
    console.log('  authDomain: "bcombuddyshelladmin-01.firebaseapp.com",');
    console.log('  projectId: "bcombuddyshelladmin-01",');
    console.log('  storageBucket: "bcombuddyshelladmin-01.appspot.com",');
    console.log('  messagingSenderId: "444929101063",');
    console.log('  appId: "1:444929101063:web:..." // Your actual App ID');
    console.log('};');
    console.log('');
    console.log('❌ Cannot test Firebase connection until configuration is updated.');
  } else {
    console.log('✅ Firebase configuration appears to be properly set up');
    console.log('');
    console.log('🚀 Ready to test Firebase connection!');
    console.log('');
    console.log('📱 To test the connection:');
    console.log('1. Make sure your development server is running: npm run dev');
    console.log('2. Visit: http://localhost:5173/firebase-test');
    console.log('3. Click "Run Tests" to verify all Firebase services');
    console.log('');
    console.log('🔗 Firebase Console: https://console.firebase.google.com/project/bcombuddyshelladmin-01/overview');
  }
  
} catch (error) {
  console.log('❌ Error reading Firebase configuration file:', error.message);
  console.log('');
  console.log('📁 Make sure src/lib/firebase.ts exists and is properly configured.');
}

console.log('');
console.log('📋 Firebase Services Checklist:');
console.log('==============================');
console.log('');
console.log('✅ Firebase Project: bcombuddyshelladmin-01');
console.log('❓ Firestore Database: Enable at https://console.firebase.google.com/project/bcombuddyshelladmin-01/firestore');
console.log('❓ Authentication: Enable at https://console.firebase.google.com/project/bcombuddyshelladmin-01/authentication');
console.log('❓ Storage: Enable at https://console.firebase.google.com/project/bcombuddyshelladmin-01/storage');
console.log('❓ Web App: Add at https://console.firebase.google.com/project/bcombuddyshelladmin-01/settings/general');
console.log('');
console.log('🎯 Once all services are enabled and configuration is updated, run the test!');
