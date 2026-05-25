import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/landing/LandingPage';

import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';

import StudentDashboard from './pages/student/StudentDashboard';
import CoursePage from './pages/student/CoursePage';
import CoursesPage from './pages/student/CoursesPage';
import QuestionPaperPage from './pages/student/QuestionPaperPage';
import ProgressPage from './pages/student/ProgressPage';
import SettingsPage from './pages/student/SettingsPage';
import ExamSlotsPage from './pages/student/ExamSlotsPage';
import QuizzesPage from './pages/student/QuizzesPage';
import AiAssistantPage from './pages/student/AiAssistantPage';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherClasses from './pages/teacher/TeacherClasses';
import TeacherUpload from './pages/teacher/TeacherUpload';
import TeacherQuestionPaper from './pages/teacher/TeacherQuestionPaper';
import TeacherReports from './pages/teacher/TeacherReports';
import TeacherExamSlots from './pages/teacher/TeacherExamSlots';
import TeacherSettings from './pages/teacher/TeacherSettings';

import PaymentPage from './pages/student/PaymentPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          {/* Student Routes */}
          <Route path="/student-dashboard"
            element={<StudentDashboard />} />
          <Route path="/course/:id"
            element={<CoursePage />} />
          <Route path="/courses"
            element={<CoursesPage />} />
          <Route path="/quiz"
            element={<QuizzesPage />} />
          <Route path="/quiz/:id"
            element={<Navigate to="/student-dashboard" replace />} />
          <Route path="/ai-assistant"
            element={<AiAssistantPage />} />
          <Route path="/question-paper"
            element={<QuestionPaperPage />} />
          <Route path="/progress"
            element={<ProgressPage />} />
          <Route path="/exam-slots"
            element={<ExamSlotsPage />} />
          <Route path="/payment"
            element={<PaymentPage />} />
          <Route path="/settings"
            element={<SettingsPage />} />
          
          {/* Teacher Routes */}
          <Route path="/teacher-dashboard"
            element={<TeacherDashboard />} />
          <Route path="/teacher-classes"
            element={<TeacherClasses />} />
          <Route path="/teacher-upload"
            element={<TeacherUpload />} />
          <Route path="/teacher-question-paper"
            element={<TeacherQuestionPaper />} />
          <Route path="/teacher-reports"
            element={<TeacherReports />} />
          <Route path="/teacher-exam-slots"
            element={<TeacherExamSlots />} />
          <Route path="/teacher-settings"
            element={<TeacherSettings />} />

          {/* Admin and Wildcard fallbacks */}
          <Route path="/admin-dashboard"
            element={<Navigate to="/student-dashboard" replace />} />
          <Route path="/results"
            element={<Navigate to="/student-dashboard" replace />} />
          <Route path="*"
            element={<Navigate to="/student-dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

