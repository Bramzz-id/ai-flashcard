// src/App.jsx
// Pusat kendali alur halaman aplikasi (Fase A: Frontend lengkap dengan state lokal)

import { useState } from 'react';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import StudentDashboard from './pages/StudentDashboard';
import DosenDashboard from './pages/DosenDashboard';
import CreateDeck from './pages/CreateDeck';
import StudyMode from './pages/StudyMode';
import { dummyDecks, dummyFlashcards } from './data/dummyData';

export default function App() {
  // Menyimpan data user yang sedang login (null = belum login)
  const [userProfile, setUserProfile] = useState(null);

  // Menyimpan halaman aktif: 'dashboard' | 'create' | 'study'
  const [activePage, setActivePage] = useState('dashboard');

  // Menyimpan daftar deck dan kartu sementara di state React
  const [decks, setDecks] = useState(dummyDecks);
  const [cards, setCards] = useState(dummyFlashcards);

  // Jika belum login, tampilkan halaman AuthPage
  if (!userProfile) {
    return <AuthPage onLoginSuccess={(profile) => setUserProfile(profile)} />;
  }

  // Handler saat mahasiswa menyimpan deck & kartu baru dari halaman CreateDeck
  const handleSaveNewDeck = ({ title, cards: newCards }) => {
    const newDeckId = 'deck-' + Date.now();
    const newDeck = {
      id: newDeckId,
      title: title,
      class_name: 'Basis Data A',
    };

    const formattedCards = newCards.map((c, idx) => ({
      id: `card-${Date.now()}-${idx}`,
      deck_id: newDeckId,
      topic_label: c.topic_label,
      question: c.question,
      answer: c.answer,
      status: 'belum_paham',
      box_level: 1,
    }));

    setDecks([newDeck, ...decks]);
    setCards([...cards, ...formattedCards]);
    setActivePage('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Navbar tampil di semua halaman setelah login */}
      <Navbar
        userProfile={userProfile}
        onNavigateHome={() => setActivePage('dashboard')}
        onLogout={() => {
          setUserProfile(null);
          setActivePage('dashboard');
        }}
      />

      {/* Jika role adalah Dosen, tampilkan DosenDashboard */}
      {userProfile.role === 'dosen' ? (
        <DosenDashboard userProfile={userProfile} />
      ) : (
        <>
          {/* Navigasi antar halaman untuk role Mahasiswa */}
          {activePage === 'dashboard' && (
            <StudentDashboard
              userProfile={userProfile}
              decks={decks}
              allCards={cards}
              onOpenCreateDeck={() => setActivePage('create')}
              onStartStudy={() => setActivePage('study')}
            />
          )}

          {activePage === 'create' && (
            <CreateDeck
              onSaveDeck={handleSaveNewDeck}
              onCancel={() => setActivePage('dashboard')}
            />
          )}

          {activePage === 'study' && (
            <StudyMode onBack={() => setActivePage('dashboard')} />
          )}
        </>
      )}
    </div>
  );
}