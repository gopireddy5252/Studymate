import React from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/Home/HomePage';
import AboutPage from '../pages/Home/AboutPage';
import PolicyPage from '../pages/Home/PolicyPage';
import LoginPage from '../pages/Login/LoginPage';
import RegisterPage from '../pages/Register/RegisterPage';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import UniversitiesPage from '../pages/Universities/UniversitiesPage';
import BooksPage from '../pages/Books/BooksPage';
import PreviousPapersPage from '../pages/PreviousPapers/PreviousPapersPage';
import ExamIntelligencePage from '../pages/ExamIntelligence/ExamIntelligencePage';
import ProtectedRoute from './ProtectedRoute';
import PhasePlaceholderPage from '../components/common/PhasePlaceholderPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/privacy" element={<PolicyPage type="privacy" />} />
      <Route path="/terms" element={<PolicyPage type="terms" />} />
      <Route path="/copyright" element={<PolicyPage type="copyright" />} />
      <Route path="/contact" element={<PolicyPage type="contact" />} />

      {/* Phase 3: Authentication & Student Dashboard */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Phase 4, 5, 6, 8 Live Modules */}
      <Route path="/universities" element={<UniversitiesPage />} />
      <Route path="/books" element={<BooksPage />} />
      <Route path="/papers" element={<PreviousPapersPage />} />
      <Route path="/exam-intelligence" element={<ExamIntelligencePage />} />

      {/* Upcoming Phases */}
      <Route
        path="/downloads"
        element={
          <PhasePlaceholderPage
            title="Free Download Centre"
            phase="Phase 6 – Download Centre"
            description="Permission-verified downloads for open-access textbooks, syllabus documents, model papers, and permitted translations."
          />
        }
      />
      <Route
        path="/learning"
        element={
          <PhasePlaceholderPage
            title="Multilingual Textbook Reader & AI Study Assistant"
            phase="Phase 7 & 8 – Multilingual Learning & AI Assistant"
            description="Side-by-side English ↔ Telugu chapter reading, technical glossary, simple-language explanations, and practice question generation."
          />
        }
      />
      <Route
        path="*"
        element={
          <PhasePlaceholderPage
            title="Page Not Found"
            phase="Navigation"
            description="The requested StudyMate page could not be found."
          />
        }
      />
    </Routes>
  );
}
