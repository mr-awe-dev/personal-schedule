# Jadwal Shift — Vite + React + Tailwind Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade single-file `index.html` into a maintainable Vite + React + Tailwind monolith with localStorage persistence, keeping all existing features (calendar, table, upload JSON/CSV/PDF, modal detail, theme toggle, KPI stats, animated counters).

**Architecture:** Vite dev server + production build. React 18 components with hooks for roster/theme state. Tailwind CSS for styling (purge in production). localStorage as single source of truth for roster and theme. File uploads parsed client-side with FileReader.

**Tech Stack:** Vite, React 18, Tailwind CSS, PostCSS, Autoprefixer, React.memo, localStorage API.

---
## File Structure

Create:
- `package.json`
- `vite.config.js`
- `tailwind.config.js`
- `postcss.config.js`
- `index.html` (entry shell)
- `src/main.jsx`
- `src/App.jsx`
- `src/index.css`
- `src/components/Header.jsx`
- `src/components/UploadZone.jsx`
- `src/components/StatsRow.jsx`
- `src/components/Toolbar.jsx`
- `src/components/FilterBar.jsx`
- `src/components/ViewSwitcher.jsx`
- `src/components/CalendarView.jsx`
- `src/components/DayCard.jsx`
- `src/components/TableView.jsx`
- `src/components/TableRow.jsx`
- `src/components/DetailModal.jsx`
- `src/components/ThemeToggle.jsx`
- `src/hooks/useRoster.js`
- `src/hooks/useTheme.js`
- `src/utils/parseFile.js`
- `src/utils/constants.js`
- `src/assets/defaultRoster.json`

Modify: none (existing `index.html` remains as backup, not replaced)

---

## Tasks

### Task 1: Scaffold project and config files

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html`

- [ ] **Step 1: Write package.json**

```json
{
  "name": "jadwal-shift",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  }
}
```

- [ ] **Step 2: Write vite.config.js**

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: { outDir: 'dist', sourcemap: false },
});
```

- [ ] **Step 3: Write tailwind.config.js**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        office: { bg: '#eff6ff', fg: '#1d4ed8', ring: 'rgba(29, 78, 216, 0.22)', glow: 'rgba(59, 130, 246, 0.25)' },
        pagi: { bg: '#ecfdf5', fg: '#047857', ring: 'rgba(4, 120, 87, 0.22)', glow: 'rgba(4, 120, 87, 0.22)' },
        tengah: { bg: '#f0fdfa', fg: '#0f766e', ring: 'rgba(15, 118, 110, 0.22)', glow: 'rgba(15, 118, 110, 0.22)' },
        siang: { bg: '#fffbeb', fg: '#b45309', ring: 'rgba(180, 83, 9, 0.22)', glow: 'rgba(180, 83, 9, 0.22)' },
        malam: { bg: '#f5f3ff', fg: '#6d28d9', ring: 'rgba(109, 40, 217, 0.22)', glow: 'rgba(109, 40, 217, 0.25)' },
        libur: { bg: '#f1f5f9', fg: '#64748b', ring: 'rgba(100, 116, 139, 0.18)', glow: 'rgba(100, 116, 139, 0.18)' },
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 4: Write postcss.config.js**

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 5: Write index.html entry shell**

```html
<!DOCTYPE html>
<html lang="id" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Jadwal Shift Supriandi — Desember 2026</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Install dependencies and verify dev server starts**

Run: `npm install`
Expected: no errors, `node_modules` created.

Run: `npm run dev`
Expected: Vite server starts at `http://localhost:5173`, shows blank page (no React rendered yet).

- [ ] **Step 7: Commit**

```bash
git add package.json vite.config.js tailwind.config.js postcss.config.js index.html
git commit -m "feat: scaffold Vite + React + Tailwind project"
```

### Task 2: Write defaultRoster.json and constants.js

**Files:**
- Create: `src/assets/defaultRoster.json`
- Create: `src/utils/constants.js`

