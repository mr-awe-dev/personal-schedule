export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const MONTHS_LONG = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const WEEKDAYS_LONG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const WEEKDAYS_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function todayKey(date = new Date()) {
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

export function isToday(item, key, iso = todayIso()) {
  const itemIso = toIsoDate(item);
  return itemIso ? itemIso === iso : item.date === key;
}

export function parseFullDate(fullDate) {
  const match = String(fullDate).match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const [, day, monthName, year] = match;
  const month = MONTHS_LONG.indexOf(monthName);
  if (month === -1) return null;
  return { day: Number(day), month, year: Number(year) };
}

export function toIsoDate(item) {
  const parsed = parseFullDate(item.fullDate);
  if (!parsed) return null;
  return `${parsed.year}-${String(parsed.month + 1).padStart(2, '0')}-${String(parsed.day).padStart(2, '0')}`;
}

export function monthKeyFromFullDate(item) {
  const parsed = parseFullDate(item.fullDate);
  if (!parsed) return null;
  return `${parsed.year}-${String(parsed.month + 1).padStart(2, '0')}`;
}

export function monthKeyFromDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function todayIso(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function monthShort(monthKey) {
  const month = Number(monthKey.split('-')[1]);
  return MONTHS_SHORT[month - 1] ?? monthKey;
}

export function monthLabel(monthKey) {
  const [year, month] = monthKey.split('-');
  return `${MONTHS_LONG[Number(month) - 1] ?? month} ${year}`;
}

export function daysInMonth(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month, 0).getDate();
}
