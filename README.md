<div align="center">

# 💖 Untuk Kamu — Apology Web

### Web interaktif minta maaf, bukan cuma 1 card. Ada journey 7 stage, amplop, surat ketik, & tombol yang kabur.

[HTML](https://img.shields.io/badge/HTML-FF4D6D?style=for-the-badge&logo=html5&logoColor=white)
[CSS](https://img.shields.io/badge/CSS-FF9EB0?style=for-the-badge&logo=css3&logoColor=white)
[JS](https://img.shields.io/badge/JavaScript-FFD166?style=for-the-badge&logo=javascript&logoColor=black)
[Mobile First](https://img.shields.io/badge/Mobile_First-25D366?style=for-the-badge&logo=mobile&logoColor=white)
[No Dependency](https://img.shields.io/badge/No_Dependency-2B2B33?style=for-the-badge&logo=checkmarx&logoColor=white)

**[✨ Live Demo](#) &nbsp;•&nbsp; [📖 Cara Pakai](#-cara-pakai) &nbsp;•&nbsp; [🎨 Kustomisasi](#-kustomisasi) &nbsp;•&nbsp; [🥚 Easter Egg](#-easter-egg-credit)**

> _“Maaf ya udah bikin kamu kecewa. Kamu itu penting banget buat aku.”_

<!-- TOMBOL KE AKUN LU - klik langsung ke Instagram @abangakuntiktik -->
<div align="center">

[[💖 Follow Aku](https://img.shields.io/badge/💖_Follow_Aku-FF4D6D?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abangakuntiktik)
[[📩 DM Aku](https://img.shields.io/badge/📩_DM_Aku-25D366?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abangakuntiktik)
[[👤 Lihat Profil](https://img.shields.io/badge/👤_Lihat_Profil-2B2B33?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abangakuntiktik)

</div>

</div>

---

## 👀 Preview

<div align="center">

| Intro | Amplop | Surat Ketik | Putusan |
| :---: | :---: | :---: | :---: |
| 💌 | ✉️ | 💌 | 🥺 |
| Ada sesuatu<br>buat kamu... | Tap amplopnya<br>buat buka | Ngetik huruf<br>per huruf | Tombol Enggak<br>kabur terus! |

> **Coba langsung:** Extract zip → buka `index.html` → jangan skip amplopnya.

</div>

---

## ✨ Kenapa Ini Beda?

| ❌ Web Minta Maaf Biasa | ✅ Web Ini |
| :--- | :--- |
| 1 card + 2 tombol doang | **7 stage journey**, ada progresnya |
| Teks statis, langsung kebaca semua | Surat **ngetik live**, bisa di-gebut pake tap |
| Tombol Enggak bisa diklik gampang | Tombol Enggak **lari menghindar** 😏 |
| Kalau refresh, ngulang dari 0 | Progress **ke-save** di `localStorage` |
| Teks bisa di-block / di-copy | Semua teks **anti-highlight**, tapi tombol tetap bisa diklik |
| Ada nama, ketahuan buat siapa | **Tanpa nama**, bisa buat siapa aja |

---

## 🗺️ Alur Journey

```mermaid
flowchart LR
    A[💌 Intro] --> B[✉️ Amplop]
    B --> C[💌 Surat Ketik]
    C --> D[💭 3 Alasan]
    D --> E[🫂 Check-in]
    E --> F[🥺 Putusan]
    F --> G[🥰 Celebration + WA]
```

| # | Stage | Isinya |
| :---: | :--- | :--- |
| 1 | **Intro** | Pembuka, emoji 💌 gede — ini tempat easter egg-nya |
| 2 | **Amplop** | Tap amplop, surat pop-up muncul di atas (gak kepotong) |
| 3 | **Surat Ketik** | Surat ngetik huruf per huruf. **Tap dimana aja = ngebut, tap lagi = langsung selesai** |
| 4 | **3 Alasan** | Kartu alasan, klik buat lanjut |
| 5 | **Check-in** | Pilih perasaan sekarang. Netral, gak ada jawaban benar / salah + bisa skip |
| 6 | **Putusan** | `Maafin 💖` membesar, `Enggak` kabur menghindar |
| 7 | **Celebration** | Hujan hati 💖 + tombol **Balas di WhatsApp** |

---

## 📁 Struktur Project

```bash
apology-web/
├── index.html   # Struktur HTML doang — tanpa <style> / <script> inline
├── style.css    # Semua styling, animasi, responsif, anti-highlight
├── script.js    # Semua logika: journey, amplop, ketik, tombol lari, dll
└── README.md    # File ini
```

> Terpisah beneran. Mau edit teks? Ke `index.html`. Mau edit warna? Ke `style.css`. Mau edit logika? Ke `script.js`.

---

## 🚀 Cara Pakai

### 1. Cara paling gampang (HP / Laptop)
```bash
# 1. Extract zip ini
# 2. Double-click index.html
# Selesai. Gak perlu install apa-apa.
```

### 2. Deploy ke GitHub Pages (biar bisa dikirim link)
```bash
# 1. Bikin repo baru di GitHub, misal: apology-web
# 2. Upload 4 file ini ke repo itu
# 3. Settings → Pages → Branch: main → Save
# 4. Link-nya jadi: https://username.github.io/apology-web/
```

### 3. Deploy ke Netlify / Vercel
Drag & drop folder ini ke Netlify Drop / Vercel → langsung jadi link.

---

## 🎨 Kustomisasi

| Mau Ganti Apa? | File-nya | Carinya |
| :--- | :--- | :--- |
| **Nomor WhatsApp** | `index.html` | Cari `wa.me/6281234567890` → ganti nomor asli |
| **Isi Surat** | `script.js` | Cari `const letterText =` |
| **3 Alasan** | `script.js` | Cari `const reasons =` |
| **Warna Tema** | `style.css` | Cari `:root` → ganti variabel warna |
| **Judul Tab** | `index.html` | Cari `<title>` |

Contoh ganti nomor WA:
```html
<!-- Sebelum -->
<a href="https://wa.me/6281234567890?text=Aku%20udah%20maafin%20kamu%20kok%20💖">

<!-- Sesudah -->
<a href="https://wa.me/62812XXXXXXX?text=Aku%20udah%20maafin%20kamu%20kok%20💖">
```

---

## ⚙️ Fitur Detail

- **📱 Mobile-First** — `100dvh`, `safe-area-inset`, `clamp()`, tanpa horizontal scroll di HP kecil
- **💾 Auto-Save Progress** — Refresh / close tab, lanjut dari stage terakhir via `localStorage`
- **↺ Reset Samar** — Di bawah footer ada teks kecil transparan `↺ ulang dari awal` (sengaja gak mencolok) + konfirmasi
- **🚫 Anti-Highlight** — `user-select: none` + blok `selectstart` / `contextmenu`. Teks gak bisa di-block, tapi semua tombol tetap bisa diklik
- **🎯 Tombol Enggak Lari** — `mouseover` / `touchstart` / `click` → pindah posisi random + tombol pink membesar
- **✉️ Amplop Fixed** — Surat pop-up terpisah dari amplop, jadi teks gak kepotong flap / ketumpuk seal
- **♿ Aksesibel** — `prefers-reduced-motion` dimatiin animasinya, tombol bisa diakses keyboard
- **📦 Zero Dependency** — Tanpa Google Fonts, CDN, gambar eksternal. Cuma HTML + CSS + JS

---

## 🛠️ Tech Stack

<div align="center">

| Tech | Buat Apa |
| :---: | :--- |
| **HTML** | Struktur 7 stage |
| **CSS** | Layout, animasi, amplop, responsif, anti-highlight |
| **JavaScript** | Journey, typing effect, tombol lari, localStorage, reset |

</div>

---

## 🥚 Easter Egg (Credit)

<details>
<summary><b>Klik buat liat — jangan kasih tau yang dikirimin 👀</b></summary>

<br>

Credit pembuat sengaja disembunyiin dari tampilan utama:

1. **Di halaman pertama**, tap emoji 💌 **5x cepat** → muncul popup `Crafted by @hamdandzrpl`
2. **DevTools → Console** → ada log `Made with 💖 by @hamdandzrpl`
3. **View Source** → ada komen credit di atas tiap file

Orang normal gak bakal tap 5x, mereka langsung klik `Buka Sekarang`. Jadi aman.

</details>

---

<div align="center">

### 👇 Kepoin Akun Gue

[[💖 Follow @abangakuntiktik](https://img.shields.io/badge/💖_Follow_%40abangakuntiktik-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abangakuntiktik)
[[📩 DM Sekarang](https://img.shields.io/badge/📩_DM_Sekarang-25D366?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abangakuntiktik)

> Tombol di atas langsung ke akun gue — klik aja, gak perlu cari-cari lagi.

</div>

---

<div align="center">

### 💖 Credit

**Built by [@hamdandzrpl](https://github.com/hamdandzrpl)**

_Bikin web lucu lainnya? Cek GitHub-nya._

<br>

[Made with Love](https://img.shields.io/badge/Made_with-💖-FF4D6D?style=for-the-badge)
[For You](https://img.shields.io/badge/For-You-FFD6E0?style=for-the-badge)

**⭐ Kalau suka project ini, kasih star ya!**

</div>


---

## 🔘 Cara Bikin Tombol di README

Di README, tombol itu = **badge + link**. Formatnya gini:

```markdown
[![Teks Tombol](https://img.shields.io/badge/Teks-Warna?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/abangakuntiktik)
```

| Bagian | Artinya |
| :--- | :--- |
| `[![Teks Tombol](...badge...)]` | Tampilan tombolnya |
| `(https://instagram.com/abangakuntiktik)` | Kemana tombol itu ngarah pas diklik |
| `style=for-the-badge` | Biar keliatan kayak tombol gede, bukan teks biasa |

Mau nambah tombol baru? Copy 1 baris di atas, ganti teks + link-nya aja. Di repo ini, semua tombol utama udah gue arahin ke **https://instagram.com/abangakuntiktik**.