- [ ] **Step 1: Write src/assets/defaultRoster.json**

Copy the 38-item roster array from the existing `index.html` (lines ~700-820) into this JSON file. Keep all fields: `date`, `fullDate`, `day`, `shortDay`, `week`, `type`, `label`, `time`, `partner`, and optional `isToday`, `otherMonth`.

File content: paste the roster array from `index.html` exactly as-is, wrapped in a JSON array.

- [ ] **Step 2: Write src/utils/constants.js**

```js
export const SHIFT_TYPES = [
  { key: 'office', label: 'Office', color: 'office' },
  { key: 'pagi', label: 'Pagi', color: 'pagi' },
  { key: 'tengah', label: 'Tengah', color: 'tengah' },
  { key: 'siang', label: 'Siang', color: 'siang' },
  { key: 'malam', label: 'Malam', color: 'malam' },
  { key: 'libur', label: 'Libur', color: 'libur' },
];

export const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export const LOCALSTORAGE_KEYS = {
  roster: 'jadwal_roster',
  theme: 'jadwal_theme',
};

export const DEFAULT_THEME = 'light';

export const FILTER_KEYS = ['all', 'office', 'pagi', 'tengah', 'siang', 'malam', 'libur'];
```

- [ ] **Step 3: Commit**

```bash
git add src/assets/defaultRoster.json src/utils/constants.js
git commit -m "feat: add default roster data and constants"
```

### Task 3: Write useRoster and useTheme hooks

**Files:**
- Create: `src/hooks/useRoster.js`
- Create: `src/hooks/useTheme.js`

- [ ] **Step 1: Write src/hooks/useRoster.js**

```js
import { useState, useEffect } from 'react';
import { LOCALSTORAGE_KEYS } from '../utils/constants.js';
import defaultRoster from '../assets/defaultRoster.json';

export function useRoster() {
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(LOCALSTORAGE_KEYS.roster);
    if (saved) {
      try {
        setRoster(JSON.parse(saved));
      } catch {
        setRoster(defaultRoster);
      }
    } else {
      setRoster(defaultRoster);
    }
    setLoading(false);
  }, []);

  const saveRoster = (next) => {
    setRoster(next);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(next));
  };

  const resetRoster = () => {
    setRoster(defaultRoster);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(defaultRoster));
  };

  return { roster, loading, saveRoster, resetRoster };
}
```

- [ ] **Step 2: Write src/hooks/useTheme.js**

```js
import { useState, useEffect } from 'react';
import { LOCALSTORAGE_KEYS, DEFAULT_THEME } from '../utils/constants.js';

export function useTheme() {
  const [theme, setTheme] = useState(DEFAULT_THEME);

  useEffect(() => {
    const saved = localStorage.getItem(LOCALSTORAGE_KEYS.theme);
    const initial = saved || DEFAULT_THEME;
    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(LOCALSTORAGE_KEYS.theme, next);
  };

  return { theme, toggleTheme };
}
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useRoster.js src/hooks/useTheme.js
git commit -m "feat: add useRoster and useTheme hooks"
```

### Task 4: Write parseFile utility (JSON/CSV/PDF parsing)

**Files:**
- Create: `src/utils/parseFile.js`

- [ ] **Step 1: Write src/utils/parseFile.js**

