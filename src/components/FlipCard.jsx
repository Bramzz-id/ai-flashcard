// src/components/FlipCard.jsx
// Komponen kecil khusus menampilkan 1 kartu yang bisa dibalik (depan = pertanyaan, belakang = jawaban)

export default function FlipCard({ card, isFlipped, onFlip }) {
  return (
    <div
      // Saat kotak kartu diklik, panggil fungsi onFlip untuk mengubah status depan/belakang
      onClick={onFlip}
      className="min-h-[260px] w-full bg-white border-2 border-indigo-100 hover:border-indigo-300 rounded-2xl shadow-md p-6 flex flex-col justify-between cursor-pointer transition select-none"
    >
      {/* Bagian Atas Kartu: Badge Topik & Penanda Sisi */}
      <div className="flex justify-between items-center gap-2">
        <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
          Topik: {card.topic_label}
        </span>
        <span className="text-xs font-medium text-slate-400">
          {isFlipped ? 'Sisi Jawaban' : 'Sisi Pertanyaan'}
        </span>
      </div>

      {/* Bagian Tengah Kartu: Isi Pertanyaan atau Jawaban */}
      <div className="my-auto text-center py-6 px-2">
        <p className="text-xl font-semibold text-slate-800 leading-relaxed">
          {isFlipped ? card.answer : card.question}
        </p>
      </div>

      {/* Bagian Bawah Kartu: Petunjuk Klik */}
      <p className="text-xs text-center text-slate-400">
        {isFlipped ? 'Klik untuk kembali melihat pertanyaan' : 'Klik kartu untuk melihat jawaban'}
      </p>
    </div>
  );
}