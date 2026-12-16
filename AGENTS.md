# AGENTS.md

Panduan singkat untuk agen yang bekerja di repo ini.

## Stack

- Vite 8 + React 19 + Tailwind CSS 4 (plugin `@tailwindcss/vite`), JSX murni, ESM (`"type": "module"`). PWA lewat `vite-plugin-pwa`.
- Tanpa TypeScript. Test: Vitest 5 + Testing Library (jsdom). Lint: ESLint 10 (flat config). Format: Prettier 3.
- Observability: Grafana Faro (`src/faro.js`) hanya aktif saat build produksi dan `VITE_FARO_URL` terisi.

## Perintah

- `npm install` - pasang dependensi
- `npm run dev` - dev server di http://localhost:5173
- `npm run build` - build produksi ke `dist/`
- `npm run preview` - pratinjau hasil build
- `npm run holidays` - ambil hari libur dari API (butuh `API_CO_ID_KEY` di `.env`)
- `npm test` / `npm run test:watch` - jalankan test sekali / mode watch
- `npm test -- src/utils/roster.test.js` - jalankan satu file test
- `npm run lint` / `npm run format` - ESLint / Prettier

Urutan verifikasi: `npm run lint` -> `npm test` -> `npm run build`.

## Status WFO/WFH

Aturan produk yang harus dipakai konsisten:

- `office` = WFO.
- `pagi` = WFO pada Senin-Jumat, WFH pada Sabtu-Minggu.
- `tengah` = WFO.
- `siang` dan `malam` = WFH.
- `libur` = tanpa status WFO/WFH.

Implementasi:

- Turunkan status dari `type` + `day`; jangan simpan field baru di roster atau localStorage.
- Akhir pekan adalah `Sabtu` dan `Minggu`; jangan menganggap hari libur nasional sebagai akhir pekan.
- Letakkan helper turunan di `src/utils/roster.js` agar kalender, tabel, dan detail memakai sumber yang sama.
- Tampilkan status di `DayCard.jsx`, `TableRow.jsx`, dan `DetailModal.jsx`; jangan ubah field wajib upload.
- Tambahkan test helper di `src/utils/roster.test.js`, termasuk `pagi` hari kerja vs akhir pekan.

## Sumber kebenaran

- `package.json`, `vite.config.js`, `src/index.css`, `eslint.config.js`, dan `vitest.config.js` adalah sumber kebenaran.
- `docs/specs/` (Bahasa Indonesia) dan `docs/plans/` (sebagian besar Bahasa Inggris) hanya riwayat desain dan sebagian basi: plan menyebut React 18, Tailwind 3, `tailwind.config.js`, dan `postcss.config.js` yang sudah tidak ada. Jangan ikuti docs bila bertentangan dengan kode.

## Arsitektur

- SPA satu halaman. `src/App.jsx` pemilik state filter, view (calendar/table), bulan aktif, modal detail, dan form shift.
- `src/hooks/useRoster.js`, `src/hooks/useTheme.js`, dan `src/hooks/useShiftReminder.js` menyimpan ke localStorage: kunci `jadwal_roster`, `jadwal_theme`, dan `jadwal_notified`.
- `src/utils/date.js` (format dan bulan), `src/utils/holidays.js` (libur, statistik, long weekend), `src/utils/roster.js` (buat/urutkan/cari item, jam kerja), `src/utils/export.js` (JSON/CSV/ICS), `src/utils/parseFile.js` (upload), `src/utils/storage.js` (localStorage aman), `src/utils/a11y.js` (focus trap).
- Data bawaan: `src/assets/defaultRoster.json`. `src/assets/holidays.json` dihasilkan `npm run holidays`. Reset lewat tautan "Gunakan jadwal bawaan" atau hapus kunci localStorage.
- Navigasi bulan: `monthData` difilter dari `fullDate`; view menerima `monthData`, bukan seluruh roster. Modal menyimpan objek item, bukan indeks.
- Entry: `index.html` -> `src/main.jsx` -> `src/App.jsx`. `src/main.jsx` memasang `FaroErrorBoundary` bila Faro aktif.
- Test diletakkan di samping modul: `src/**/*.test.js` atau `*.test.jsx`.

## Jebakan

