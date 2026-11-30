// src/pages/DosenDashboard.jsx
// Halaman utama Dosen: buat kelas + kode gabung & lihat statistik agregat topik sulit (FR-02, FR-08)

import { useState } from 'react';

export default function DosenDashboard({ userProfile }) {
  // Daftar kelas milik dosen (data awal dummy untuk uji tampilan)
  const [classes, setClasses] = useState([
    {
      id: 'cls-1',
      class_name: 'Basis Data A',
      join_code: 'BD2026',
      active_students: 28,
      total_cards_studied: 340,
      analytics: [
        { topic_label: 'Normalisasi 3NF', unmastered_count: 42 },
        { topic_label: 'SQL Inner & Left Join', unmastered_count: 29 },
        { topic_label: 'Primary & Foreign Key', unmastered_count: 11 },
      ],
    },
  ]);

  const [newClassName, setNewClassName] = useState('');
  const [selectedClass, setSelectedClass] = useState(classes[0]);

  // Fungsi membuat kelas baru dengan kode gabung acak 6 karakter (FR-02)
  const handleCreateClass = (e) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    const generatedCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newClassObj = {
      id: 'cls-' + Date.now(),
      class_name: newClassName.trim(),
      join_code: generatedCode,
      active_students: 0,
      total_cards_studied: 0,
      analytics: [],
    };

    setClasses([newClassObj, ...classes]);
    setSelectedClass(newClassObj);
    setNewClassName('');
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">
        Dashboard Dosen — {userProfile.full_name}
      </h1>

      {/* Form Pembuatan Kelas Baru (FR-02) */}
      <form
        onSubmit={handleCreateClass}
        className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap gap-3 items-center"
      >
        <input
          type="text"
          required
          placeholder="Nama Mata Kuliah / Kelas Baru (Misal: Pemrograman Web B)"
          value={newClassName}
          onChange={(e) => setNewClassName(e.target.value)}
          className="flex-1 min-w-[240px] border border-slate-300 rounded-lg p-2.5 text-sm"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
        >
          + Buat Kelas & Kode Gabung
        </button>
      </form>

      {/* Pilihan Kelas yang Dikelola Dosen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {classes.map((cls) => (
          <div
            key={cls.id}
            onClick={() => setSelectedClass(cls)}
            className={`p-5 rounded-xl border cursor-pointer transition ${
              selectedClass?.id === cls.id
                ? 'bg-indigo-50 border-indigo-400 shadow-sm'
                : 'bg-white border-slate-200 hover:border-indigo-200'
            }`}
          >
            <h3 className="font-bold text-slate-800">{cls.class_name}</h3>
            <p className="text-xs text-slate-500 mt-1">
              Kode Gabung:{' '}
              <span className="font-mono font-bold text-indigo-700 bg-white px-2 py-0.5 rounded border">
                {cls.join_code}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Dashboard Analitik Agregat Kelas (FR-08 & NFR-01) */}
      {selectedClass && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-4 border-b pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Statistik Agregat: {selectedClass.class_name}
              </h2>
              <p className="text-xs text-slate-500">
                Menampilkan ringkasan anonim tanpa membuka catatan pribadi mahasiswa
              </p>
            </div>

            <div className="flex gap-6 text-center">
              <div>
                <p className="text-xl font-bold text-indigo-600">
                  {selectedClass.active_students}
                </p>
                <p className="text-xs text-slate-500">Mahasiswa Aktif</p>
              </div>
              <div>
                <p className="text-xl font-bold text-emerald-600">
                  {selectedClass.total_cards_studied}
                </p>
                <p className="text-xs text-slate-500">Kartu Dipelajari</p>
              </div>
            </div>
          </div>

          {/* Tabel Topik Paling Sering Ditandai "Belum Paham" */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Topik Paling Sering Ditandai "Belum Paham"
            </h3>

            {selectedClass.analytics.length === 0 ? (
              <p className="text-sm text-slate-400">
                Belum ada mahasiswa yang berlatih di kelas ini.
              </p>
            ) : (
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b text-slate-600">
                    <th className="p-3">Topik Materi</th>
                    <th className="p-3">Jumlah Ditandai "Belum Paham"</th>
                    <th className="p-3">Rekomendasi Tindakan</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedClass.analytics.map((item, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="p-3 font-medium text-slate-800">{item.topic_label}</td>
                      <td className="p-3 font-bold text-red-600">{item.unmastered_count} kali</td>
                      <td className="p-3 text-xs text-slate-500">
                        Perlu pengulangan penjelasan saat perkuliahan
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}