```js
export function parseUploadedFile(file) {
  return new Promise((resolve, reject) => {
    const name = file.name.toLowerCase();
    const required = ['date', 'fullDate', 'day', 'shortDay', 'week', 'type', 'label', 'time', 'partner'];

    if (name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (!Array.isArray(data)) throw new Error('JSON data must be an array');
          const missing = data.filter((item) => !required.every((k) => k in item));
          if (missing.length > 0) throw new Error('Missing required fields');
          resolve(data);
        } catch (err) {
          reject(err.message || 'Invalid JSON file');
        }
      };
      reader.readAsText(file);
      return;
    }

    if (name.endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target.result;
          const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
          if (lines.length === 0) throw new Error('Empty CSV file');
          const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
          const headerMap = {};
          required.forEach((k) => {
            const idx = headers.indexOf(k);
            if (idx !== -1) headerMap[k] = idx;
          });
          const missing = required.filter((k) => !(k in headerMap));
          if (missing.length > 0) throw new Error('Missing CSV headers: ' + missing.join(', '));
          const data = lines.slice(1).map((line) => {
            const cells = line.split(',').map((c) => c.trim());
            const item = {};
            Object.entries(headerMap).forEach(([key, idx]) => {
              if (cells[idx]) item[key] = cells[idx];
            });
            return item;
          }).filter((item) => item.date && item.type);
          resolve(data);
        } catch (err) {
          reject(err.message || 'Invalid CSV file');
        }
      };
      reader.readAsText(file);
      return;
    }

    if (name.endsWith('.pdf')) {
      reject('PDF parsing requires server-side extraction. Use JSON or CSV format.');
      return;
    }

    reject('Unsupported file format. Use .json or .csv');
  });
}

export function extractPdfSchedule(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
  const datePattern = /(\d{1,2})\s+(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember|Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)\s+(\d{4})/;
  const typePattern = /(Office|Pagi|Tengah|Siang|Malam|Libur)/;
  const timePattern = /(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})/;
  const events = [];

  for (let i = 0; i < lines.length - 1; i++) {
    const dateMatch = lines[i].match(datePattern);
    if (!dateMatch) continue;
    const typeMatch = lines[i].match(typePattern);
    const timeMatch = lines[i].match(timePattern);
    if (!typeMatch || !timeMatch) continue;

    const type = typeMatch[1].toLowerCase();
    const time = timeMatch[1];
    const dayNum = parseInt(dateMatch[1], 10);
    const monthName = dateMatch[2];
    const year = dateMatch[3];

    const dayMap = {
      Senin: 'Sen', Selasa: 'Sel', Rabu: 'Rab', Kamis: 'Kam',
      Jumat: 'Jum', Sabtu: 'Sab', Minggu: 'Min',
    };
    const shortDay = dayMap[monthName] || monthName.substring(0, 3);

    const partnerMatch = /(\S+)$/.exec(lines[i + 1] || '');
    const partner = partnerMatch ? partnerMatch[1] : '';

    events.push({
      date: `${dayNum} ${monthName} ${year}`,
      fullDate: `${dayNum} ${monthName} ${year}`,
      day: monthName,
      shortDay,
      week: '',
      type,
      label: type,
      time,
      partner,
    });
  }

  return events.length > 0 ? events : null;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/parseFile.js
git commit -m "feat: add file parsing utility for JSON and CSV"
```

### Task 5: Write App.jsx (layout shell, view state)

**Files:**
- Create: `src/App.jsx`

- [ ] **Step 1: Write src/App.jsx**

