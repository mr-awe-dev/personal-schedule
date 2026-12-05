# AGENTS.md

Panduan singkat untuk agen yang bekerja di repo ini.

## Stack

- Vite 8 + React 19 + Tailwind CSS 4 (plugin `@tailwindcss/vite`), JSX murni, ESM (`"type": "module"`).
- Tanpa TypeScript, tanpa test runner, tanpa linter, tanpa formatter.

## Perintah

- `npm install` - pasang dependensi
- `npm run dev` - dev server di http://localhost:5173
- `npm run build` - build produksi ke `dist/`
- `npm run preview` - pratinjau hasil build
- `npm run holidays` - ambil hari libur dari API (butuh `API_CO_ID_KEY` di `.env`)

Tidak ada script test/lint/typecheck. Jangan mengarang perintahnya.

## Sumber kebenaran

- `package.json`, `vite.config.js`, dan `src/index.css` adalah sumber kebenaran.
- `docs/specs/` (Bahasa Indonesia) dan `docs/plans/` (sebagian besar Bahasa Inggris) hanya riwayat desain dan sebagian basi: plan menyebut React 18, Tailwind 3, `tailwind.config.js`, dan `postcss.config.js` yang sudah tidak ada. Jangan ikuti docs bila bertentangan dengan kode.

## Arsitektur

- SPA satu halaman. `src/App.jsx` pemilik state filter, view (calendar/table), dan modal.
- `src/hooks/useRoster.js` dan `src/hooks/useTheme.js` menyimpan ke localStorage: kunci `jadwal_roster` dan `jadwal_theme`.
- Data bawaan: `src/assets/defaultRoster.json`. Reset lewat tautan "Gunakan jadwal bawaan" atau hapus kunci localStorage.
- `src/assets/holidays.json` dihasilkan `npm run holidays` dari API api.co.id; `src/utils/holidays.js` mencocokkan `fullDate` roster ke tanggal ISO.
- Entry: `index.html` -> `src/main.jsx` -> `src/App.jsx`.
- Bulan terkunci di Desember 2026: label statistik di `src/App.jsx` ("Masuk (Des)", "Dari 31 hari Des") dan badge bulan di `src/components/Header.jsx` perlu diubah bila roster pindah bulan.

## Jebakan

- Tailwind hanya mendeteksi string kelas statis. Map `SHIFT_CLASS` terduplikasi di `src/components/DayCard.jsx`, `TableRow.jsx`, dan `DetailModal.jsx`; token warna ada di blok `@theme` `src/index.css`. Menambah tipe shift berarti mengubah `src/utils/constants.js`, ketiga map itu, `@theme`, dan override dark mode.
- Dark mode manual: override `[data-theme='dark'] ... !important` di `src/index.css`, dipasang lewat atribut `data-theme` pada `<html>` oleh `useTheme`.
- Upload hanya menerima `.json` dan `.csv`. PDF ditolak di `src/utils/parseFile.js` walau hint UI menyebut PDF. Field wajib roster: `date, fullDate, day, shortDay, week, type, label, time, partner`. Field opsional: `otherMonth` (dikecualikan dari statistik Desember) dan `isToday` (jangan dipakai; dibersihkan oleh `useRoster`).
- Tanggal "hari ini" dihitung saat mount dari kunci `"D Mmm"` (`src/utils/date.js`), bukan disimpan di data. Jangan menaruh `isToday` di roster. Tidak ada refresh tengah malam, dan tahun tidak dibandingkan.

## Konvensi

- Semua copy untuk pengguna berbahasa Indonesia; pertahankan.
- Pesan commit: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- Branch utama: `main`.

## Verifikasi

- Tanpa test otomatis. Setelah perubahan: `npm run build`, lalu cek manual di browser (dev server atau preview).
- Artefak yang diabaikan git: `node_modules/`, `dist/`, `.opencode/`, `.playwright-mcp/`.

## Deploy

- Cloudflare Pages: build command `npm run holidays && npm run build`, output `dist`, secret `API_CO_ID_KEY`.
- `.env` berisi `API_CO_ID_KEY`; jangan pernah di-commit (sudah diabaikan git).
