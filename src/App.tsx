import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { BookmarkProvider } from './contexts/BookmarkContext';
import Header from './components/Header';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Internships from './pages/Internships';
import Learning from './pages/Learning';
import Community from './pages/Community';
import Dashboard from './pages/Dashboard';
import JobDetail from './pages/JobDetail';
import JobApplication from './pages/JobApplication';
import DSAProblems from './pages/DSAProblems';
import Roadmaps from './pages/Roadmaps';
import TaxCalculator from './pages/TaxCalculator';
import JobTracker from './pages/JobTracker';
import ResumeReviewer from './pages/ResumeReviewer';
import InterviewPrep from './pages/InterviewPrep';
import SignIn from './pages/SignIn';
import Register from './pages/Register';
import FAQ from './pages/FAQ';
import Pricing from './pages/Pricing';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminJobs from './pages/admin/AdminJobs';
import AdminCourses from './pages/admin/AdminCourses';
import AdminUsers from './pages/admin/AdminUsers';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminPricing from './pages/admin/AdminPricing';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BookmarkProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-inter transition-colors duration-300">
              <Header />
              <main className="pt-16">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/jobs" element={<Jobs />} />
                  <Route path="/internships" element={<Internships />} />
                  <Route path="/jobs/:id" element={<JobDetail />} />
                  <Route path="/jobs/:id/apply" element={<JobApplication />} />
                  <Route path="/learning" element={<Learning />} />
                  <Route path="/learning/dsa" element={<DSAProblems />} />
                  <Route path="/learning/roadmaps" element={<Roadmaps />} />
                  <Route path="/learning/tax-calculator" element={<TaxCalculator />} />
                  <Route path="/learning/interview-prep" element={<InterviewPrep />} />
                  <Route path="/tools/job-tracker" element={
                    <ProtectedRoute>
                      <JobTracker />
                    </ProtectedRoute>
                  } />
                  <Route path="/tools/resume-reviewer" element={<ResumeReviewer />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  
                  {/* Admin Routes - Only accessible to admins */}
                  <Route path="/admin" element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/jobs" element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminJobs />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/courses" element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminCourses />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/users" element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminUsers />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/analytics" element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminAnalytics />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/pricing" element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminPricing />
                    </ProtectedRoute>
                  } />
                </Routes>
              </main>
              <Footer />
              <LiveChat />
            </div>
          </Router>
        </BookmarkProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;