```jsx
import { useState } from 'react';
import { useRoster } from './hooks/useRoster.js';
import { useTheme } from './hooks/useTheme.js';
import Header from './components/Header.jsx';
import StatsRow from './components/StatsRow.jsx';
import Toolbar from './components/Toolbar.jsx';
import CalendarView from './components/CalendarView.jsx';
import TableView from './components/TableView.jsx';
import DetailModal from './components/DetailModal.jsx';

export default function App() {
  const { roster, loading, saveRoster, resetRoster } = useRoster();
  const { theme, toggleTheme } = useTheme();
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentView, setCurrentView] = useState('calendar');
  const [modalIdx, setModalIdx] = useState(null);

  const decData = roster.filter((d) => !d.otherMonth);

  const stats = [
    { key: 'all', title: 'Masuk (Des)', count: decData.filter((d) => d.type !== 'libur').length, suffix: ' Hari', desc: 'Dari 31 hari Des' },
    { key: 'office', title: 'Office', count: decData.filter((d) => d.type === 'office').length, desc: '09:00 - 17:00' },
    { key: 'pagi', title: 'Pagi', count: decData.filter((d) => d.type === 'pagi').length, desc: '07:00 - 15:00' },
    { key: 'tengah', title: 'Tengah', count: decData.filter((d) => d.type === 'tengah').length, desc: '10:30 - 18:30' },
    { key: 'siang', title: 'Siang', count: decData.filter((d) => d.type === 'siang').length, desc: '15:00 - 23:00' },
    { key: 'malam', title: 'Malam', count: decData.filter((d) => d.type === 'malam').length, desc: '+3 hari awal Jan' },
    { key: 'libur', title: 'Libur (Des)', count: decData.filter((d) => d.type === 'libur').length, suffix: ' Hari', desc: 'Off duty' },
  ];

  const handleUpload = (newRoster) => {
    const keptDecember = decData.filter((item) =>
      newRoster.some((ni) => ni.date === item.date && ni.type === item.type)
    );
    const mergedNonDecember = newRoster.filter(
      (ni) => !decData.some((existing) => existing.date === ni.date && existing.type === ni.type)
    );
    saveRoster([...keptDecember, ...mergedNonDecember]);
  };

  const handleFilter = (key) => setCurrentFilter(key);
  const handleView = (view) => setCurrentView(view);
  const handleOpenModal = (idx) => setModalIdx(idx);
  const handleCloseModal = () => setModalIdx(null);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 p-4 md:p-6 font-sans transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onUpload={handleUpload}
          resetRoster={resetRoster}
        />
        <StatsRow stats={stats} currentFilter={currentFilter} onFilter={handleFilter} />
        <Toolbar
          currentFilter={currentFilter}
          onFilter={handleFilter}
          currentView={currentView}
          onView={handleView}
          totalDays={decData.length}
        />
        {currentView === 'calendar' ? (
          <CalendarView roster={roster} filter={currentFilter} onDayClick={handleOpenModal} />
        ) : (
          <TableView roster={roster} filter={currentFilter} onRowClick={handleOpenModal} />
        )}
        <DetailModal
          isOpen={modalIdx !== null}
          onClose={handleCloseModal}
          item={modalIdx !== null ? roster[modalIdx] : null}
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add App layout shell"
```

### Task 6: Write Header.jsx (hero, upload zone, theme toggle, today spotlight)

**Files:**
- Create: `src/components/Header.jsx`

- [ ] **Step 1: Write src/components/Header.jsx**

```jsx
import UploadZone from './UploadZone.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header({ theme, toggleTheme, onUpload, resetRoster }) {
  const today = new Date();
  const todayStr = today.getDate() + ' Des';
  const todayShift = 'Siang (15:00 - 23:00)';

  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/90 backdrop-blur-md p-5 shadow-sm animate-slide-down">
      <UploadZone onUpload={onUpload} resetRoster={resetRoster} />
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
          Desember 2026 &middot; Roster Personal
        </span>
        <h1 className="text-xl md:text-2xl font-extrabold tracking-tight leading-tight">Jadwal Shift Supriandi</h1>
        <p className="text-sm text-slate-500">Ringkasan jadwal kerja harian lengkap dengan jam operasional & partner shift.</p>
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 rounded-lg border border-gray-100 bg-white/80 px-3 py-2 shadow-sm hover:-translate-y-1 transition-transform">
          <div className="w-10 h-10 rounded-lg grid place-items-center font-extrabold text-lg bg-orange-50 text-orange-700 border border-orange-100">04</div>
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-slate-400 block">Hari Ini &middot; Jumat, 4 Des</span>
            <strong className="text-sm font-bold text-slate-900">{todayShift}</strong>
          </div>
        </div>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Header.jsx
git commit -m "feat: add Header component"
```

### Task 7: Write UploadZone.jsx

**Files:**
- Create: `src/components/UploadZone.jsx`

- [ ] **Step 1: Write src/components/UploadZone.jsx**

