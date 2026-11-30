// src/pages/StudyMode.jsx
// Halaman mode belajar interaktif (FR-06) menggunakan komponen FlipCard

import { useState } from 'react';
import FlipCard from '../components/FlipCard';
import { dummyFlashcards } from '../data/dummyData';

export default function StudyMode({ onBack }) {
  // Mengisi antrean awal belajar dengan salinan kartu dari dummyFlashcards
  const [queue, setQueue] = useState([...dummyFlashcards]);

  // Menyimpan status apakah kartu saat ini sedang dibalik (menampilkan jawaban)
  const [isFlipped, setIsFlipped] = useState(false);

  // Menyimpan total poin yang didapat pada sesi latihan ini
  const [sessionPoints, setSessionPoints] = useState(0);

  // Menyimpan jumlah kartu yang berhasil dijawab "Sudah Paham"
  const [masteredCount, setMasteredCount] = useState(0);

  // Handler saat tombol "Belum Paham" atau "Sudah Paham" ditekan
  const handleAnswer = (isUnderstood) => {
    // Ambil kartu paling depan yang sedang dipelajari
    const currentCard = queue[0];
    // Ambil sisa kartu di belakangnya
    const remainingCards = queue.slice(1);

    // Tambah +10 poin setiap kali kartu selesai dinilai (FR-07)
    setSessionPoints((prev) => prev + 10);

    if (isUnderstood) {
      // Jika "Sudah Paham": keluarkan kartu dari antrean sesi ini dan tambah hitungan paham
      setQueue(remainingCards);
      setMasteredCount((prev) => prev + 1);
    } else {
      // Jika "Belum Paham": masukkan kembali kartu ke posisi paling belakang agar diulang (FR-06)
      setQueue([
        ...remainingCards,
        { ...currentCard, status: 'belum_paham', box_level: 1 },
      ]);
    }

    // Kembalikan posisi kartu ke sisi depan (pertanyaan) untuk kartu berikutnya
    setIsFlipped(false);
  };

  // Fungsi untuk mengulang latihan dari awal jika semua kartu sudah selesai
  const handleRestart = () => {
    setQueue([...dummyFlashcards]);
    setIsFlipped(false);
    setSessionPoints(0);
    setMasteredCount(0);
  };

  // Tampilan layar jika seluruh kartu dalam antrean sudah berhasil dipahami
  if (queue.length === 0) {
    return (
      <div className="max-w-md mx-auto mt-12 p-8 bg-white rounded-2xl shadow-md border text-center space-y-5">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
          ✓
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Sesi Belajar Selesai!</h2>
        <p className="text-slate-600 text-sm">
          Kamu telah menguasai <strong>{masteredCount} kartu</strong> dan mengumpulkan{' '}
          <strong className="text-indigo-600">+{sessionPoints} poin</strong>.
        </p>
        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={handleRestart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-semibold transition"
          >
            Ulangi Latihan
          </button>
          {onBack && (
            <button
              onClick={onBack}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-medium transition"
            >
              Kembali ke Dashboard
            </button>
          )}
        </div>
      </div>
    );
  }

  // Kartu yang sedang aktif di urutan paling depan
  const currentCard = queue[0];

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      {/* Baris Informasi Progres Antrean & Poin Sesi */}
      <div className="flex justify-between items-center text-sm">
        <span className="text-slate-500 font-medium">
          Sisa antrean: <strong className="text-slate-800">{queue.length} kartu</strong>
        </span>
        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-semibold">
          Poin Sesi: +{sessionPoints}
        </span>
      </div>

      {/* Memanggil Komponen Kecil FlipCard */}
      <FlipCard
        card={currentCard}
        isFlipped={isFlipped}
        onFlip={() => setIsFlipped(!isFlipped)}
      />

      {/* Tombol Penilaian: Hanya muncul setelah kartu dibalik agar tidak asal klik */}
      {isFlipped ? (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleAnswer(false)}
            className="py-3.5 px-4 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold transition cursor-pointer"
          >
            Belum Paham (Ulangi)
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition cursor-pointer"
          >
            Sudah Paham (+10 Poin)
          </button>
        </div>
      ) : (
        <p className="text-center text-xs text-slate-400">
          Balik kartu terlebih dahulu untuk memunculkan tombol penilaian
        </p>
      )}
    </div>
  );
}