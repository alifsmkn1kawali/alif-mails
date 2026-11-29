# Untuk Kamu 💖 — Apology Web Journey V3.3

Web interaktif minta maaf dengan alur journey 7 stage, bukan cuma 1 card.
Dibuat mobile-first, tanpa dependensi eksternal.

## Demo
Buka `index.html` langsung di browser (double-click) atau deploy ke GitHub Pages / Netlify.

## Struktur Project
```
project/
├── index.html   -> Struktur HTML doang (tanpa <style> / <script> inline)
├── style.css    -> Semua styling, animasi, responsif, anti-highlight
├── script.js    -> Semua logika: journey, amplop, surat ketik, tombol lari, dll
└── README.md    -> File ini
```

## Alur (7 Stage)
1. **Intro** — Ada sesuatu buat kamu...
2. **Amplop** — Tap amplop buat buka, surat pop-up muncul di atas (tidak kepotong)
3. **Surat Ketik** — Surat ngetik huruf per huruf. Tap dimana aja = ngebut, tap lagi = langsung selesai
4. **3 Alasan** — Kartu alasan, klik buat lanjut
5. **Check-in** — Pilih perasaan sekarang (netral, tanpa jawaban benar/salah) + bisa skip
6. **Putusan** — Tombol "Enggak" lari menghindar, tombol "Maafin" membesar
7. **Celebration** — Hujan hati + tombol Balas di WhatsApp

## Fitur Penting
- **Progress tersimpan:** Kalau refresh / close tab, lanjut dari stage terakhir (localStorage `apology-stage`)
- **Reset samar:** Di bawah footer ada teks kecil `↺ ulang dari awal` (opacity rendah, sengaja ga mencolok) + konfirmasi
- **Anti-highlight:** Semua teks ga bisa di-block / di-select pake cursor, tapi semua tombol tetap bisa diklik
- **Tanpa nama:** Tidak ada nama pengirim / penerima di web, jadi bisa dipakai buat siapa aja
- **Responsif HP:** `100dvh`, `safe-area-inset`, `clamp()`, tanpa horizontal scroll
- **Tanpa dependensi:** Tanpa Google Fonts, CDN, atau gambar eksternal

## Cara Kustomisasi
1. **Nomor WhatsApp:** Di `index.html`, cari `wa.me/6281234567890` → ganti nomor asli
2. **Isi surat:** Di `script.js`, cari `const letterText =` → ganti teksnya
3. **Alasan:** Di `script.js`, cari `const reasons =` → ganti 3 alasannya
4. **Warna:** Di `style.css`, cari `:root` → ganti variabel warna

## Easter Egg Credit
Credit pembuat sengaja disembunyiin dari tampilan utama:
- Di halaman pertama, tap emoji 💌 **5x cepat** → muncul popup `Crafted by @hamdandzrpl`
- Buka DevTools → Console → ada `Made with 💖 by @hamdandzrpl`
- View Source → ada komen credit di atas file

## Credit
Built by **@hamdandzrpl** — github.com/hamdandzrpl
