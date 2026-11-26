# ARABIYA — Arabic Learning Space

Website pembelajaran Bahasa Arab interaktif untuk jenjang Madrasah Aliyah (kelas X, XI, dan XII).

## Fitur
- Landing page responsif.
- Pilihan materi berdasarkan kelas X, XI, dan XII.
- Flashcard kosakata dengan pencarian.
- Tombol pelafalan menggunakan fitur Speech Synthesis pada browser/perangkat yang mendukung.
- Pengenalan dasar Qawaid: isim, fi'il, dan huruf.
- Kuis interaktif dengan skor tersimpan di browser (`localStorage`).
- Teks qira'ah dengan tombol tampil/sembunyikan terjemahan.
- Navigasi responsif untuk perangkat seluler.

## Cara menjalankan
1. Ekstrak file ZIP.
2. Buka folder `ARABIYA-Website`.
3. Buka `index.html` di browser untuk melihat website.
4. Untuk pengembangan, edit file HTML, CSS, dan JavaScript sesuai kebutuhan.

## Cara memasukkan ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `arabiya-learning`.
2. Ekstrak ZIP ini di komputer.
3. Unggah **isi folder `ARABIYA-Website`** ke repository (pastikan `index.html` berada di root repository, bukan di dalam folder tambahan).
4. Buka **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses publikasi selesai. GitHub akan menampilkan alamat website di halaman Pages.

## Struktur folder
```text
ARABIYA-Website/
├── index.html
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
└── js/
    ├── app.js
    └── data.js
```

## Catatan pengembangan
- Materi di dalam website merupakan konten contoh awal dan perlu disesuaikan dengan ATP, buku ajar, serta kurikulum yang digunakan madrasah.
- Skor kuis dan progres sederhana disimpan di browser masing-masing perangkat. Data belum tersinkron antarperangkat dan belum tersedia dashboard guru.
- Audio pelafalan menggunakan suara Arab yang tersedia di sistem/browser. Kualitas dan ketersediaannya dapat berbeda pada tiap perangkat.
- Website ini tidak memerlukan proses build atau instalasi package. GitHub Pages dapat menyajikan file statis secara langsung.
