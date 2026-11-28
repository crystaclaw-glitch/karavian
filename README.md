# Website Profil Talent

Static site, tanpa build. Isinya `index.html`, `style.css`, `app.js`, `data.js`, `testimoni.txt`, dan folder `assets`.

## Edit konten
Profil, jadwal, dan pengaturan ada di `data.js`. Testimoni ada di `testimoni.txt`. Edit, simpan, push ke GitHub, Cloudflare otomatis update.

- Foto: taruh di `assets/photo.jpg` (opsional, tampil di kotak terakhir halaman Profil)
- Testimoni: buka `testimoni.txt`, scroll ke paling bawah, ketik garis `=====`, lalu `Nama:` dan `Tanggal:`, kosongkan satu baris, paste testinya. Tidak ada kode yang perlu dijaga (tanda kutip, Enter, emoji bebas). Screenshot testi: tambah baris `Gambar: assets/testi/01.jpg`. Halaman bertambah otomatis.
- Padlet: buka padlet kamu, klik Share / Bagikan, pilih Embed, ambil alamat `https://padlet.com/embed/xxxx`, tempel ke `padlet:` di data.js. Tombol "Padlet" muncul otomatis di halaman Testimoni.
- Jadwal: tambah satu baris di `schedule`, contoh `{ start: "2026-12-01", end: "2026-12-15", status: "Busy", note: "ujian" }`. Status hari ini di halaman Jadwal dihitung otomatis dari tanggal.

## Deploy
1. Buat repo GitHub, upload semua isi folder ini (index.html di root).
2. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git, pilih repo.
3. Build command: kosongkan. Output directory: `/` (atau kosong). Save and Deploy.
