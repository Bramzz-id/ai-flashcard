// src/pages/StudentDashboard.jsx
// Halaman utama Mahasiswa: gamifikasi, progres topik, gabung kelas, & daftar deck (FR-02, FR-07)

import { useState } from 'react';

export default function StudentDashboard({
  userProfile,
  decks,
  allCards,
  onOpenCreateDeck,
  onStartStudy,
}) {
  // State untuk form kode gabung kelas
  const [joinCode, setJoinCode] = useState('');
  const [joinedClasses, setJoinedClasses] = useState(['Basis Data A']);
  const [joinMessage, setJoinMessage] = useState('');

  // Handler bergabung ke kelas menggunakan kode 6 karakter (FR-02)
  const handleJoinClass = (e) => {
    e.preventDefault();
    const cleanCode = joinCode.trim().toUpperCase();
    if (!cleanCode) return;

    // Simulasi gabung kelas di Frontend
    setJoinedClasses([...joinedClasses, `Kelas (${cleanCode})`]);
    setJoinMessage(`Berhasil bergabung menggunakan kode: ${cleanCode}`);
    setJoinCode('');
  };

  // Menentukan daftar badge sederhana berdasarkan poin dan streak (FR-07)
  const earnedBadges = [];
  if (userProfile.streak_count >= 3) earnedBadges.push('Konsisten 3 Hari');
  if (userProfile.points >= 100) earnedBadges.push('Kolektor 100 Poin');

  // Menghitung progres penguasaan berdasarkan label topik (FR-07)
  const topicStats = allCards.reduce((acc, card) => {
    if (!acc[card.topic_label]) {
      acc[card.topic_label] = { total: 0, mastered: 0 };
    }
    acc[card.topic_label].total += 1;
    if (card.status === 'paham') {
      acc[card.topic_label].mastered += 1;
    }
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Banner Gamifikasi: Poin, Streak, dan Badge (FR-07) */}
      <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Halo, {userProfile.full_name}</h1>
          <div className="flex flex-wrap gap-2">
            {earnedBadges.map((badge, idx) => (
              <span
                key={idx}
                className="text-xs font-semibold bg-indigo-500 border border-indigo-400 px-3 py-1 rounded-full"
              >
                ★ {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-6 text-center bg-indigo-700/60 px-5 py-3 rounded-xl">
          <div>
            <p className="text-2xl font-bold">{userProfile.points}</p>
            <p className="text-xs text-indigo-200">Total Poin</p>
          </div>
          <div className="border-l border-indigo-500 pl-6">
            <p className="text-2xl font-bold">{userProfile.streak_count} Hari</p>
            <p className="text-xs text-indigo-200">Streak Harian</p>
          </div>
        </div>
      </div>

      {/* Baris Aksi: Gabung Kelas & Buat Materi Baru */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <form
          onSubmit={handleJoinClass}
          className="bg-white p-4 rounded-xl border border-slate-200 flex gap-2"
        >
          <input
            type="text"
            placeholder="Kode Gabung Kelas (Misal: BD2026)"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm uppercase"
          />
          <button
            type="submit"
            className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
          >
            Gabung Kelas
          </button>
        </form>

        <button
          type="button"
          onClick={onOpenCreateDeck}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-xl font-semibold text-sm shadow-sm transition cursor-pointer"
        >
          + Unggah Materi & Buat Flashcard Baru
        </button>
      </div>

      {joinMessage && (
        <p className="text-sm text-indigo-600 font-medium">{joinMessage}</p>
      )}

      {/* Ringkasan Progres Penguasaan per Topik (FR-07) */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
          Progres Penguasaan per Topik
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {Object.entries(topicStats).map(([topic, stat]) => {
            const pct = Math.round((stat.mastered / stat.total) * 100);
            const needReview = pct < 50; // Penanda topik yang perlu diperkuat (FR-07)

            return (
              <div key={topic} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-700">{topic}</span>
                  <span className={needReview ? 'text-amber-600' : 'text-emerald-600'}>
                    {pct}% {needReview && '(Perlu Diperkuat)'}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className={`h-full ${needReview ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daftar Deck Materi Mahasiswa */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-800">Daftar Materi Belajar Saya</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {decks.map((deck) => {
            const deckCards = allCards.filter((c) => c.deck_id === deck.id);
            const mastered = deckCards.filter((c) => c.status === 'paham').length;

            return (
              <div
                key={deck.id}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
                    {deck.class_name || 'Belajar Mandiri'}
                  </span>
                  <h3 className="font-bold text-slate-800 mt-2">{deck.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {mastered} dari {deckCards.length} kartu dipahami
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartStudy(deck.id)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer"
                >
                  Mulai Berlatih
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}