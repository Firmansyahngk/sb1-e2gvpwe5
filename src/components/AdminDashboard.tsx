import React from 'react';
import { Download, Users, Calendar, FileSpreadsheet, LogOut, Settings } from 'lucide-react';
import { Registration } from '../types/Registration';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import * as XLSX from 'xlsx';
import { getAuthState } from '../utils/auth';
import { AdminSettings } from './AdminSettings';

interface AdminDashboardProps {
  registrations: Registration[];
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ registrations, onLogout }) => {
  const authState = getAuthState();
  const [showSettings, setShowSettings] = React.useState(false);

  const exportToExcel = () => {
    const worksheetData = registrations.map(reg => ({
      'Nama Lengkap': reg.fullName,
      'NIM': reg.studentId,
      'Fakultas': reg.faculty,
      'Jurusan': reg.major,
      'Semester': reg.semester,
      'Email': reg.email,
      'Telepon': reg.phone,
      'Kontak Darurat': reg.emergencyContact,
      'Telepon Darurat': reg.emergencyPhone,
      'Pengalaman': reg.experience === 'beginner' ? 'Pemula' : 
                   reg.experience === 'intermediate' ? 'Menengah' : 'Berpengalaman',
      'Motivasi': reg.motivation,
      'Kondisi Medis': reg.medicalConditions,
      'Tanggal Daftar': format(new Date(reg.registrationDate), 'dd/MM/yyyy HH:mm', { locale: id })
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Pendaftaran UKM');

    // Auto-fit column widths
    const colWidths = Object.keys(worksheetData[0] || {}).map(key => ({
      wch: Math.max(key.length, 20)
    }));
    worksheet['!cols'] = colWidths;

    const fileName = `Pendaftaran_UKM_PecintaAlam_${format(new Date(), 'dd-MM-yyyy')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  const stats = {
    total: registrations.length,
    beginner: registrations.filter(r => r.experience === 'beginner').length,
    intermediate: registrations.filter(r => r.experience === 'intermediate').length,
    advanced: registrations.filter(r => r.experience === 'advanced').length
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 safe-area-inset">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-4 sm:p-6 lg:p-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8" />
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">Dashboard Admin</h1>
                <p className="text-blue-100 text-xs sm:text-sm">Selamat datang, {authState.username}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={exportToExcel}
                className="bg-white text-blue-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105 touch-manipulation"
              >
                <Download className="h-5 w-5" />
                <span className="text-sm sm:text-base">Export Excel</span>
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="bg-gray-600 text-white px-4 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105 touch-manipulation"
              >
                <Settings className="h-5 w-5" />
                <span className="text-sm sm:text-base">Settings</span>
              </button>
              <button
                onClick={onLogout}
                className="bg-red-500 text-white px-4 py-2 sm:py-3 rounded-lg font-semibold hover:bg-red-600 transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105 touch-manipulation"
              >
                <LogOut className="h-5 w-5" />
                <span className="text-sm sm:text-base">Logout</span>
              </button>
            </div>
          </div>
          <p className="text-blue-100 text-sm sm:text-base lg:text-lg mt-4 lg:mt-2">
            Kelola pendaftaran calon anggota mahapala duta wilis. (jika mengalami kendala silahkan hubungi development)
          </p>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          {/* Statistics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 lg:mb-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-xs sm:text-sm font-medium">Total Pendaftar</p>
                  <p className="text-2xl sm:text-3xl font-bold text-green-800">{stats.total}</p>
                </div>
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl border border-yellow-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-600 text-xs sm:text-sm font-medium">Pemula</p>
                  <p className="text-2xl sm:text-3xl font-bold text-yellow-800">{stats.beginner}</p>
                </div>
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-600 text-xs sm:text-sm font-medium">Menengah</p>
                  <p className="text-2xl sm:text-3xl font-bold text-orange-800">{stats.intermediate}</p>
                </div>
                <FileSpreadsheet className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-600 text-xs sm:text-sm font-medium">Berpengalaman</p>
                  <p className="text-2xl sm:text-3xl font-bold text-purple-800">{stats.advanced}</p>
                </div>
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Registrations Table */}
          <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">Daftar Pendaftar</h3>
            
            {registrations.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Belum ada pendaftar</p>
              </div>
            ) : (
              <div className="overflow-x-auto mobile-table-scroll">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-200 text-gray-700 text-xs sm:text-sm">
                      <th className="px-2 sm:px-4 py-3 text-left rounded-l-lg whitespace-nowrap">Nama</th>
                      <th className="px-2 sm:px-4 py-3 text-left whitespace-nowrap">NIM</th>
                      <th className="px-2 sm:px-4 py-3 text-left whitespace-nowrap hidden sm:table-cell">Fakultas</th>
                      <th className="px-2 sm:px-4 py-3 text-left whitespace-nowrap hidden lg:table-cell">Email</th>
                      <th className="px-2 sm:px-4 py-3 text-left whitespace-nowrap">Pengalaman</th>
                      <th className="px-2 sm:px-4 py-3 text-left rounded-r-lg whitespace-nowrap hidden md:table-cell">Tanggal Daftar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg, index) => (
                      <tr key={reg.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                        <td className="px-2 sm:px-4 py-3 sm:py-4 font-medium text-gray-900 text-xs sm:text-sm">
                          <div className="max-w-[120px] sm:max-w-none truncate" title={reg.fullName}>
                            {reg.fullName}
                          </div>
                        </td>
                        <td className="px-2 sm:px-4 py-3 sm:py-4 text-gray-700 text-xs sm:text-sm">{reg.studentId}</td>
                        <td className="px-2 sm:px-4 py-3 sm:py-4 text-gray-700 text-xs sm:text-sm hidden sm:table-cell">{reg.faculty}</td>
                        <td className="px-2 sm:px-4 py-3 sm:py-4 text-gray-700 text-xs sm:text-sm hidden lg:table-cell">
                          <div className="max-w-[150px] truncate" title={reg.email}>
                            {reg.email}
                          </div>
                        </td>
                        <td className="px-2 sm:px-4 py-3 sm:py-4">
                          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${
                            reg.experience === 'beginner' ? 'bg-green-100 text-green-800' :
                            reg.experience === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            <span className="hidden sm:inline">
                              {reg.experience === 'beginner' ? 'Pemula' : 
                               reg.experience === 'intermediate' ? 'Menengah' : 'Berpengalaman'}
                            </span>
                            <span className="sm:hidden">
                              {reg.experience === 'beginner' ? 'P' : 
                               reg.experience === 'intermediate' ? 'M' : 'B'}
                            </span>
                          </span>
                        </td>
                        <td className="px-2 sm:px-4 py-3 sm:py-4 text-gray-700 text-xs sm:text-sm hidden md:table-cell">
                          {format(new Date(reg.registrationDate), 'dd/MM/yyyy', { locale: id })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Admin Settings Modal */}
      {showSettings && (
        <AdminSettings onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
};