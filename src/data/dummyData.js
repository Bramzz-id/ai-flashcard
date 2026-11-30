// src/data/dummyData.js
// Data sementara (dummy) untuk menguji tampilan Frontend sebelum terhubung ke Supabase

export const dummyDecks = [
  {
    id: 'deck-1',
    title: 'Pertemuan 1: Pengenalan Basis Data',
    class_name: 'Basis Data A',
  },
  {
    id: 'deck-2',
    title: 'Pertemuan 2: Normalisasi & ERD',
    class_name: 'Basis Data A',
  },
];

export const dummyFlashcards = [
  {
    id: 'card-1',
    deck_id: 'deck-1',
    topic_label: 'Konsep Dasar',
    question: 'Apa perbedaan utama antara Data dan Informasi?',
    answer: 'Data adalah fakta mentah yang belum diolah, sedangkan Informasi adalah data yang telah diproses sehingga memiliki makna.',
    status: 'belum_paham',
    box_level: 1,
  },
  {
    id: 'card-2',
    deck_id: 'deck-1',
    topic_label: 'Kunci Relasi',
    question: 'Apa fungsi Primary Key pada sebuah tabel database?',
    answer: 'Mengidentifikasi setiap baris record secara unik dan tidak boleh bernilai NULL.',
    status: 'belum_paham',
    box_level: 1,
  },
  {
    id: 'card-3',
    deck_id: 'deck-1',
    topic_label: 'Kunci Relasi',
    question: 'Apa kegunaan Foreign Key dalam database relasional?',
    answer: 'Menghubungkan satu tabel dengan Primary Key di tabel lain untuk menjaga integritas referensial.',
    status: 'belum_paham',
    box_level: 1,
  },
  {
    id: 'card-4',
    deck_id: 'deck-1',
    topic_label: 'Bahasa Query',
    question: 'Sebutkan kepanjangan dari DDL dan berikan 2 contoh perintahnya!',
    answer: 'Data Definition Language. Contoh perintah: CREATE, ALTER, DROP.',
    status: 'belum_paham',
    box_level: 1,
  },
];