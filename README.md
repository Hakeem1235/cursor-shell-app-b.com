# B.Com Buddy Shell - Learning Management System

A comprehensive learning management system designed specifically for B.Com students, featuring a hierarchical content structure with dynamic rendering and real-time updates.

## 🚀 Features

### Shell App (User-Facing)
- **Dynamic Learning Modules**: Hierarchical structure (Module → Topic → Subtopic → Content)
- **Rich Content Display**: Text content, embedded videos, and audio players
- **Real-time Updates**: Content changes reflect immediately
- **Responsive Design**: Dark/light theme support with modern UI
- **AI Tutors Section**: Access to external AI tutor applications
- **Simulators Section**: Interactive learning simulators
- **Exam Prep Section**: Comprehensive exam preparation resources

### Admin Panel (Management Backend)
- **Complete CRUD Operations**: Create, edit, delete all content types
- **Hierarchical Management**: Manage modules, topics, subtopics, and content
- **Media Management**: Add multiple videos and audio files per subtopic
- **Rich Text Editor**: HTML content support for detailed formatting
- **Order Management**: Reorder content with drag-and-drop functionality
- **Status Control**: Draft, active, and inactive content states

## 🏗️ Architecture

### Database Structure (Firebase Firestore)

```
learning_modules/
├── id
├── title
├── description
├── order
├── status
└── timestamps

topics/
├── id
├── module_id (reference)
├── title
├── description
├── order
├── status
└── timestamps

subtopics/
├── id
├── topic_id (reference)
├── title
├── description
├── order
├── status
└── timestamps

content/
├── id
├── subtopic_id (reference)
├── text (HTML)
├── last_updated
└── timestamps

videos/
├── id
├── subtopic_id (reference)
├── url
├── title
├── description
├── order
├── status
└── timestamps

audios/
├── id
├── subtopic_id (reference)
├── url
├── title
├── description
├── order
├── status
└── timestamps

ai_tutors/
├── id
├── name
├── description
├── url
├── order
├── status
└── timestamps

simulators/
├── id
├── name
├── description
├── url
├── order
├── status
└── timestamps

exam_prep/
├── id
├── name
├── description
├── url
├── order
├── status
└── timestamps
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase project with Firestore enabled

### 1. Clone and Install
```bash
git clone <repository-url>
cd bcom-buddy-shell
npm install
```

### 2. Firebase Configuration
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Update `src/lib/firebase.ts` with your Firebase config
4. Deploy Firestore rules:
```bash
firebase deploy --only firestore:rules
```

### 3. Set Up Sample Data
```bash
node setup-sample-data.js
```

### 4. Start Development Server
```bash
npm run dev
```

## 📁 Project Structure

```
src/
├── components/
│   ├── admin/           # Admin-specific components
│   ├── ui/              # Reusable UI components
│   ├── Navbar.tsx       # Main navigation
│   └── Sidebar.tsx      # Dynamic sidebar with real-time data
├── contexts/
│   ├── AuthContext.tsx  # User authentication
│   ├── AdminAuthContext.tsx # Admin authentication
│   └── ThemeContext.tsx # Theme management
├── hooks/
│   └── use-toast.ts     # Toast notifications
├── lib/
│   ├── firebase.ts      # Firebase configuration
│   └── utils.ts         # Utility functions
├── pages/
│   ├── admin/           # Admin panel pages
│   │   ├── LearningModuleForm.tsx
│   │   ├── TopicsPage.tsx
│   │   ├── SubtopicContentPage.tsx
│   │   └── ...
│   ├── Dashboard.tsx    # Main dashboard
│   ├── LearningModulePage.tsx # Dynamic learning content
│   └── ...
├── services/
│   ├── adminService.ts  # Admin CRUD operations
│   └── shellService.ts  # Shell app data fetching
└── App.tsx              # Main application router
```

## 🔧 Usage

### Admin Panel Workflow

1. **Create Learning Module**
   - Navigate to Admin Panel → Learning Modules
   - Click "Create Module"
   - Fill in title, description, and set status

2. **Add Topics**
   - Click "Manage Topics" on a module
   - Create topics with descriptions and order

3. **Create Subtopics**
   - Click on a topic to manage its subtopics
   - Add subtopics with titles and descriptions

4. **Add Content**
   - Select a subtopic to add content
   - Add rich text content (supports HTML)
   - Add multiple videos (YouTube or direct links)
   - Add multiple audio files

5. **Manage External Resources**
   - Add AI Tutor URLs
   - Add Simulator URLs
   - Add Exam Prep URLs

### Shell App Features

1. **Dynamic Navigation**
   - Sidebar automatically updates with new content
   - Real-time content changes
   - Expandable topics and subtopics

2. **Content Display**
   - Rich text content with HTML support
   - Embedded YouTube videos
   - Audio players for audio content
   - Responsive design for all devices

3. **Real-time Updates**
   - Content changes reflect immediately
   - No page refresh required
   - Live status updates

## 🎨 UI/UX Features

- **Dark/Light Theme**: Toggle between themes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Interface**: Clean, professional design
- **Loading States**: Smooth loading animations
- **Error Handling**: User-friendly error messages
- **Toast Notifications**: Success/error feedback

## 🔒 Security

- **Firestore Rules**: Secure access control
- **Admin Authentication**: Protected admin routes
- **Data Validation**: Input validation and sanitization
- **Status Control**: Draft/active content management

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
firebase deploy
```

## 📝 API Reference

### Shell Service Methods

```typescript
// Get all learning modules
shellService.getLearningModules()

// Get complete module structure
shellService.getCompleteModuleStructure(moduleId)

// Get topics by module
shellService.getTopicsByModule(moduleId)

// Get subtopics by topic
shellService.getSubtopicsByTopic(topicId)

// Get content by subtopic
shellService.getContentBySubtopic(subtopicId)

// Get videos by subtopic
shellService.getVideosBySubtopic(subtopicId)

// Get audios by subtopic
shellService.getAudiosBySubtopic(subtopicId)
```

### Real-time Listeners

```typescript
// Subscribe to learning modules changes
shellRealtimeService.subscribeToLearningModules(callback)

// Subscribe to topics changes
shellRealtimeService.subscribeToTopicsByModule(moduleId, callback)

// Subscribe to subtopics changes
shellRealtimeService.subscribeToSubtopicsByTopic(topicId, callback)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the Firebase setup guide

## 🔄 Updates

The system supports real-time updates, meaning any changes made in the Admin Panel will immediately reflect in the Shell App without requiring a page refresh.
