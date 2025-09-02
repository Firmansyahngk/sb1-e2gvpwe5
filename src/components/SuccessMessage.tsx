import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface SuccessMessageProps {
  onBackToForm: () => void;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ onBackToForm }) => {
  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 safe-area-inset">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden text-center">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 sm:p-8 text-white">
          <CheckCircle className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4" />
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Pendaftaran Berhasil!</h1>
          <p className="text-green-100 text-sm sm:text-base lg:text-lg">
            Terima kasih telah mendaftar di unit kegiatan mahasiswa mahapala duta wilis
          </p>
        </div>

        <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Langkah Selanjutnya</h2>
            <div className="text-left space-y-3 bg-gray-50 p-4 sm:p-6 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                <p className="text-gray-700 text-sm sm:text-base">Team Kami akan menghubungi Anda melalui whatsaap dalam 1-2 hari kerja</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                <p className="text-gray-700 text-sm sm:text-base">Ikuti sesi orientasi dan pengenalan UKM</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                <p className="text-gray-700 text-sm sm:text-base">Datang ke ruang sekertariat kami untuk konfirmasi ulang.</p>
              </div>
            </div>
          </div>

          <button
            onClick={onBackToForm}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 flex items-center justify-center space-x-2 mx-auto transform hover:scale-105 touch-manipulation"
          >
            <ArrowRight className="h-5 w-5" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
};