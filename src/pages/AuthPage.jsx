// src/pages/AuthPage.jsx
// Halaman Registrasi & Login sementara (Frontend mode) dengan pilihan role (FR-01)

import { useState } from 'react';

export default function AuthPage({ onLoginSuccess }) {
  // State beralih antara mode Login dan Register
  const [isRegister, setIsRegister] = useState(false);

  // State input form pengguna
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('mahasiswa'); // Pilihan: 'mahasiswa' atau 'dosen'

  const handleSubmit = (e) => {
    e.preventDefault();

    // Membuat objek profil sementara untuk masuk ke aplikasi (Fase A)
    const mockProfile = {
      id: 'user-demo-1',
      full_name: fullName.trim() || (role === 'dosen' ? 'Dr. Budi Santoso' : 'Mahasiswa Uji Coba'),
      email: email,
      role: role,
      points: 120,      // Contoh poin awal
      streak_count: 3,  // Contoh streak 3 hari berturut-turut
    };

    // Kirim data profil ke App.jsx untuk membuka dashboard sesuai role
    onLoginSuccess(mockProfile);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800">
            {isRegister ? 'Daftar Akun Baru' : 'Masuk ke AI Flashcard'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Platform belajar mandiri dengan kartu pintar berbasis AI
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-slate-700">Nama Lengkap</label>
              <input
                type="text"
                required
                placeholder="Masukkan nama lengkap"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>
          )}

          {/* Pilihan Role agar kamu bisa menguji tampilan Mahasiswa maupun Dosen */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Masuk Sebagai</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-xl p-2.5 text-sm bg-white"
            >
              <option value="mahasiswa">Mahasiswa</option>
              <option value="dosen">Dosen Pengampu</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              required
              placeholder="nama@kampus.ac.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-xl p-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Kata Sandi</label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-xl p-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl transition cursor-pointer"
          >
            {isRegister ? 'Daftar & Masuk' : 'Masuk'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          className="w-full text-sm text-indigo-600 hover:underline text-center cursor-pointer"
        >
          {isRegister ? 'Sudah punya akun? Masuk di sini' : 'Belum punya akun? Daftar sekarang'}
        </button>
      </div>
    </div>
  );
}