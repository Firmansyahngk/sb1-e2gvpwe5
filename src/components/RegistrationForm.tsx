import React, { useState } from 'react';
import { User, Mail, Phone, BookOpen, Heart, AlertTriangle } from 'lucide-react';
import { Registration } from '../types/Registration';

interface RegistrationFormProps {
  onSubmit: (registration: Omit<Registration, 'id' | 'registrationDate'>) => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    faculty: '',
    major: '',
    semester: 1,
    email: '',
    phone: '',
    emergencyContact: '',
    emergencyPhone: '',
    experience: 'beginner' as const,
    motivation: '',
    medicalConditions: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Nama lengkap wajib diisi';
    if (!formData.studentId.trim()) newErrors.studentId = 'NIM wajib diisi';
    if (!formData.faculty.trim()) newErrors.faculty = 'Fakultas wajib diisi';
    if (!formData.major.trim()) newErrors.major = 'Jurusan wajib diisi';
    if (!formData.email.trim()) newErrors.email = 'Email wajib diisi';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Nomor telepon wajib diisi';
    if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Kontak darurat wajib diisi';
    if (!formData.emergencyPhone.trim()) newErrors.emergencyPhone = 'Nomor kontak darurat wajib diisi';
    if (!formData.motivation.trim()) newErrors.motivation = 'Motivasi wajib diisi';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSubmit(formData);
    
    // Reset form
    setFormData({
      fullName: '',
      studentId: '',
      faculty: '',
      major: '',
      semester: 1,
      email: '',
      phone: '',
      emergencyContact: '',
      emergencyPhone: '',
      experience: 'beginner',
      motivation: '',
      medicalConditions: ''
    });
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 safe-area-inset">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-green-700 to-green-600 p-6 sm:p-8 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
              Form pendaftaran calon anggota mahapala duta wilis
            </h1>
          </div>
          <p className="text-green-100 text-sm sm:text-base lg:text-lg">
            Silahkan isi data diri anda sesuai kolom pada form dibawah
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
          {/* Personal Information */}
          <div className="space-y-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 flex items-center space-x-2">
              <User className="h-6 w-6 text-green-600" />
              <span>Informasi Pribadi</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.fullName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Masukkan nama lengkap"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  NIM (untuk mahasiswa baru silahkan masukan anggka 0)*
                </label>
                <input
                  type="text"
                  value={formData.studentId}
                  onChange={(e) => handleInputChange('studentId', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.studentId ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Masukkan NIM"
                />
                {errors.studentId && <p className="text-red-500 text-sm mt-1">{errors.studentId}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fakultas *
                </label>
                <select
                  value={formData.faculty}
                  onChange={(e) => handleInputChange('faculty', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.faculty ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Pilih Fakultas</option>
                  <option value="FEB">Fakultas Ekonomi dan Bisnis</option>
                  <option value="FH">Fakultas Hukum</option>
                  <option value="FKIP">Fakultas Keguruan ilmu pendidikan</option>
                  <option value="FT">Fakultas Teknik</option>
                </select>
                {errors.faculty && <p className="text-red-500 text-sm mt-1">{errors.faculty}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jurusan *
                </label>
                <input
                  type="text"
                  value={formData.major}
                  onChange={(e) => handleInputChange('major', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.major ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Masukkan jurusan"
                />
                {errors.major && <p className="text-red-500 text-sm mt-1">{errors.major}</p>}
              </div>

              <div className="md:col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Semester
                </label>
                <select
                  value={formData.semester}
                  onChange={(e) => handleInputChange('semester', parseInt(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 flex items-center space-x-2">
              <Mail className="h-6 w-6 text-green-600" />
              <span>Informasi Kontak</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="nama@email.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Telepon/wa aktif *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="08xxxxxxxxxx"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama orangtua/wali *
                </label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.emergencyContact ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Nama kontak darurat"
                />
                {errors.emergencyContact && <p className="text-red-500 text-sm mt-1">{errors.emergencyContact}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor orangtua/wali *
                </label>
                <input
                  type="tel"
                  value={formData.emergencyPhone}
                  onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all touch-manipulation ${
                    errors.emergencyPhone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="08xxxxxxxxxx"
                />
                {errors.emergencyPhone && <p className="text-red-500 text-sm mt-1">{errors.emergencyPhone}</p>}
              </div>
            </div>
          </div>

          {/* Experience & Additional Info */}
          <div className="space-y-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-green-600" />
              <span>Pengalaman & Informasi Tambahan</span>
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tingkat Pengalaman Alam
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {[
                    { value: 'beginner', label: 'Pemula' },
                    { value: 'intermediate', label: 'Menengah' },
                    { value: 'advanced', label: 'Berpengalaman' }
                  ].map(option => (
                    <label key={option.value} className="flex items-center space-x-2 cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all touch-manipulation">
                      <input
                        type="radio"
                        name="experience"
                        value={option.value}
                        checked={formData.experience === option.value}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                        className="text-green-600 focus:ring-green-500 w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motivasi Bergabung *
                </label>
                <textarea
                  value={formData.motivation}
                  onChange={(e) => handleInputChange('motivation', e.target.value)}
                  rows={3}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none touch-manipulation ${
                    errors.motivation ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ceritakan mengapa Anda ingin bergabung dengan UKM Pecinta Alam..."
                />
                {errors.motivation && <p className="text-red-500 text-sm mt-1">{errors.motivation}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kondisi Medis / Alergi
                </label>
                <textarea
                  value={formData.medicalConditions}
                  onChange={(e) => handleInputChange('medicalConditions', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none touch-manipulation"
                  placeholder="Tuliskan jika ada kondisi medis atau alergi yang perlu kami ketahui (opsional)"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4 sm:pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto bg-gradient-to-r from-green-600 to-green-700 text-white px-8 sm:px-12 py-4 rounded-lg font-semibold text-base sm:text-lg hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 touch-manipulation"
            >
              {isSubmitting ? 'Mendaftar...' : 'Daftar Sekarang'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};