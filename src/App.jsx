// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Auth & Layout
import MainLayout from './components/layout/MainLayout';
import PrivateRoute from './components/auth/PrivateRoute';
import Preloader from './components/layout/Preloader';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SchedulePage from './pages/SchedulePage';
import TeamPage from './pages/TeamPage';
import CompanyAccPage from './pages/CompanyAccPage';
import AccountPage from './pages/AccountPage';
import LegalPage from './pages/LegalPage';
import BrandingPage from './pages/BrandingPage';
import DevelopmentPage from './pages/DevelopmentPage';
import InternalSystemsPage from './pages/InternalSystemsPage';
import PolicyPage from './pages/PolicyPage';
import ResearchPage from './pages/ResearchPage';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500); // Shortened preloader
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Preloader message="Loading Tyanem Dashboard..." />;
  }

  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="account-info" element={<AccountPage />} />
            <Route path="company-acc-info" element={<CompanyAccPage />} />
            <Route path="legal" element={<LegalPage />} />
            <Route path="branding" element={<BrandingPage />} />
            <Route path="development" element={<DevelopmentPage />} />
            <Route path="internal-systems" element={<InternalSystemsPage />} />
            <Route path="policy" element={<PolicyPage />} />
            <Route path="research" element={<ResearchPage />} />
          </Route>
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;