# Needly — Portofolio Studi Kasus UI/UX (Kelompok 3 · 3B TRPL)

Folder ini tersusun rapi agar langsung siap dibuka di **VS Code** (dengan ekstensi Live Server atau langsung buka `index.html`) dan siap di-deploy ke **Vercel App** tanpa perlu proses build tambahan.

## Struktur Folder

```text
254311035_portofolio-needly-final/
├── index.html          # Halaman utama portofolio (7 fase Design Thinking)
├── vercel.json         # Konfigurasi deploy Vercel untuk situs statis
├── README.md           # Panduan penggunaan & deploy
├── css/
│   └── style.css       # Styling palet Needly, kontras antarseksi, skala 110%
├── js/
│   └── script.js       # ScrollSpy navigasi pin, tab Persona/Flow, Galeri & Lightbox
└── assets/
    ├── Logo.png        # Logo pin Needly
    ├── Needly.png      # Wordmark Needly
    └── screens/        # 39 layar prototipe asli Needly
```

## Cara Membuka di VS Code

1. Buka **VS Code** → **File → Open Folder…** → pilih folder `254311035_portofolio-needly-final`.
2. Klik kanan `index.html` → **Open with Live Server** (atau klik dua kali `index.html` di File Explorer).
3. Sebelum deploy, ganti tautan `https://www.figma.com/` di `index.html` (bagian Prototype, Embed Figma, dan Footer) dengan tautan Figma publik tim Anda.

## Cara Deploy ke Vercel

1. Push isi folder ini ke repositori GitHub Anda.
2. Masuk ke [vercel.com](https://vercel.com) → **Add New Project** → pilih repositori → klik **Deploy**.
3. Pastikan URL `.vercel.app` dan link Figma Prototype dapat diakses publik di mode Incognito sebelum dikumpulkan ke dosen.
