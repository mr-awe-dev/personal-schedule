# Jadwal Shift Supriandi

Aplikasi jadwal shift kerja pribadi: kalender dan tabel harian, filter per jenis shift, hari libur Indonesia, mode terang/gelap, dan penyimpanan di browser. Bisa dipasang sebagai PWA.

## Fitur

- Tampilan kalender dan tabel, navigasi bulan.
- Filter per jenis shift (Office, Pagi, Tengah, Siang, Malam, Libur).
- Tambah, ubah, dan hapus shift langsung dari UI.
- Upload jadwal dari file `.json` atau `.csv` (menimpa data setelah konfirmasi).
- Badge libur nasional dan cuti bersama.
- Ringkasan statistik bulanan, total jam kerja, dan libur panjang.
- Tema terang/gelap (mengikuti preferensi sistem bila belum dipilih), data tersimpan di `localStorage`.
- Installable dan offline (PWA).

## Stack

Vite 8, React 19, Tailwind CSS 4. Test: Vitest + Testing Library. Lint: ESLint. Format: Prettier.

## Mulai

```bash
npm install
npm run dev
```

Buka http://localhost:5173.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Pratinjau hasil build |
| `npm test` | Jalankan test sekali |
| `npm run test:watch` | Test mode watch |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm run holidays` | Ambil ulang data hari libur |

## Hari libur

`src/assets/holidays.json` dihasilkan oleh `npm run holidays`, yang memanggil API api.co.id. Siapkan `API_CO_ID_KEY` di `.env`:

```
API_CO_ID_KEY=isi-key-anda
```

Jangan commit `.env`. File itu sudah diabaikan git.

## Deploy

Produksi: <https://jadwal-shift.pages.dev/> (Cloudflare Pages, project `jadwal-shift`).

Deploy manual:

```
npm run build
npm run deploy
```

`npm run deploy` menjalankan `wrangler pages deploy`. Login sekali dengan `npx wrangler login`.

Build otomatis di Cloudflare Pages:

- Build command: `npm run holidays && npm run build`
- Build output directory: `dist`
- Environment variable: `API_CO_ID_KEY` (secret)

`npm run holidays` butuh `API_CO_ID_KEY`. Tanpa key, pakai `npm run build` dan `src/assets/holidays.json` yang sudah ada.

## Struktur

```
src/
  App.jsx            state utama (filter, view, bulan, modal, form)
  components/        tampilan kalender, tabel, modal, toolbar
  hooks/             useRoster, useTheme (localStorage)
  utils/             tanggal, hari libur, roster, parser upload
  assets/            roster bawaan dan data hari libur
scripts/             pengambil data hari libur
```

## Branch dan commit

Branch utama `main`. Pesan commit memakai Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