- Tailwind hanya mendeteksi string kelas statis. Map `SHIFT_CLASS` terduplikasi di `src/components/DayCard.jsx`, `TableRow.jsx`, dan `DetailModal.jsx`; token warna ada di blok `@theme` `src/index.css`. Menambah tipe shift berarti mengubah `src/utils/constants.js`, ketiga map itu, `SHIFT_DESCRIPTIONS` di `src/App.jsx`, `@theme`, dan override dark mode.
- Dark mode: override variabel warna Tailwind (`--color-*`) dan beberapa selektor bertarget di `src/index.css` (tanpa `!important`), dipasang lewat atribut `data-theme` pada `<html>` oleh `useTheme`. Jangan meng-override token yang dipakai untuk teks dan latar sekaligus (mis. `--color-white`, `--color-slate-900`).
- Upload menimpa seluruh roster setelah konfirmasi. Hanya `.json` dan `.csv`; PDF ditolak di `src/utils/parseFile.js` walau hint UI menyebut PDF. Field wajib roster: `date, fullDate, day, shortDay, week, type, label, time, partner`.
- `otherMonth` opsional dan dipakai untuk menandai hari transisi bulan. Jangan menyimpan `isToday`; `useRoster` membuangnya saat load dan save.
- Tanggal "hari ini" dihitung dari kunci `"D Mmm"` plus ISO `fullDate` (`src/utils/date.js`, `useToday`), disegarkan tiap menit dan saat `visibilitychange`.
- Kalender memakai grid datar: offset awal dihitung dari hari item pertama dan hanya berlaku di `lg`. Kirim data yang sudah terurut (`sortRoster`).
- Parser CSV memakai `parseCsv` (mendukung tanda kutip) dan mengembalikan semua nilai sebagai string (mis. `week` jadi `"1"`).
- Endpoint `/holidays/indonesia/stats` (dan `years`, `types`, `next`, `upcoming`, `calendar`) mengembalikan `400 Invalid holiday ID` pada deployment api.co.id saat ini karena route `/{id}` menangkap path satu segmen. Statistik libur dan long weekend dihitung lokal di `src/utils/holidays.js`.
- PWA: service worker hanya aktif di build produksi (`vite preview`/deploy), tidak di `npm run dev`. Ikon di `public/icons/`; registrasi di `src/main.jsx` lewat `virtual:pwa-register`.
- Pengingat shift (`useShiftReminder`) hanya berjalan saat aplikasi terbuka dan memakai Notification API; latar belakang butuh push server.
- Faro tidak mengirim data di `npm run dev`. Isi `VITE_FARO_URL` dan `VITE_FARO_APP_NAME` di `.env` untuk build produksi; jangan commit `.env`.

## Konvensi

- Semua copy untuk pengguna berbahasa Indonesia; pertahankan.
- Pesan commit: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- Branch utama: `main`.

## Verifikasi

- Setelah perubahan: `npm run lint`, `npm test`, `npm run build`, lalu cek manual di browser (dev server atau preview).
- CI `.github/workflows/ci.yml` menjalankan `npm ci`, lint, test, dan build pada Node 22.
- Artefak yang diabaikan git: `node_modules/`, `dist/`, `.opencode/`, `.playwright-mcp/`, `.env*` (kecuali `.env.example`).
- Tidak ada `opencode.json` di root; `.opencode/` hanya tooling lokal.

## Deploy

- Produksi: <https://jadwal-shift.pages.dev/> (Cloudflare Pages, project `jadwal-shift`).
- Deploy manual: `npm run build` lalu `npm run deploy` (`wrangler pages deploy`). Login sekali dengan `npx wrangler login`.
- `wrangler.toml` menetapkan `name = "jadwal-shift"` dan `pages_build_output_dir = "./dist"`.
- Build otomatis Cloudflare Pages: build command `npm run holidays && npm run build`, output `dist`, secret `API_CO_ID_KEY`.
- `.env` berisi `API_CO_ID_KEY`; jangan pernah di-commit (sudah diabaikan git).
- Header keamanan (CSP, nosniff, Referrer-Policy, Permissions-Policy) ada di `public/_headers`; CSP masih mengizinkan `'unsafe-inline'` untuk script (tema awal) dan style.
