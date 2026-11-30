// Mengimpor library pdfjs-dist untuk membaca file PDF langsung di browser
import * as pdfjsLib from 'pdfjs-dist';

// Mengatur worker PDF.js menggunakan CDN agar tidak error saat build di Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export async function extractTextFromFile(file) {
  // Validasi ukuran file maksimal 2 MB agar tidak membebani browser (FR-03)
  if (file.size > 2 * 1024 * 1024) {
    throw new Error('Ukuran file maksimal 2 MB.');
  }

  // Jika file berformat teks biasa (.txt), baca langsung sebagai string
  if (file.type === 'text/plain') {
    const text = await file.text();
    return text.slice(0, 4500); // Batasi 4500 karakter agar proses AI < 20 detik (NFR-02)
  }

  // Jika file berformat PDF (.pdf), ekstrak teks per halaman
  if (file.type === 'application/pdf') {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    // Loop membaca setiap halaman PDF
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map((item) => item.str).join(' ');
      fullText += pageText + '\n';

      // Hentikan pembacaan jika sudah mencapai batas 4500 karakter (NFR-02)
      if (fullText.length >= 4500) break;
    }

    return fullText.slice(0, 4500);
  }

  // Tolak format file selain PDF dan TXT
  throw new Error('Format file tidak didukung. Gunakan PDF atau TXT.');
}