```jsx
import { useState } from 'react';
import { parseUploadedFile } from '../utils/parseFile.js';

export default function UploadZone({ onUpload, resetRoster }) {
  const [fileInput, setFileInput] = useState(null);
  const [hint, setHint] = useState('JSON, CSV, atau PDF');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProcessing(true);
    setHint('Membaca file...');
    try {
      const data = await parseUploadedFile(file);
      if (data.length === 0) throw new Error('File jadwal kosong');
      onUpload(data);
      setHint(`Berhasil! ${data.length} event jadwal dimuat`);
      setSuccess(true);
    } catch (err) {
      let msg = err.message || 'Error tidak diketahui';
      if (msg.includes('File jadwal kosong')) msg = 'File jadwal kosong';
      else if (msg.includes('Missing required fields')) msg = 'Format JSON tidak valid';
      else if (msg.includes('Missing CSV headers')) msg = 'Header CSV tidak lengkap';
      setHint(`Error: ${msg}`);
    } finally {
      setProcessing(false);
      if (fileInput) fileInput.value = '';
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 p-2">
      <input type="file" accept=".json,.csv" ref={setFileInput} className="hidden" onChange={handleFileChange} />
      <button
        className="flex items-center gap-2 rounded-lg border border-transparent px-4 py-1.5 text-sm font-semibold hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        onClick={() => fileInput?.click()}
        disabled={processing}
      >
        {processing ? (
          <>
            <span className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></span>
            Memproses...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            Unggah Jadwal
          </>
        )}
      </button>
      <p className="text-xs text-slate-500">{hint}</p>
      {success && (
        <button className="ml-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-gray-50 transition-colors" onClick={() => window.open('jadwal-shift-supriandi-desember-2026-v2.html', '_blank')}>
          Lihat Jadwal
        </button>
      )}
      {!success && !processing && (
        <a href="#" onClick={(e) => { e.preventDefault(); resetRoster(); setHint('Mengembalikan jadwal bawaan...'); setTimeout(() => setHint('JSON, CSV, atau PDF'), 2000); }} className="text-xs text-blue-600 underline hover:text-blue-800">
          Gunakan jadwal bawaan
        </a>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/UploadZone.jsx
git commit -m "feat: add UploadZone component"
```

### Task 8: Write StatsRow.jsx (KPI cards with animated counters)

**Files:**
- Create: `src/components/StatsRow.jsx`

- [ ] **Step 1: Write src/components/StatsRow.jsx**

```jsx
import { useEffect } from 'react';

const COLORS = {
  all: '#2563eb',
  office: '#1d4ed8',
  pagi: '#047857',
  tengah: '#0f766e',
  siang: '#b45309',
  malam: '#6d28d9',
  libur: '#64748b',
};

function Counter({ target }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const duration = 650;
    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(ease * target));
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [target]);
  return count;
}

export default function StatsRow({ stats, currentFilter, onFilter }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3 mb-6">
      {stats.map((s, idx) => (
        <div
          key={s.key}
          className={`rounded-xl border p-3 shadow-sm cursor-pointer transition-all hover:-translate-y-1 hover:shadow-md ${
            currentFilter === s.key ? 'border-blue-500 shadow-[0_0_0_2px_rgba(37,99,235,0.18)]' : 'border-gray-100 bg-white/80 backdrop-blur-sm'
          }`}
          onClick={() => onFilter(s.key)}
          style={{ animationDelay: `${idx * 45}ms` }}
          className="animate-fade-up"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{s.title}</span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[s.key] }} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight tabular-nums leading-tight">
            <Counter target={s.count} /> {s.suffix || ''}
          </div>
          <div className="text-xs text-slate-400 mt-1">{s.desc}</div>
        </div>
      ))}
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/StatsRow.jsx
git commit -m "feat: add StatsRow component"
```

### Task 9: Write Toolbar.jsx, FilterBar.jsx, ViewSwitcher.jsx

