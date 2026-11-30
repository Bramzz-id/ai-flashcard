// src/pages/CreateDeck.jsx
// Halaman unggah materi (PDF/Teks), generasi kartu AI, dan kurasi kartu (FR-03, FR-04, FR-05)

import { useState } from 'react';
import CardEditor from '../components/CardEditor';
import { extractTextFromFile } from '../lib/pdfExtractor';

export default function CreateDeck({ onSaveDeck, onCancel }) {
  // State untuk judul materi & teks hasil input/ekstraksi PDF
  const [title, setTitle] = useState('');
  const [materialText, setMaterialText] = useState('');

  // State menampung daftar kartu sementara yang sedang ditinjau mahasiswa (FR-05)
  const [draftCards, setDraftCards] = useState([]);

  // State indikator loading dan pesan error
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handler saat mahasiswa memilih file PDF atau TXT dari komputer/HP (FR-03)
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setErrorMsg('');

    try {
      // Memanggil helper pdfExtractor.js untuk mengambil teks dari file
      const extractedText = await extractTextFromFile(file);
      setMaterialText(extractedText);

      // Jika judul masih kosong, isi otomatis menggunakan nama file tanpa ekstensi
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  // Simulasi pemanggilan AI Engine di tahap Frontend (nanti diganti fetch API asli di Fase B)
  const handleSimulateGenerateAI = () => {
    if (materialText.trim().length < 20) {
      setErrorMsg('Teks materi terlalu pendek (minimal 20 karakter).');
      return;
    }

    setErrorMsg('');
    setIsGenerating(true);

    // Simulasi jeda proses AI selama 1.2 detik agar indikator loading terlihat (NFR-02)
    setTimeout(() => {
      const simulatedCards = [
        {
          topic_label: 'Konsep Utama',
          question: `Apa poin inti yang dibahas pada materi "${title || 'ini'}"?`,
          answer: materialText.slice(0, 100) + '...',
        },
        {
          topic_label: 'Definisi',
          question: 'Jelaskan pengertian istilah kunci yang muncul dalam teks materi!',
          answer: 'Istilah kunci merujuk pada konsep dasar yang menjadi fondasi pembahasan topik.',
        },
        {
          topic_label: 'Penerapan',
          question: 'Bagaimana cara menerapkan konsep dari materi ini dalam studi kasus nyata?',
          answer: 'Dengan menganalisis kebutuhan sistem terlebih dahulu sebelum melakukan implementasi.',
        },
      ];

      setDraftCards(simulatedCards);
      setIsGenerating(false);
    }, 1200);
  };

  // Mengubah isi salah satu kartu di dalam array draftCards (FR-05)
  const handleUpdateCard = (index, field, newValue) => {
    const updatedList = [...draftCards];
    updatedList[index][field] = newValue;
    setDraftCards(updatedList);
  };

  // Menghapus kartu tertentu dari array draftCards (FR-05)
  const handleRemoveCard = (index) => {
    setDraftCards(draftCards.filter((_, idx) => idx !== index));
  };

  // Menambah 1 kartu kosong secara manual (FR-05 & NFR-04)
  const handleAddManualCard = () => {
    setDraftCards([
      ...draftCards,
      { topic_label: 'Umum', question: '', answer: '' },
    ]);
  };

  // Validasi dan simpan deck beserta kartu ke state aplikasi (nanti ke Supabase di Fase B)
  const handleSave = () => {
    if (!title.trim()) {
      setErrorMsg('Judul materi wajib diisi.');
      return;
    }
    if (draftCards.length === 0) {
      setErrorMsg('Minimal harus ada 1 kartu sebelum disimpan.');
      return;
    }

    // Pastikan tidak ada kartu yang pertanyaan atau jawabannya masih kosong
    const hasEmptyField = draftCards.some(
      (c) => !c.question.trim() || !c.answer.trim()
    );
    if (hasEmptyField) {
      setErrorMsg('Pastikan semua pertanyaan dan jawaban kartu sudah terisi.');
      return;
    }

    // Kirim data deck baru ke parent component
    if (onSaveDeck) {
      onSaveDeck({ title, cards: draftCards });
    } else {
      alert(`Berhasil menyimpan deck "${title}" dengan ${draftCards.length} kartu!`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header Halaman */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Buat Materi & Flashcard</h1>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-sm text-slate-500 hover:text-slate-800"
          >
            Batal
          </button>
        )}
      </div>

      {/* Kotak Pesan Error jika validasi gagal */}
      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
          {errorMsg}
        </div>
      )}

      {/* Bagian 1: Form Input Materi (FR-03) */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700">
            Judul Materi / Deck
          </label>
          <input
            type="text"
            placeholder="Contoh: Pertemuan 3 - Normalisasi Database"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700">
            Unggah File Materi (PDF atau TXT, maks. 2 MB)
          </label>
          <input
            type="file"
            accept=".pdf,.txt"
            onChange={handleFileUpload}
            className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-medium hover:file:bg-indigo-100 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center">
            <label className="block text-sm font-semibold text-slate-700">
              Isi Teks Materi (Bisa tempel langsung atau hasil ekstrak PDF)
            </label>
            <span className="text-xs text-slate-400">
              {materialText.length} / 4500 karakter
            </span>
          </div>
          <textarea
            rows={5}
            value={materialText}
            onChange={(e) => setMaterialText(e.target.value.slice(0, 4500))}
            placeholder="Tempel ringkasan materi kuliah atau unggah file PDF di atas..."
            className="mt-1 w-full border border-slate-300 rounded-lg p-3 text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Tombol Aksi Generate AI & Tambah Manual */}
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={handleSimulateGenerateAI}
            disabled={isGenerating}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-50 cursor-pointer"
          >
            {isGenerating ? 'Sedang Memproses Materi...' : 'Buat Kartu Otomatis (AI)'}
          </button>

          <button
            type="button"
            onClick={handleAddManualCard}
            className="border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer"
          >
            + Tambah Kartu Manual
          </button>
        </div>
      </div>

      {/* Bagian 2: Daftar Kartu untuk Ditinjau & Diedit Sebelum Disimpan (FR-05) */}
      {draftCards.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <h2 className="text-lg font-bold text-slate-800">
              Tinjau Kartu ({draftCards.length} Kartu)
            </h2>
            <button
              type="button"
              onClick={handleSave}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              Simpan Deck & Kartu
            </button>
          </div>

          {/* Merender komponen kecil CardEditor untuk setiap kartu di draftCards */}
          <div className="space-y-3">
            {draftCards.map((card, idx) => (
              <CardEditor
                key={idx}
                card={card}
                index={idx}
                onUpdate={handleUpdateCard}
                onRemove={handleRemoveCard}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}