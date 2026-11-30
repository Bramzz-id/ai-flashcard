// api/generate-cards.js
// Endpoint backend yang berjalan di server Vercel (aman dari intipan browser)
export default async function handler(req, res) {
  // Hanya izinkan metode HTTP POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metode tidak diizinkan' });
  }

  // Mengambil teks materi dan daftar topik kelas (tanpa identitas user sesuai NFR-01)
  const { text, allowedTopics } = req.body;

  // Validasi input teks kosong atau terlalu panjang
  if (!text || text.trim().length < 20) {
    return res.status(400).json({ error: 'Teks materi terlalu pendek (minimal 20 karakter).' });
  }

  // Menentukan aturan label topik: pakai daftar topik dosen jika ada, atau buat otomatis
  const topicRule =
    allowedTopics && allowedTopics.length > 0
      ? `Pilih label topik HANYA dari daftar berikut: ${allowedTopics.join(', ')}.`
      : `Buat label topik singkat (1-3 kata) dalam Bahasa Indonesia yang sesuai dengan isi materi.`;

  // Menyusun instruksi (prompt) terstruktur untuk AI Engine (FR-04)
  const prompt = `
    Kamu adalah asisten pembuat flashcard belajar mahasiswa.
    Analisis teks materi berikut dan buatlah 5 sampai 8 pasang kartu pertanyaan dan jawaban ringkas.
    ${topicRule}
    Kembalikan HANYA array JSON valid dengan struktur persis seperti ini:
    [
      {
        "topic_label": "Nama Topik",
        "question": "Pertanyaan singkat dan jelas",
        "answer": "Jawaban padat dan akurat"
      }
    ]

    Teks Materi:
    ${text.slice(0, 4500)}
  `;

  try {
    // Memanggil Gemini API menggunakan API Key rahasia dari server
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          // Memaksa output AI berupa JSON murni tanpa teks pembuka/penutup
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Gagal terhubung ke layanan AI');
    }

    const data = await response.json();
    // Mengambil teks JSON dari struktur respons Gemini
    const rawJsonText = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
    const cards = JSON.parse(rawJsonText);

    // Mengirimkan array kartu hasil AI ke frontend React
    return res.status(200).json({ cards });
  } catch (error) {
    // Penanganan error jika API gagal / kuota habis (memenuhi NFR-04)
    return res.status(500).json({
      error: 'AI Engine sedang tidak tersedia. Silakan tambahkan kartu secara manual.',
    });
  }
}