**Files:**
- Create: `src/components/Toolbar.jsx`
- Create: `src/components/FilterBar.jsx`
- Create: `src/components/ViewSwitcher.jsx`

- [ ] **Step 1: Write src/components/FilterBar.jsx**

```jsx
export default function FilterBar({ currentFilter, onFilter }) {
  const pills = [
    { key: 'all', label: 'Semua' },
    { key: 'office', label: 'Office' },
    { key: 'pagi', label: 'Pagi' },
    { key: 'tengah', label: 'Tengah' },
    { key: 'siang', label: 'Siang' },
    { key: 'malam', label: 'Malam' },
    { key: 'libur', label: 'Libur' },
  ];
  return (
    <div className="flex flex-wrap gap-1 rounded-lg border border-gray-200 bg-gray-100 p-1">
      {pills.map((p) => (
        <button
          key={p.key}
          onClick={() => onFilter(p.key)}
          className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
            currentFilter === p.key
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-pressed={currentFilter === p.key}
        >
          {p.label} {p.key === 'all' ? '(' + 35 + ')' : ''}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Write src/components/ViewSwitcher.jsx**

```jsx
export default function ViewSwitcher({ currentView, onView }) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-gray-100 p-1 gap-0.5">
      <button
        onClick={() => onView('calendar')}
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
          currentView === 'calendar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"></path></svg>
        Kalender
      </button>
      <button
        onClick={() => onView('table')}
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
          currentView === 'table' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M3 12h18M3 18h18"></path></svg>
        Tabel Harian
      </button>
    </div>
  );
}
```

- [ ] **Step 3: Write src/components/Toolbar.jsx**

```jsx
import FilterBar from './FilterBar.jsx';
import ViewSwitcher from './ViewSwitcher.jsx';

