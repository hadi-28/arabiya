# ARABIYA — Space Mission 4.0

Paket ini mempertahankan website pembelajaran ARABIYA yang sudah ada dan meningkatkan game Space Mission menjadi petualangan arcade edukatif.

## Isi paket
- `index.html`, `style.css`, `app.js`, `data.js`: fondasi website ARABIYA.
- `arabiya-v3-data.js`: materi tambahan kelas X, XI, XII.
- `games.js`, `games.css`: arena mini-game yang sudah ada.
- `space-shooter.js`, `space-shooter.css`: Space Mission 4.0.
- `assets/crew-original.jpg`: foto asli kru yang dikirim pengguna.
- `assets/pilot-01.png` s.d. `pilot-03.png`: ilustrasi pilot kartun untuk hangar/pemilihan karakter.
- `assets/pilot-01-face.jpg` s.d. `pilot-03-face.jpg`: potongan wajah asli untuk ditampilkan pada kokpit pesawat saat terbang.
- `vercel.json`: konfigurasi hosting statis Vercel.

## Fitur Space Mission 4.0
1. Tiga karakter kru yang dapat dipilih; pilot utama default adalah karakter di tengah foto.
2. Empat skin pesawat; skin tambahan dapat dibuka menggunakan koin permainan.
3. Empat pilihan wilayah galaksi dengan latar planet, nebula, asteroid, bintang, dan radar.
4. Eksplorasi bebas: pilot mencari dan mendekati Data Beacon untuk membuka soal Bahasa Arab.
5. Drone jawaban yang harus ditembak; semua opsi memakai tampilan yang sama agar kunci jawaban tidak terlihat.
6. Laser, turbo, rudal, perisai, koin, dan power-up.
7. Boss encounter, combo, skor, nyawa, batas waktu, XP, serta hadiah.
8. Efek partikel dan sound effects sederhana menggunakan Web Audio API.
9. Kontrol keyboard dan tombol sentuh untuk ponsel.
10. Progres, koin, skin yang dibuka, dan rekor disimpan di `localStorage` browser.

## Menjalankan di komputer
1. Ekstrak ZIP.
2. Buka folder hasil ekstrak.
3. Jalankan `index.html` dengan browser modern (Chrome atau Edge).
4. Untuk pengalaman terbaik, jalankan melalui server lokal atau deploy ke hosting statis.

## Mengunggah ke GitHub
1. Buka repository `hadi-28/arabiya`.
2. Pilih **Add file → Upload files**.
3. Ekstrak ZIP ini, lalu unggah seluruh isi folder ke root repository (bukan folder luar).
4. Jika GitHub menanyakan file yang sama, pilih untuk mengganti versi lama dengan versi dari paket ini.
5. Commit perubahan ke branch `main`.
6. Pastikan folder `assets/` ikut terunggah, karena game memuat gambar dari folder tersebut.

## Deploy ke Vercel
Jika proyek Vercel sudah terhubung ke repository GitHub yang sama:
1. Commit seluruh file ke branch yang terhubung (umumnya `main`).
2. Vercel akan menjalankan deployment otomatis.
3. Tunggu status deployment menjadi **Ready**, lalu buka domain proyek.
4. Jika deployment tidak terpicu, buka Vercel → Project → Deployments dan pilih **Redeploy** pada deployment terbaru.

Pengaturan proyek statis:
- Framework Preset: `Other`
- Build Command: kosong
- Output Directory: `.`
- Root Directory: `./`

## Catatan
- Website ini tetap menggunakan HTML, CSS, dan JavaScript statis; tidak memerlukan server backend untuk menjalankan game.
- Skor, koin, skin, dan progres tersimpan secara lokal di browser. Data belum tersinkron antarperangkat dan belum memiliki leaderboard bersama.
- Foto asli dan ilustrasi karakter disertakan sebagai aset lokal. Jangan menghapus folder `assets/`.
- Isi kuis berasal dari data pembelajaran ARABIYA yang ada di proyek.


## Perbaikan soal 4.0.1
- Soal pertama dan Data Beacon kini dimuat otomatis saat misi dimulai.
- Teks pertanyaan ditampilkan di panel sebelum drone jawaban aktif.
- Tombol **BUKA SOAL** dapat digunakan sebagai alternatif mendekati beacon.
- Posisi beacon awal disesuaikan agar lebih mudah dijangkau pesawat.
- Bank soal tersedia untuk kelas X, XI, dan XII pada mode Mufradat, Nahwu, Sharaf, dan Tarjamah.
