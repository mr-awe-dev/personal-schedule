import {
  MONTHS_LONG,
  MONTHS_SHORT,
  WEEKDAYS_LONG,
  WEEKDAYS_SHORT,
  parseFullDate,
} from './date.js';

export const SHIFT_TIMES = {
  office: { start: '09:00', end: '17:00' },
  pagi: { start: '07:00', end: '15:00' },
  tengah: { start: '10:30', end: '18:30' },
  siang: { start: '15:00', end: '23:00' },
  malam: { start: '23:00', end: '07:00' },
  libur: { start: '', end: '' },
};

export function toRosterItem({ date, type, startTime, endTime, partner }) {
  const [year, month, day] = date.split('-').map(Number);
  const parsedDate = new Date(year, month - 1, day);
  const weekday = parsedDate.getDay();
  const isOff = type === 'libur';

  return {
    date: `${day} ${MONTHS_SHORT[month - 1]}`,
    fullDate: `${day} ${MONTHS_LONG[month - 1]} ${year}`,
    day: WEEKDAYS_LONG[weekday],
    shortDay: WEEKDAYS_SHORT[weekday],
    week: Math.ceil(day / 7),
    type,
    label: type.charAt(0).toUpperCase() + type.slice(1),
    time: isOff ? '-' : `${startTime} - ${endTime}`,
    partner: isOff || !partner.trim() ? '-' : partner.trim(),
  };
}

const WEEKEND_DAYS = new Set(['Sabtu', 'Minggu']);
const WFO_TYPES = new Set(['office', 'tengah']);
const WFH_TYPES = new Set(['siang', 'malam']);

export function workStatus(type, day) {
  if (type === 'pagi') return WEEKEND_DAYS.has(day) ? 'WFH' : 'WFO';
  if (WFO_TYPES.has(type)) return 'WFO';
  if (WFH_TYPES.has(type)) return 'WFH';
  return null;
}

export function shiftHours(time) {
  const match = String(time).match(/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/);
  if (!match) return 0;
  const start = Number(match[1]) * 60 + Number(match[2]);
  let end = Number(match[3]) * 60 + Number(match[4]);
  if (end <= start) end += 24 * 60;
  return (end - start) / 60;
}

export function totalHours(roster) {
  return roster.reduce((sum, item) => sum + shiftHours(item.time), 0);
}

export function filterByWeek(roster, week) {
  if (!week || week === 'all') return roster;
  return roster.filter((item) => String(item.week) === String(week));
}

export function filterBySearch(roster, term) {
  const query = String(term).trim().toLowerCase();
  if (!query) return roster;
  return roster.filter((item) =>
    [item.date, item.fullDate, item.day, item.type, item.label, item.time, item.partner].some((value) =>
      String(value).toLowerCase().includes(query),
    ),
  );
}

export function sortRoster(roster) {
  const timestamp = (item) => {
    const parsed = parseFullDate(item.fullDate);
    return parsed ? new Date(parsed.year, parsed.month, parsed.day).getTime() : 0;
  };
  return [...roster].sort((a, b) => timestamp(a) - timestamp(b) || String(a.time).localeCompare(String(b.time)));
}
