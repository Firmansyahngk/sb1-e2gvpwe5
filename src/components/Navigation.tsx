import React from 'react';
import { Users, Menu, X } from 'lucide-react';

interface NavigationProps {
  currentView: 'registration' | 'admin';
  onViewChange: (view: 'registration' | 'admin' | 'admin-login') => void;
  registrationCount: number;
  isAdminAuthenticated: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  currentView, 
  onViewChange, 
  registrationCount, 
  isAdminAuthenticated 
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 safe-area-inset">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <div className="flex items-center space-x-3">
            <img 
              src="https://i.postimg.cc/rwQf7cWJ/punyaku3.png" 
              alt="Mahapala Duta Wilis Logo" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain rounded-lg shadow-md"
              onError={(e) => {
                const target = e.currentTarget;
                target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iOCIgZmlsbD0iIzA2NUY0NiIvPgo8cGF0aCBkPSJNMTIgMzZMMjQgMTJMMzYgMzZIMTJaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K';
              }}
            />
            <div className="hidden sm:block">
              <span className="text-lg lg:text-xl font-bold text-gray-800">Mahapala Duta Wilis</span>
              <p className="text-xs lg:text-sm text-gray-600 hidden lg:block">Sistem Registrasi</p>
            </div>
            <span className="text-base font-bold text-gray-800 sm:hidden">Mahapala</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-4">
            <button
              onClick={() => onViewChange('registration')}
              className={`px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 touch-manipulation ${
                currentView === 'registration'
                  ? 'bg-green-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              <span>Pendaftaran</span>
            </button>
            
            <button
              onClick={() => onViewChange('admin')}
              className={`px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 relative touch-manipulation ${
                currentView === 'admin'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>{isAdminAuthenticated ? 'Dashboard' : 'Admin Login'}</span>
              {registrationCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
                  {registrationCount}
                </span>
              )}
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-all touch-manipulation"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              <button
                onClick={() => {
                  onViewChange('registration');
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 touch-manipulation ${
                  currentView === 'registration'
                    ? 'bg-green-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                <span>Pendaftaran</span>
              </button>
              
              <button
                onClick={() => {
                  onViewChange('admin');
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-between touch-manipulation ${
                  currentView === 'admin'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{isAdminAuthenticated ? 'Dashboard' : 'Admin Login'}</span>
                </div>
                {registrationCount > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
                    {registrationCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};