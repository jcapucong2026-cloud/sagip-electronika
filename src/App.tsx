import React, { useState, useEffect } from 'react';
import { PageId, AppUser } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { ReportPage } from './pages/ReportPage';
import { CentersPage } from './pages/CentersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { GoogleSignInModal } from './components/GoogleSignInModal';
import { getStoredUser, setStoredSession, apiGetMe } from './utils/api';

export default function App() {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(() => getStoredUser());
  const [signInModalOpen, setSignInModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    const hash = window.location.hash.replace('#', '') as PageId;
    const validPages: PageId[] = [
      'home',
      'impormasyon',
      'magsumite',
      'sentro',
      'tungkol',
      'makipag-ugnayan',
      'user-dashboard',
      'admin-dashboard'
    ];
    return validPages.includes(hash) ? hash : 'home';
  });

  // Verify server session on initial load
  useEffect(() => {
    apiGetMe().then((verifiedUser) => {
      if (verifiedUser) {
        setCurrentUser(verifiedUser);
      }
    });
  }, []);

  const handleNavigate = (page: PageId) => {
    // ROUTE PROTECTION / GUARDS:
    // 1. If non-logged in user tries to access User Dashboard, open Google Sign-In
    if (page === 'user-dashboard' && !currentUser) {
      setSignInModalOpen(true);
      return;
    }

    // 2. If regular user tries to access Admin Dashboard, redirect them to User Dashboard
    if (page === 'admin-dashboard' && currentUser && currentUser.role === 'user') {
      alert('Pansin: Ang iyong Google account ay may "Regular User" role lamang at hindi pinahihintulutang pumasok sa Admin Dashboard. Dinidirekta ka sa iyong User Dashboard.');
      setCurrentPage('user-dashboard');
      window.location.hash = 'user-dashboard';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'impormasyon',
        'magsumite',
        'sentro',
        'tungkol',
        'makipag-ugnayan',
        'user-dashboard',
        'admin-dashboard'
      ];
      if (validPages.includes(hash)) {
        // Enforce route guard on direct URL hash navigation
        if (hash === 'admin-dashboard' && currentUser && currentUser.role === 'user') {
          alert('Access Denied: Bawal ang Regular User sa Admin Dashboard.');
          setCurrentPage('user-dashboard');
          window.location.hash = 'user-dashboard';
          return;
        }
        if (hash === 'user-dashboard' && !currentUser) {
          setSignInModalOpen(true);
          setCurrentPage('home');
          window.location.hash = '';
          return;
        }
        setCurrentPage(hash);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentUser]);

  // Handle successful Google Sign-In with automatic role-based redirection
  const handleGoogleSignInSuccess = (user: AppUser) => {
    setCurrentUser(user);

    // DASHBOARD REDIRECTION:
    // Regular users -> User Dashboard
    // Authorized administrators -> Admin Dashboard
    if (user.role === 'admin') {
      handleNavigate('admin-dashboard');
    } else {
      handleNavigate('user-dashboard');
    }
  };

  const handleLogout = () => {
    setStoredSession(null, null);
    setCurrentUser(null);
    handleNavigate('home');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'impormasyon':
        return <InfoPage onNavigate={handleNavigate} />;
      case 'magsumite':
        return <ReportPage onNavigate={handleNavigate} />;
      case 'sentro':
        return <CentersPage onNavigate={handleNavigate} />;
      case 'tungkol':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'makipag-ugnayan':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'user-dashboard':
        return currentUser ? (
          <UserDashboardPage
            user={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        );
      case 'admin-dashboard':
        return (
          <AdminDashboardPage
            user={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  // If on Admin Dashboard or User Dashboard, render dedicated full-screen workstation view
  if (currentPage === 'admin-dashboard') {
    return (
      <div className="min-h-screen bg-[#F3F4F6] text-gray-900 selection:bg-emerald-500 selection:text-white">
        <AdminDashboardPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
        <GoogleSignInModal
          isOpen={signInModalOpen}
          onClose={() => setSignInModalOpen(false)}
          onSuccess={handleGoogleSignInSuccess}
        />
      </div>
    );
  }

  if (currentPage === 'user-dashboard' && currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-emerald-500 selection:text-white">
        <UserDashboardPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
        <GoogleSignInModal
          isOpen={signInModalOpen}
          onClose={() => setSignInModalOpen(false)}
          onSuccess={handleGoogleSignInSuccess}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 selection:bg-emerald-500 selection:text-white">
      {/* Shared Navbar across all public pages */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onOpenSignIn={() => setSignInModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Shared Footer across all public pages */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Google Sign-In Modal */}
      <GoogleSignInModal
        isOpen={signInModalOpen}
        onClose={() => setSignInModalOpen(false)}
        onSuccess={handleGoogleSignInSuccess}
      />
    </div>
  );
}
