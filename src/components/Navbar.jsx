// src/components/Navbar.jsx
// Komponen navigasi atas yang menampilkan judul aplikasi, role pengguna, dan tombol keluar (FR-01)

export default function Navbar({ userProfile, onNavigateHome, onLogout }) {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-3.5 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        {/* Klik logo/judul untuk kembali ke halaman utama (Dashboard) */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="text-lg font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
        >
          AI Flashcard
        </button>

        {/* Informasi nama, role, dan tombol logout */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700">
              {userProfile.full_name}
            </span>
            <span className="text-xs font-semibold uppercase bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full">
              {userProfile.role}
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="text-sm font-medium text-red-600 hover:text-red-800 cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </div>
    </nav>
  );
}