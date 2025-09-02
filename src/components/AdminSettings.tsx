import React, { useState } from 'react';
import { X, Save, Eye, EyeOff, Key, User } from 'lucide-react';
import { AdminCredentials } from '../types/Auth';
import { getAdminCredentials, updateAdminCredentials } from '../utils/auth';

interface AdminSettingsProps {
  onClose: () => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ onClose }) => {
  const [credentials, setCredentials] = useState<AdminCredentials>(getAdminCredentials());
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = async () => {
    if (!credentials.username.trim() || !credentials.password.trim()) {
      return;
    }

    setIsSaving(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    updateAdminCredentials(credentials);
    setSaveSuccess(true);
    setIsSaving(false);
    
    // Auto close after success
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleInputChange = (field: keyof AdminCredentials, value: string) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
    setSaveSuccess(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 safe-area-inset">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 sm:p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Key className="h-6 w-6" />
              <h2 className="text-lg sm:text-xl font-bold">Pengaturan Admin</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-300 hover:text-white transition-colors touch-manipulation p-1"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="text-gray-200 text-xs sm:text-sm mt-2">
            Ubah username dan password admin
          </p>
        </div>

        {/* Settings Form */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {saveSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
              <Save className="h-5 w-5 text-green-500" />
              <p className="text-green-700 text-sm">Pengaturan berhasil disimpan!</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username Admin
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all touch-manipulation"
                  placeholder="Masukkan username baru"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password Admin
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all touch-manipulation"
                  placeholder="Masukkan password baru"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors touch-manipulation p-1"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Current Credentials Info */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-medium text-blue-800 mb-2">Kredensial Saat Ini:</h3>
            <div className="text-xs text-blue-700 space-y-1">
              <p><strong>Username:</strong> {getAdminCredentials().username}</p>
              <p><strong>Password:</strong> {'•'.repeat(getAdminCredentials().password.length)}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all duration-200 touch-manipulation"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving || !credentials.username.trim() || !credentials.password.trim()}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 touch-manipulation"
            >
              <Save className="h-4 w-4" />
              <span>{isSaving ? 'Menyimpan...' : 'Simpan'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};