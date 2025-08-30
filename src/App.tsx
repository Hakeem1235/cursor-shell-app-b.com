import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import PricingPage from './pages/PricingPage';
import Dashboard from './pages/Dashboard';
import LearningModulePage from './pages/LearningModulePage';
import AITutorPage from './pages/AITutorPage';
import SimulatorPage from './pages/SimulatorPage';
import ExamPrepPage from './pages/ExamPrepPage';
import ProgressPage from './pages/ProgressPage';
import ProfilePage from './pages/ProfilePage';
import { MicroAppRoute } from './components/MicroAppRoute';
import { FirebaseTest } from './components/FirebaseTest';
import AdminDashboard from './pages/AdminDashboard';
import TutorsPage from './pages/admin/TutorsPage';
import TutorForm from './pages/admin/TutorForm';
import SimulatorsPage from './pages/admin/SimulatorsPage';
import MediaPage from './pages/admin/MediaPage';
import ContentPage from './pages/admin/ContentPage';
import ContentForm from './pages/admin/ContentForm';
import ContentMediaLink from './pages/admin/ContentMediaLink';
import MediaForm from './pages/admin/MediaForm';
import AdminDebug from './components/AdminDebug';
import AdminLayout from './components/admin/AdminLayout';
import AdminRoute from './components/admin/AdminRoute';
import LearningModulesPage from './pages/admin/LearningModulesPage';
import LearningModuleForm from './pages/admin/LearningModuleForm';
import SimulatorForm from './pages/admin/SimulatorForm';
import TopicsPage from './pages/admin/TopicsPage';
import SubtopicContentPage from './pages/admin/SubtopicContentPage';
import { AuthProvider } from './contexts/AuthContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

const queryClient = new QueryClient();

function AppContent() {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`min-h-screen ${
      isDarkMode 
        ? 'bg-gradient-to-br from-[#0F0F1F] via-[#181A24] to-[#2E2F36]' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'
    }`}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/learning/:module" element={<LearningModulePage />} />
        <Route path="/tutor/:subject" element={<AITutorPage />} />
        <Route path="/simulator/:type" element={<SimulatorPage />} />
        <Route path="/exam-prep" element={<ExamPrepPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        
        {/* Micro-App Routes */}
        <Route path="/micro/tutor/:id" element={<MicroAppRoute type="tutor" />} />
        <Route path="/micro/simulator/:id" element={<MicroAppRoute type="simulator" />} />
        <Route path="/micro/media/:id" element={<MicroAppRoute type="media" />} />
        <Route path="/micro/content/:id" element={<MicroAppRoute type="content" />} />
        
        {/* Firebase Test Route */}
        <Route path="/firebase-test" element={<FirebaseTest />} />
        
        {/* Admin Debug Route */}
        <Route path="/admin-debug" element={<AdminDebug />} />
         
         {/* Admin Routes */}
         <Route path="/admin" element={
           <AdminRoute>
             <AdminLayout><AdminDashboard /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/tutors" element={
           <AdminRoute requiredPermission="manage_tutors">
             <AdminLayout><TutorsPage /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/tutors/new" element={
           <AdminRoute requiredPermission="create_tutors">
             <AdminLayout><TutorForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/tutors/edit/:id" element={
           <AdminRoute requiredPermission="edit_tutors">
             <AdminLayout><TutorForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/simulators" element={
           <AdminRoute requiredPermission="manage_simulators">
             <AdminLayout><SimulatorsPage /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/simulators/new" element={
           <AdminRoute requiredPermission="manage_simulators">
             <AdminLayout><SimulatorForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/simulators/edit/:id" element={
           <AdminRoute requiredPermission="manage_simulators">
             <AdminLayout><SimulatorForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/media" element={
           <AdminRoute requiredPermission="manage_media">
             <AdminLayout><MediaPage /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/media/new" element={
           <AdminRoute requiredPermission="create_media">
             <AdminLayout><MediaForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/media/edit/:id" element={
           <AdminRoute requiredPermission="edit_media">
             <AdminLayout><MediaForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/content" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><ContentPage /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/content/new" element={
           <AdminRoute requiredPermission="create_content">
             <AdminLayout><ContentForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/content/edit/:id" element={
           <AdminRoute requiredPermission="edit_content">
             <AdminLayout><ContentForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/content/media/:id" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><ContentMediaLink /></AdminLayout>
           </AdminRoute>
         } />
         
         {/* Learning Module Routes */}
         <Route path="/admin/learning-modules" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><LearningModulesPage /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/learning-modules/new" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><LearningModuleForm /></AdminLayout>
           </AdminRoute>
         } />
         <Route path="/admin/learning-modules/edit/:id" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><LearningModuleForm /></AdminLayout>
           </AdminRoute>
         } />
         
         {/* Topics Management Routes */}
         <Route path="/admin/learning-modules/:moduleId/topics" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><TopicsPage /></AdminLayout>
           </AdminRoute>
         } />
         
         {/* Subtopics Management Routes */}
         <Route path="/admin/topics/:topicId/subtopics" element={
           <AdminRoute requiredPermission="manage_content">
             <AdminLayout><SubtopicContentPage /></AdminLayout>
           </AdminRoute>
         } />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <AdminAuthProvider>
            <Router>
              <AppContent />
              <Toaster />
            </Router>
          </AdminAuthProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
