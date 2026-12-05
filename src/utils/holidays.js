import holidayData from '../assets/holidays.json';
import { toIsoDate } from './date.js';

const DAY = 86_400_000;
const pad = (value) => String(value).padStart(2, '0');

const toUtc = (iso) => {
  const [year, month, day] = iso.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
};

const toIso = (ms) => {
  const date = new Date(ms);
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
};

const holidaysByDate = new Map();
for (const holiday of holidayData.holidays ?? []) {
  const list = holidaysByDate.get(holiday.date) ?? [];
  list.push(holiday);
  holidaysByDate.set(holiday.date, list);
}

export function getHolidays(item) {
  const isoDate = toIsoDate(item);
  return isoDate ? (holidaysByDate.get(isoDate) ?? []) : [];
}

export function holidayTypeLabel(holiday) {
  return holiday.isJointHoliday ? 'Cuti Bersama' : 'Libur Nasional';
}

export function findLongWeekends(holidays, year) {
  const holidayByDay = new Map();
  for (const holiday of holidays) {
    const ms = toUtc(holiday.date);
    if (new Date(ms).getUTCFullYear() === year) holidayByDay.set(ms, holiday);
  }

  const offDays = new Set(holidayByDay.keys());
  for (let ms = Date.UTC(year, 0, 1); new Date(ms).getUTCFullYear() === year; ms += DAY) {
    const weekday = new Date(ms).getUTCDay();
    if (weekday === 0 || weekday === 6) offDays.add(ms);
  }

  const runs = [];
  let run = [];
  for (const ms of [...offDays].sort((a, b) => a - b)) {
    if (run.length > 0 && ms - run[run.length - 1] !== DAY) {
      runs.push(run);
      run = [];
    }
    run.push(ms);
  }
  if (run.length > 0) runs.push(run);

  return runs
    .filter((days) => days.length >= 3 && days.some((ms) => holidayByDay.has(ms)))
    .map((days) => ({
      start: toIso(days[0]),
      end: toIso(days[days.length - 1]),
      days: days.length,
      holidays: days.filter((ms) => holidayByDay.has(ms)).map((ms) => holidayByDay.get(ms).name),
    }));
}

export function holidayStats(year) {
  const items = (holidayData.holidays ?? []).filter((holiday) => toUtc(holiday.date) >= Date.UTC(year, 0, 1) && toUtc(holiday.date) < Date.UTC(year + 1, 0, 1));
  return {
    year,
    total: items.length,
    publicHolidays: items.filter((holiday) => holiday.type === 'Public Holiday').length,
    nationalHolidays: items.filter((holiday) => holiday.type === 'National Holiday').length,
    jointHolidays: items.filter((holiday) => holiday.isJointHoliday).length,
    longWeekends: findLongWeekends(items, year),
  };
}

export function longWeekendFor(item) {
  const iso = toIsoDate(item);
  if (!iso) return null;
  const stats = holidayStats(Number(iso.slice(0, 4)));
  return stats.longWeekends.find((weekend) => iso >= weekend.start && iso <= weekend.end) ?? null;
}
