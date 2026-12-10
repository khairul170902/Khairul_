# Sistem Pakar Diagnosis Gangguan Listrik & Colokan Kamar Kost

Proyek Ujian Akhir Semester (UAS) 
- Nama    :HARIS KHAIRUL ILMI
- Kelas   :05TPLE014
- Mata Kuliah :KECERDASAN BUATAN
- Program Studi Teknik Informatika
- **UNIVERSITAS PAMULANG**

## Deskripsi Singkat
Aplikasi berbasis web ini mengimplementasikan metode **Forward Chaining** dan **Certainty Factor (CF)** untuk mendiagnosis potensi gangguan kelistrikan dan stopkontak di kamar kost berdasarkan 10 fakta/gejala, 10 aturan produksi (`IF-THEN`), dan 5 kesimpulan diagnosis beserta rekomendasi penanganan aman.

## Struktur Berkas
- `index.html` — Antarmuka pengguna (panduan, form input gejala + tingkat keyakinan, tampilan hasil diagnosis, dan jejak inferensi).
- `style.css` — Tata letak dan gaya tampilan responsif.
- `script.js` — Basis pengetahuan (`SYMPTOMS`, `CONCLUSIONS`, `RULES`), validasi input, mesin inferensi *Forward Chaining*, dan kalkulasi *Certainty Factor*.
- `README.md` — Dokumentasi proyek dan panduan menjalankan aplikasi.

## Cara Menjalankan Aplikasi
1. Unduh atau ekstrak seluruh berkas ke dalam satu folder yang sama.
2. Klik dua kali berkas `index.html` untuk membukanya langsung menggunakan browser modern (Google Chrome, Microsoft Edge, atau Mozilla Firefox).
3. Tidak memerlukan instalasi server, database, maupun pustaka tambahan.

## Fitur Utama
- **Validasi Input:** Mencegah pemrosesan jika pengguna belum memilih gejala.
- **Tombol Contoh Skenario:** Memudahkan pengujian cepat untuk skenario MCB trip akibat beban berlebih.
- **Transparansi Penalaran AI:** Menampilkan *working memory*, daftar aturan aktif, nilai `CF` per aturan, dan langkah penggabungan `CF Combine`.
- **Reset / Ulang Konsultasi:** Mengembalikan form ke kondisi awal untuk pengujian skenario berikutnya.
