/**
 * App.tsx - Main Application Orchestrator
 * Production-Grade Enterprise Platform
 * 
 * Architecture:
 * - Landing Page (Public)
 * - Authentication Layer (RBAC)
 * - Admin Command Center (Admin Only)
 * - User Workspace (User Only)
 * - Role-based routing
 */

import React, { useState } from 'react';
import { useStore } from './store/useStore';
import { LandingPage } from './components/pages/LandingPageNew';
import { AdminDashboard } from './components/pages/AdminDashboardNew';
import { UserDashboard } from './components/pages/UserDashboardNew';
import { AuthModal } from './components/auth/AuthModalNew';
import { Toast } from './components/ui/Toast';

function AppNew() {
  const { currentUser, toast, hideToast } = useStore();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Determine which view to show based on user role
  const renderView = () => {
    if (!currentUser) {
      return (
        <LandingPage
          onGetStarted={() => {
            setAuthMode('register');
            setShowAuthModal(true);
          }}
          onLogin={() => {
            setAuthMode('login');
            setShowAuthModal(true);
          }}
        />
      );
    }

    // Role-based rendering
    if (currentUser.role === 'admin') {
      return <AdminDashboard />;
    }

    return <UserDashboard />;
  };

  return (
    <>
      {renderView()}
      
      {/* Authentication Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultMode={authMode}
      />

      {/* Toast Notifications */}
      {toast.visible && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </>
  );
}

export default AppNew;
