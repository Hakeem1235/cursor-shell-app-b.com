# Firebase Setup Guide for B.Com Buddy

## 🔥 **Current Status**
✅ Firebase Project Created: `bcombuddyshelladmin-01`
✅ Firebase CLI installed and authenticated
✅ Firebase configuration files created
✅ Shell App enhanced with Firebase integration

## 📋 **Next Steps Required**

### 1. Enable Firebase Services

Visit the Firebase Console: https://console.firebase.google.com/project/bcombuddyshelladmin-01/overview

#### **Enable Firestore Database:**
1. Go to **Firestore Database** in the left sidebar
2. Click **Create Database**
3. Choose **Start in test mode** (we'll update security rules later)
4. Select a location (choose closest to your users)
5. Click **Done**

#### **Enable Authentication:**
1. Go to **Authentication** in the left sidebar
2. Click **Get Started**
3. Go to **Sign-in method** tab
4. Enable **Email/Password** authentication
5. Optionally enable **Google** sign-in

#### **Enable Storage:**
1. Go to **Storage** in the left sidebar
2. Click **Get Started**
3. Choose **Start in test mode**
4. Select a location (same as Firestore)

### 2. Get Firebase Configuration

#### **Get Web App Configuration:**
1. Go to **Project Settings** (gear icon)
2. Scroll down to **Your apps** section
3. Click **Add app** → **Web**
4. Register app with name: "B.Com Buddy Shell"
5. Copy the configuration object

#### **Update Firebase Config:**
Replace the placeholder values in `src/lib/firebase.ts` with your actual configuration:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "bcombuddyshelladmin-01.firebaseapp.com",
  projectId: "bcombuddyshelladmin-01",
  storageBucket: "bcombuddyshelladmin-01.appspot.com",
  messagingSenderId: "444929101063",
  appId: "your-actual-app-id"
};
```

### 3. Deploy Firebase Configuration

After enabling services, run:

```bash
# Deploy Firestore rules and indexes
npx firebase-tools deploy --only firestore

# Deploy hosting configuration
npx firebase-tools deploy --only hosting
```

### 4. Create Sample Data

Once Firestore is enabled, you can create sample data for testing:

#### **Sample Tutor:**
```javascript
{
  name: "Physics Tutor",
  subject: "Physics",
  subdomain_url: "https://tutor-physics.bcombuddy.com",
  description: "AI-powered physics tutor for B.Com students",
  model_provider: "openai",
  config_json: {
    system_prompt: "You are a helpful physics tutor for B.Com students...",
    few_shot_examples: [
      {input: "What is Newton's first law?", output: "Newton's first law states..."}
    ],
    temperature: 0.7,
    max_tokens: 1000
  },
  status: "active",
  created_at: new Date(),
  updated_at: new Date(),
  created_by: "admin-user-id"
}
```

#### **Sample Simulator:**
```javascript
{
  name: "Financial Statement Simulator",
  topic: "Accounting",
  subdomain_url: "https://sim-financial.bcombuddy.com",
  metadata_json: {
    difficulty: "intermediate",
    tags: ["accounting", "financial-statements", "balance-sheet"],
    thumbnail_url: "https://example.com/thumbnail.jpg",
    estimated_duration: 30,
    learning_objectives: ["Understand balance sheets", "Learn income statements"]
  },
  status: "active",
  created_at: new Date(),
  updated_at: new Date(),
  created_by: "admin-user-id"
}
```

### 5. Test Micro-App Loading

After setup, test the micro-app loading:

1. Start the development server: `npm run dev`
2. Visit: `http://localhost:5173/micro/tutor/[tutor-id]`
3. The app should load the tutor from Firestore and display it in an iframe

## 🚀 **Deployment**

### **For Production:**
1. Update Firestore security rules for production
2. Configure custom domains for subdomains
3. Set up CI/CD pipelines for each micro-app
4. Configure Firebase Hosting for each subdomain

### **Environment Variables:**
Create `.env.local` file:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=bcombuddyshelladmin-01.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=bcombuddyshelladmin-01
VITE_FIREBASE_STORAGE_BUCKET=bcombuddyshelladmin-01.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=444929101063
VITE_FIREBASE_APP_ID=your-app-id
```

## 📊 **Project Structure**

```
bcom-buddy-shell/
├── src/
│   ├── lib/
│   │   └── firebase.ts          # Firebase configuration
│   ├── services/
│   │   └── microAppRegistry.ts  # Micro-app registry service
│   ├── components/
│   │   ├── MicroAppLoader.tsx   # Dynamic micro-app loader
│   │   └── MicroAppRoute.tsx    # Route wrapper for micro-apps
│   └── App.tsx                  # Updated with micro-app routes
├── firebase.json                # Firebase configuration
├── firestore.rules              # Firestore security rules
└── firestore.indexes.json       # Firestore indexes
```

## 🔧 **Troubleshooting**

### **Common Issues:**

1. **Firestore not enabled**: Enable it in Firebase Console
2. **Authentication errors**: Check Firebase Auth is enabled
3. **CORS issues**: Update CSP headers in firebase.json
4. **Iframe loading**: Ensure subdomain URLs are accessible

### **Development Tips:**

1. Use Firebase Emulator for local development
2. Test with sample data before connecting real micro-apps
3. Monitor Firebase Console for errors
4. Use Firebase Analytics to track usage

## 📞 **Support**

If you encounter issues:
1. Check Firebase Console for error messages
2. Review Firebase documentation
3. Check browser console for JavaScript errors
4. Verify all Firebase services are enabled
