# ARABIYA 3.0 — Paket tambahan

Paket ini menambahkan materi dan permainan tanpa mengganti `index.html`, `app.js`, `data.js`, atau `style.css` yang sudah ada.

## Isi paket
- `arabiya-v3-data.js`: menambah materi menjadi 36 topik (12 per kelas), Qawaid menjadi 24 topik (8 per kelas), kosakata menjadi 90 kata, bacaan menjadi 9 teks, dan latihan menjadi 10 soal per kelas.
- `games.js`: menambahkan tiga permainan: Tebak Makna, Pasang Kata, dan Susun Kalimat. Poin game tersimpan pada browser/perangkat yang digunakan.
- `games.css`: tampilan responsif arena permainan.
- `vercel.json`: konfigurasi URL bersih untuk hosting Vercel.

## Cara memasang di GitHub
1. Ekstrak ZIP ini.
2. Unggah ke folder utama/root repository `hadi-28/arabiya` (sejajar dengan `index.html`, `app.js`, dan `data.js`).
3. Buka `index.html` di GitHub, klik Edit.
4. Di dalam bagian `<head>`, tepat setelah baris pemanggilan `style.css`, tambahkan:

   `<link rel="stylesheet" href="games.css">`

5. Di bagian paling bawah `index.html`, cari:

   `<script src="data.js"></script>`

   Tambahkan tepat setelahnya:

   `<script src="arabiya-v3-data.js"></script>`

6. Cari baris:

   `<script src="app.js"></script>`

   Tambahkan tepat setelahnya:

   `<script src="games.js"></script>`

7. Klik **Commit changes**. Jangan menghapus pemanggilan `data.js` atau `app.js` yang lama.
8. Tunggu GitHub Pages memperbarui website, lalu muat ulang dengan Ctrl+F5.

## Cara menghubungkan ke Vercel
1. Masuk ke https://vercel.com/ dan pilih **Add New → Project**.
2. Hubungkan akun GitHub jika diminta.
3. Import repository `hadi-28/arabiya`.
4. Pilih **Framework Preset: Other**.
5. Biarkan **Build Command** kosong dan isi **Output Directory** dengan `.` (folder root repository).
6. Klik **Deploy**.
7. Setelah terhubung, setiap commit baru ke branch `main` akan memicu deployment otomatis di Vercel.

## Catatan penting
- Website ini tetap berupa HTML, CSS, dan JavaScript statis; tidak perlu Next.js atau server khusus untuk fitur yang ada di paket ini.
- Progres dan poin game disimpan di localStorage browser. Artinya, data belum tersinkron antarperangkat dan belum ada leaderboard antarsiswa. Fitur akun siswa, kelas, dan peringkat bersama memerlukan backend/database pada tahap berikutnya.
- Materi merupakan rancangan pembelajaran tambahan. Guru tetap perlu menyesuaikan kedalaman dan urutan dengan CP, ATP, buku ajar, serta kebijakan madrasah.


## Perbaikan soal 4.0.1
- Soal pertama dan Data Beacon kini dimuat otomatis saat misi dimulai.
- Teks pertanyaan ditampilkan di panel sebelum drone jawaban aktif.
- Tombol **BUKA SOAL** dapat digunakan sebagai alternatif mendekati beacon.
- Posisi beacon awal disesuaikan agar lebih mudah dijangkau pesawat.
- Bank soal tersedia untuk kelas X, XI, dan XII pada mode Mufradat, Nahwu, Sharaf, dan Tarjamah.
