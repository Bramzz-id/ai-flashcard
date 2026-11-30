// src/components/CardEditor.jsx
// Komponen kecil untuk meninjau, mengedit, atau menghapus 1 kartu sebelum disimpan (FR-05)

export default function CardEditor({ card, index, onUpdate, onRemove }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
      {/* Baris Atas: Nomor Kartu, Input Label Topik, & Tombol Hapus */}
      <div className="flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400">#{index + 1}</span>
          <input
            type="text"
            value={card.topic_label}
            // Saat diketik, kirim perubahan field 'topic_label' ke parent (CreateDeck)
            onChange={(e) => onUpdate(index, 'topic_label', e.target.value)}
            placeholder="Label Topik (Misal: SQL)"
            className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="button"
          onClick={() => onRemove(index)}
          className="text-xs text-red-600 hover:text-red-800 hover:underline font-medium cursor-pointer"
        >
          Hapus Kartu
        </button>
      </div>

      {/* Baris Input Pertanyaan & Jawaban */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Pertanyaan (Sisi Depan)
          </label>
          <textarea
            rows={2}
            value={card.question}
            onChange={(e) => onUpdate(index, 'question', e.target.value)}
            placeholder="Tulis pertanyaan singkat..."
            className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Jawaban (Sisi Belakang)
          </label>
          <textarea
            rows={2}
            value={card.answer}
            onChange={(e) => onUpdate(index, 'answer', e.target.value)}
            placeholder="Tulis jawaban ringkas..."
            className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}