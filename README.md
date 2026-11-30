# Gwaje 과제: Dashboard Tugas Kuliah (TypeScript + Vite)

Tugas Pertemuan 6: Git, npm, TypeScript, dan Vite.

## Menjalankan

    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev

## Script npm

- `npm run dev`: server pengembangan (Vite)
- `npm run typecheck`: cek tipe TypeScript tanpa menghasilkan file
- `npm run build`: cek tipe (tsc) lalu bundle produksi ke folder `dist`
- `npm run preview`: coba hasil build secara lokal

## Environment variables

Lihat `.env.example`. File `.env` tidak diunggah ke GitHub (ada di `.gitignore`).
Saat deploy, isi variabel yang sama di pengaturan Environment Variables Vercel/Netlify.

## Fitur aplikasi

Tambah, edit, hapus, dan tandai selesai pada tugas kuliah. Status tampil sebagai Belum Selesai atau Selesai,
ada tampilan mingguan, daftar, terlambat, dan selesai. Menu "Tentang proyek" berisi penjelasan Git, npm,
TypeScript, Vite, environment variables, serta peran compiler, transpiler, dan bundler.

## Git

Langkah lengkap untuk commit, branch, merge, conflict, dan Pull Request ada di `PANDUAN-GIT.md`.

## Deploy ke website pribadi

    npm run build

Unggah isi folder `dist` ke website pribadi (karena `base: './'`, boleh di sub-folder), lalu tautkan dari website.

## Identitas & Tautan

- **Mahasiswa:** Erlita Amelia (1247050088)
- **Mata Kuliah:** Pengembangan Aplikasi Web — Tugas Pertemuan 6
- **Repository GitHub:** https://github.com/pawlchief/gwaje-dashboard
