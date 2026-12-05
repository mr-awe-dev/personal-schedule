import { readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';

const API_BASE = 'https://use.api.co.id/holidays/indonesia/';
const ROSTER_PATH = 'src/assets/defaultRoster.json';
const OUTPUT_PATH = 'src/assets/holidays.json';

const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const apiKey = env.API_CO_ID_KEY;

if (!apiKey) {
  console.error('API_CO_ID_KEY tidak ditemukan. Set di .env atau environment build.');
  process.exit(1);
}

const roster = JSON.parse(await readFile(ROSTER_PATH, 'utf8'));
const years = [...new Set(
  roster
    .map((item) => Number(String(item.fullDate).match(/\d{4}/)?.[0]))
    .filter(Boolean)
)].sort();

const holidays = [];

for (const year of years) {
  const response = await fetch(`${API_BASE}?year=${year}`, {
    headers: { 'x-api-co-id': apiKey, Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Gagal mengambil hari libur ${year}: HTTP ${response.status}`);
  }

  const payload = await response.json();
  if (!payload.is_success) {
    throw new Error(`Respons hari libur ${year} tidak valid: ${payload.message || 'unknown error'}`);
  }

  const items = Array.isArray(payload.data) ? payload.data : [];
  for (const item of items) {
    if (item.is_observance || item.type === 'Observance') continue;
    holidays.push({
      date: item.date,
      name: item.name,
      type: item.type,
      isJointHoliday: Boolean(item.is_joint_holiday) || item.type === 'Joint Holiday',
    });
  }
}

holidays.sort((a, b) => a.date.localeCompare(b.date));

const output = {
  generatedAt: new Date().toISOString(),
  source: API_BASE,
  years,
  holidays,
};

await writeFile(OUTPUT_PATH, `${JSON.stringify(output, null, 2)}\n`);
console.log(`holidays.json: ${holidays.length} entri untuk ${years.join(', ')}`);