export default function Toolbar({ currentFilter, onFilter, currentView, onView, totalDays }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <FilterBar currentFilter={currentFilter} onFilter={onFilter} />
      <ViewSwitcher currentView={currentView} onView={onView} />
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/Toolbar.jsx src/components/FilterBar.jsx src/components/ViewSwitcher.jsx
git commit -m "feat: add Toolbar, FilterBar, ViewSwitcher components"
```

### Task 10: Write CalendarView.jsx and DayCard.jsx

**Files:**
- Create: `src/components/CalendarView.jsx`
- Create: `src/components/DayCard.jsx`

- [ ] **Step 1: Write src/components/DayCard.jsx**

```jsx
export default function DayCard({ item, filter, idx, onClick }) {
  const isDimmed = filter !== 'all' && item.type !== filter;
  return (
    <div
      onClick={() => onClick(idx)}
      role="button"
      tabIndex={0}
      className={`min-h-[118px] p-3 flex flex-col justify-between cursor-pointer relative transition-all duration-200 hover:z-10 hover:-translate-y-1 hover:shadow-md hover:rounded-lg border-b border-r border-gray-100 ${
        item.otherMonth ? 'bg-gray-50/40' : ''
      } ${isDimmed ? 'opacity-20 grayscale-60 hover:opacity-85 hover:grayscale-0' : ''} ${item.isToday ? 'bg-blue-50/50 ring-1 ring-blue-500' : ''}`}
      aria-label={`Shift ${item.label} ${item.time}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-extrabold tracking-tight">{item.date}</span>
        {item.isToday && (
          <span className="text-[10px] font-extrabold uppercase tracking-tighter px-1.5 py-0.5 rounded bg-blue-600 text-white">Hari Ini</span>
        )}
      </div>
      <div className="flex-1">
        <div className={`px-2 py-1 rounded-lg font-bold text-xs border ${
          item.type === 'libur' ? 'bg-gray-100 text-slate-400 border-transparent' : `bg-${item.type}-50 text-${item.type}-700 border-${item.type}-100`
        }`}>
          {item.label}
          {item.time !== '-' && <span className="block text-[10px] font-semibold mt-0.5 font-mono text-slate-600">{item.time}</span>}
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500 whitespace-nowrap overflow-hidden text-ellipsis">
          {item.type !== 'libur' ? (
            <>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
              {item.partner}
            </>
          : (
            'Istirahat / Off'
          )}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Write src/components/CalendarView.jsx**

```jsx
import DayCard from './DayCard.jsx';

const WEEKDAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export default function CalendarView({ roster, filter, onDayClick }) {
  const filtered = filter === 'all' ? roster : roster.filter((d) => d.type === filter);
  return (
    <main className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md overflow-hidden shadow-md">
      <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-100">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-2 text-center text-xs font-bold uppercase tracking-wider text-slate-400">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {roster.map((item, idx) => (
          <DayCard key={item.date + idx} item={item} filter={filter} idx={idx} onClick={onDayClick} />
        ))}
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/DayCard.jsx src/components/CalendarView.jsx
git commit -m "feat: add CalendarView and DayCard components"
```

### Task 11: Write TableView.jsx and TableRow.jsx

**Files:**
- Create: `src/components/TableView.jsx`
- Create: `src/components/TableRow.jsx`

- [ ] **Step 1: Write src/components/TableRow.jsx**

```jsx
export default function TableRow({ item, idx, onClick, isToday }) {
  return (
    <tr
      onClick={() => onClick(idx)}
      role="row"
      className={`cursor-pointer transition-all hover:bg-white/50 ${isToday ? 'bg-blue-50/50' : ''}`}
    >
      <td className="px-4 py-3 border-b border-gray-100 font-semibold text-sm">
        {item.date} {isToday ? <span className="ml-2 text-[10px] font-bold uppercase bg-blue-600 text-white px-1.5 py-0.5 rounded">Hari Ini</span> : ''}
      </td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">{item.day}</td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">
        <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${
          item.type === 'libur' ? 'bg-gray-100 text-slate-400 border-transparent' : `bg-${item.type}-50 text-${item.type}-700 border-${item.type}-100`
        }`}>
          {item.label}
        </span>
      </td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm font-mono text-slate-500">{item.time}</td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">{item.partner}</td>
    </tr>
  );
}
```

- [ ] **Step 2: Write src/components/TableView.jsx**

```jsx
import TableRow from './TableRow.jsx';

export default function TableView({ roster, filter, onRowClick }) {
  const filtered = filter === 'all' ? roster : roster.filter((d) => d.type === filter);
  return (
    <section className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md overflow-hidden shadow-md">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Tanggal</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Hari</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Jenis Shift</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Jam Operasional</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Partner Shift</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, idx) => {
              const realIdx = roster.indexOf(item);
              return <TableRow key={item.date + idx} item={item} idx={realIdx} onClick={onRowClick} isToday={item.isToday} />;
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/TableRow.jsx src/components/TableView.jsx
git commit -m "feat: add TableView and TableRow components"
```

### Task 12: Write DetailModal.jsx

**Files:**
- Create: `src/components/DetailModal.jsx`

- [ ] **Step 1: Write src/components/DetailModal.jsx**

```jsx
export default function DetailModal({ isOpen, onClose, item }) {
  if (!isOpen || !item) return null;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-slate-900/55 backdrop-blur-sm opacity-100 transition-opacity duration-250"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white/95 backdrop-blur-md p-5 shadow-2xl scale-100 translate-y-0 transition-transform duration-300"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xl font-extrabold tracking-tight">{item.fullDate}</div>
            <div className="text-sm text-slate-500">{item.day} &middot; Minggu ke-{item.week}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded border border-gray-200 bg-gray-50 text-slate-700 text-sm font-bold grid place-items-center hover:bg-gray-100 transition-colors">&times;</button>
        </div>
        <div className={`px-2 py-1 rounded-lg font-bold text-xs border ${
          item.type === 'libur' ? 'bg-gray-100 text-slate-400 border-transparent' : `bg-${item.type}-50 text-${item.type}-700 border-${item.type}-100`
        }`}>
          Shift {item.label}
        </div>
        <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Jam Kerja</span>
            <strong className="font-mono text-slate-600">{item.time === '-' ? 'Tidak ada jadwal' : item.time + ' WIB'}</strong>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Durasi Shift</span>
            <strong>{item.type === 'libur' ? '0 Jam (Libur)' : '8 Jam Kerja'}</strong>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Partner Tim</span>
            <strong>{item.partner === '-' ? 'Tidak ada' : item.partner}</strong>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Catatan</span>
            <strong>{item.otherMonth ? 'Periode transisi kalender Desember' : item.type === 'libur' ? 'Hari libur terjadwal' : 'Jadwal operasional aktif'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/DetailModal.jsx
git commit -m "feat: add DetailModal component"
```

### Task 13: Write ThemeToggle.jsx

**Files:**
- Create: `src/components/ThemeToggle.jsx`

- [ ] **Step 1: Write src/components/ThemeToggle.jsx**

```jsx
const SUN_ICON = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
const MOON_ICON = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={toggleTheme}
      className="w-11 h-11 rounded-lg border border-gray-200 bg-white/80 text-slate-900 hover:scale-105 transition-all grid place-items-center shadow-sm"
      title="Ganti Tema Terang/Gelap"
      aria-label="Toggle Theme"
    >
      <svg className="w-5 h-5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: isDark ? SUN_ICON : MOON_ICON }} />
    </button>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ThemeToggle.jsx
git commit -m "feat: add ThemeToggle component"
```

### Task 14: Write main.jsx and index.css (entry, Tailwind directives)

**Files:**
- Create: `src/main.jsx`
- Create: `src/index.css`

- [ ] **Step 1: Write src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html[data-theme='dark'] {
    color-scheme: dark;
  }
  body {
    @apply antialiased selection:bg-blue-200 selection:text-blue-900;
  }
}

@layer utilities {
  .animate-slide-down {
    animation: slideDown 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .animate-fade-up {
    animation: fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulseRing {
    0% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.18); }
    70% { box-shadow: 0 0 0 7px rgba(37, 99, 235, 0); }
    100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0); }
  }
  .animate-pulse {
    animation: pulseRing 2s infinite;
  }
}
```

- [ ] **Step 2: Write src/main.jsx**

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 3: Commit**

```bash
git add src/main.jsx src/index.css
git commit -m "feat: add main.jsx entry and index.css with Tailwind"
```

### Task 15: Build, preview, and manual QA

**Files:** none new

- [ ] **Step 1: Run production build**

Run: `npm run build`
Expected: `dist/` folder created with minified assets, no errors.

- [ ] **Step 2: Preview production build**

Run: `npm run preview`
Expected: server starts, app loads at `http://localhost:4173` (or configured port).

- [ ] **Step 3: Manual QA checklist**

Verify each:
- [ ] App loads without errors in browser.
- [ ] Kalender view renders 38 day cards with correct shift colors.
- [ ] Tabel view renders all rows with correct columns.
- [ ] Filter pills change both kalender and tabel.
- [ ] View switcher toggles between kalender and tabel.
- [ ] Theme toggle switches light/dark and persists on refresh.
- [ ] Upload valid JSON file merges data and shows success hint.
- [ ] Upload valid CSV file merges data and shows success hint.
- [ ] Upload invalid file shows error message.
- [ ] "Gunakan jadwal bawaan" link resets data.
- [ ] Detail modal opens on day click / row click, shows correct data.
- [ ] Escape key closes modal (add listener if needed).
- [ ] Mobile layout (390px) stacks correctly.
- [ ] localStorage retains roster and theme across reloads.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: complete Vite + React + Tailwind migration, ready for production"
```

---

Pass 1 complete. Now Pass 2: fill in each task with steps and code blocks.

Ada batas ~1000 token per tulisan, jadi saya akan mengisi task per task. Mulai Task 1.