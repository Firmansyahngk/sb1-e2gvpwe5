import React, { useState, useEffect } from 'react';
import { RegistrationForm } from './components/RegistrationForm';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { SuccessMessage } from './components/SuccessMessage';
import { Navigation } from './components/Navigation';
import { Registration } from './types/Registration';
import { AdminCredentials } from './types/Auth';
import { loadRegistrations, addRegistration } from './utils/storage';
import { authenticateAdmin, isAuthenticated, logout } from './utils/auth';

function App() {
  const [currentView, setCurrentView] = useState<'registration' | 'admin' | 'success' | 'admin-login'>('registration');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loginError, setLoginError] = useState<string>('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const savedRegistrations = loadRegistrations();
    setRegistrations(savedRegistrations);
    setIsAdminAuthenticated(isAuthenticated());
  }, []);

  const handleRegistrationSubmit = (registrationData: Omit<Registration, 'id' | 'registrationDate'>) => {
    const newRegistration = addRegistration(registrationData);
    setRegistrations(prev => [...prev, newRegistration]);
    setCurrentView('success');
  };

  const handleBackToForm = () => {
    setCurrentView('registration');
  };

  const handleViewChange = (view: 'registration' | 'admin' | 'admin-login') => {
    if (view === 'admin') {
      if (isAdminAuthenticated) {
        setCurrentView('admin');
      } else {
        setCurrentView('admin-login');
      }
    } else {
      setCurrentView(view);
    }
  };

  const handleAdminLogin = (credentials: AdminCredentials) => {
    const isValid = authenticateAdmin(credentials);
    if (isValid) {
      setIsAdminAuthenticated(true);
      setCurrentView('admin');
      setLoginError('');
    } else {
      setLoginError('Username atau password salah. Silakan coba lagi.');
    }
  };

  const handleAdminLogout = () => {
    logout();
    setIsAdminAuthenticated(false);
    setCurrentView('registration');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-teal-50">
      {currentView !== 'success' && currentView !== 'admin-login' && (
        <Navigation 
          currentView={currentView as 'registration' | 'admin'}
          onViewChange={handleViewChange}
          registrationCount={registrations.length}
          isAdminAuthenticated={isAdminAuthenticated}
        />
      )}
      
      <div className="py-8">
        {currentView === 'registration' && (
          <RegistrationForm onSubmit={handleRegistrationSubmit} />
        )}
        
        {currentView === 'admin' && (
          <AdminDashboard 
            registrations={registrations} 
            onLogout={handleAdminLogout}
          />
        )}
        
        {currentView === 'admin-login' && (
          <AdminLogin 
            onLogin={handleAdminLogin}
            error={loginError}
          />
        )}
        
        {currentView === 'success' && (
          <SuccessMessage onBackToForm={handleBackToForm} />
        )}
      </div>
      
      {/* Footer */}
      {currentView !== 'admin-login' && (
        <footer className="bg-gray-800 text-white py-6 sm:py-8 mt-8 sm:mt-16 safe-area-inset">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-gray-300 text-sm sm:text-base">
              © 2025-2026 HUMAS MEDIA SOSIAL MAHAPALA DUTA WILIS.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;